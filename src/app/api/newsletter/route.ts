import { NextRequest, NextResponse } from "next/server";
import { dbConfigured, dbQuery } from "@/lib/db";
import { escapeHtml } from "@/lib/email-markup";
import { hubMailConfigured, sendHubMail } from "@/lib/roalla-auth/hub-mail";
import { CONTACT } from "@/lib/site";

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const WINDOW_MS = 10 * 60 * 1000;
const MAX_PER_WINDOW = 5;
const recent = new Map<string, number[]>();

function rateLimited(key: string): boolean {
  const now = Date.now();
  const hits = (recent.get(key) ?? []).filter((at) => now - at < WINDOW_MS);
  hits.push(now);
  recent.set(key, hits);
  if (recent.size > 5000) recent.clear();
  return hits.length > MAX_PER_WINDOW;
}

export async function POST(request: NextRequest) {
  try {
    const body = (await request.json().catch(() => ({}))) as {
      email?: unknown;
      consent?: unknown;
      locale?: unknown;
      sourcePage?: unknown;
      website?: unknown;
    };

    // Honeypot: bots fill the hidden field; pretend success.
    if (typeof body.website === "string" && body.website.trim()) {
      return NextResponse.json({ success: true });
    }

    const email = typeof body.email === "string" ? body.email.trim().toLowerCase() : "";
    if (!email || email.length > 254 || !EMAIL_PATTERN.test(email)) {
      return NextResponse.json({ error: "A valid email address is required." }, { status: 400 });
    }
    if (body.consent !== true) {
      return NextResponse.json({ error: "Consent is required." }, { status: 400 });
    }

    const ip = request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "unknown";
    if (rateLimited(ip)) {
      return NextResponse.json({ error: "Too many requests. Please try again later." }, { status: 429 });
    }

    const locale = body.locale === "fr" ? "fr" : "en";
    const sourcePage =
      typeof body.sourcePage === "string" && body.sourcePage.startsWith("/") ? body.sourcePage.slice(0, 512) : "";

    let stored = false;
    if (dbConfigured()) {
      await dbQuery(
        `INSERT INTO newsletter_subscribers (email, locale, source_page)
         VALUES ($1, $2, $3)
         ON CONFLICT (email) DO UPDATE
           SET locale = EXCLUDED.locale,
               source_page = EXCLUDED.source_page,
               consent_at = NOW(),
               unsubscribed_at = NULL,
               updated_at = NOW()`,
        [email, locale, sourcePage],
      );
      stored = true;
    }

    if (hubMailConfigured()) {
      const subject = `New insights subscriber: ${email}`;
      const lines = [
        `Email: ${email}`,
        `Language: ${locale}`,
        `Page: ${sourcePage || "Unknown"}`,
        `Stored in database: ${stored ? "yes" : "no"}`,
      ];
      const result = await sendHubMail({
        to: CONTACT.email,
        replyTo: email,
        subject,
        text: lines.join("\n"),
        html: `<p>A visitor subscribed to ROALLA insights.</p><ul>${lines
          .map((line) => `<li>${escapeHtml(line)}</li>`)
          .join("")}</ul>`,
      });
      if (!result.ok && !stored) throw new Error(result.error);
      if (!result.ok) console.warn("Newsletter notification failed:", result.error);
    } else if (!stored) {
      console.log("Newsletter signup (no database or mail configured):", { email, locale, sourcePage });
    }

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("Newsletter signup error:", error);
    return NextResponse.json({ error: "Unable to subscribe right now." }, { status: 500 });
  }
}
