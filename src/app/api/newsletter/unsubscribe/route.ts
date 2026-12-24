import { NextRequest, NextResponse } from "next/server";
import { dbConfigured, dbQuery } from "@/lib/db";
import { verifyNewsletterToken } from "@/lib/newsletter-token.server";

/**
 * Accepts the confirmation page's JSON body and the RFC 8058 one-click POST
 * (`List-Unsubscribe=One-Click` form body, email and token in the query string).
 */
export async function POST(request: NextRequest) {
  try {
    let email = request.nextUrl.searchParams.get("email") ?? "";
    let token = request.nextUrl.searchParams.get("token") ?? "";
    if ((request.headers.get("content-type") ?? "").includes("application/json")) {
      const body = (await request.json().catch(() => ({}))) as { email?: unknown; token?: unknown };
      if (typeof body.email === "string") email = body.email;
      if (typeof body.token === "string") token = body.token;
    }
    email = email.trim().toLowerCase();

    if (!email || email.length > 254 || !verifyNewsletterToken(email, token)) {
      return NextResponse.json({ error: "This unsubscribe link is not valid." }, { status: 400 });
    }

    if (dbConfigured()) {
      await dbQuery(
        `UPDATE newsletter_subscribers
           SET unsubscribed_at = COALESCE(unsubscribed_at, NOW()), updated_at = NOW()
         WHERE email = $1`,
        [email],
      );
    } else {
      console.log("Newsletter unsubscribe (no database configured):", { email });
    }

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("Newsletter unsubscribe error:", error);
    return NextResponse.json({ error: "Unable to unsubscribe right now." }, { status: 500 });
  }
}
