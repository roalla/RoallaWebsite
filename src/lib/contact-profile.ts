export const CONTACT_PROFILE_KEY = "roalla_contact_profile";

export type ContactProfile = {
  name: string;
  email: string;
  company?: string;
  phone?: string;
};

const MAX_AGE_MS = 180 * 24 * 60 * 60 * 1000;

function clean(value: unknown, max: number): string {
  return typeof value === "string" ? value.trim().slice(0, max) : "";
}

export function readContactProfile(): ContactProfile | null {
  if (typeof window === "undefined") return null;
  try {
    const raw = window.localStorage.getItem(CONTACT_PROFILE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as Record<string, unknown>;
    const savedAt = typeof parsed.savedAt === "number" ? parsed.savedAt : 0;
    if (!savedAt || Date.now() - savedAt > MAX_AGE_MS) {
      window.localStorage.removeItem(CONTACT_PROFILE_KEY);
      return null;
    }
    const name = clean(parsed.name, 120);
    const email = clean(parsed.email, 180);
    if (!name || !email) return null;
    const company = clean(parsed.company, 160);
    const phone = clean(parsed.phone, 40);
    return { name, email, ...(company ? { company } : {}), ...(phone ? { phone } : {}) };
  } catch {
    return null;
  }
}

/** Merge with any saved profile so a later partial submit (no company/phone) keeps earlier values. */
export function saveContactProfile(profile: Partial<ContactProfile>): void {
  if (typeof window === "undefined") return;
  const name = clean(profile.name, 120);
  const email = clean(profile.email, 180);
  if (!name || !email) return;
  const previous = readContactProfile();
  const sameEmail = previous?.email.toLowerCase() === email.toLowerCase();
  const company = clean(profile.company, 160) || (sameEmail ? previous?.company ?? "" : "");
  const phone = clean(profile.phone, 40) || (sameEmail ? previous?.phone ?? "" : "");
  try {
    window.localStorage.setItem(
      CONTACT_PROFILE_KEY,
      JSON.stringify({ name, email, company, phone, savedAt: Date.now() }),
    );
  } catch {
    // Storage can be disabled; prefill is a convenience only.
  }
}

export function clearContactProfile(): void {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.removeItem(CONTACT_PROFILE_KEY);
  } catch {
    // ignore
  }
}
