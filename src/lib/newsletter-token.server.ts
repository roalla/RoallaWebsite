import "server-only";
import { createHmac, timingSafeEqual } from "node:crypto";

function secret() {
  return process.env.NEWSLETTER_SECRET?.trim() || process.env.AUTH_MAIL_SECRET?.trim() || "";
}

export function newsletterTokensConfigured() {
  return secret() !== "";
}

/** Unsubscribe links must keep working in old emails, so the token never expires. */
function signature(email: string) {
  const key = secret();
  if (!key) throw new Error("Newsletter unsubscribe links are not configured.");
  return createHmac("sha256", key).update(`newsletter-unsubscribe:${email.trim().toLowerCase()}`).digest("hex");
}

export function createNewsletterUnsubscribeUrl(email: string, locale: "en" | "fr", origin: string) {
  const url = new URL(`/${locale}/newsletter/unsubscribe`, origin);
  url.searchParams.set("email", email.trim().toLowerCase());
  url.searchParams.set("token", signature(email));
  return url.toString();
}

export function verifyNewsletterToken(email: string, token: string) {
  if (!email || !/^[0-9a-f]{64}$/i.test(token)) return false;
  try {
    const expected = Buffer.from(signature(email), "hex");
    const received = Buffer.from(token, "hex");
    return expected.length === received.length && timingSafeEqual(expected, received);
  } catch {
    return false;
  }
}
