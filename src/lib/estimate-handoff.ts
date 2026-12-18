import type {
  ConsultationEngagement,
  EngagementEstimateLineItem,
} from "@/lib/consultation-engagement";

const MAX_ITEMS = 20;
const MAX_LABEL = 200;
const MAX_AMOUNT = 80;

/** Compact URL-safe-ish JSON for the `estimate_items` contact query param. */
export function encodeEstimateItems(
  items: Array<EngagementEstimateLineItem | null | false | undefined>,
): string {
  const clean = items
    .filter((item): item is EngagementEstimateLineItem => Boolean(item && item.label && item.amount))
    .slice(0, MAX_ITEMS)
    .map((item) => [item.label.slice(0, MAX_LABEL), item.amount.slice(0, MAX_AMOUNT)]);
  return JSON.stringify(clean);
}

export function parseEstimateItemsParam(
  raw: string | null | undefined,
): EngagementEstimateLineItem[] | undefined {
  if (!raw) return undefined;
  try {
    const parsed: unknown = JSON.parse(raw);
    if (!Array.isArray(parsed)) return undefined;
    const items: EngagementEstimateLineItem[] = [];
    for (const row of parsed.slice(0, MAX_ITEMS)) {
      const [label, amount] = Array.isArray(row)
        ? row
        : row && typeof row === "object"
          ? [(row as Record<string, unknown>).label, (row as Record<string, unknown>).amount]
          : [];
      if (typeof label !== "string" || typeof amount !== "string") continue;
      const l = label.trim().slice(0, MAX_LABEL);
      const a = amount.trim().slice(0, MAX_AMOUNT);
      if (l && a) items.push({ label: l, amount: a });
    }
    return items.length ? items : undefined;
  } catch {
    return undefined;
  }
}

const KIND_NAMES: Record<string, { en: string; fr: string }> = {
  "ai-business-team-estimate": { en: "AI Business Team", fr: "Équipe IA ROALLA" },
  "website-estimate": { en: "Website", fr: "Site Web" },
  "visibility-estimate": { en: "Visibility improvement", fr: "Amélioration de la visibilité" },
  "conversion-review-estimate": { en: "Conversion review", fr: "Revue de conversion" },
  "email-reach-estimate": { en: "Email reach", fr: "Portée courriel" },
  "workshop-estimate": { en: "Workshop", fr: "Atelier" },
  "pci-dss-estimate": { en: "PCI DSS readiness", fr: "Préparation PCI DSS" },
};

export function engagementKindName(kind: string, locale?: string | null): string {
  const names = KIND_NAMES[kind];
  if (!names) return kind;
  return locale === "fr" ? names.fr : names.en;
}

/** Short, human summary used to pre-fill the Digital Enablement brief `note` (max 500 chars). */
export function buildEstimateBriefNote(
  engagement: ConsultationEngagement | undefined,
  locale?: string | null,
  max = 500,
): string | undefined {
  if (!engagement) return undefined;
  const fr = locale === "fr";
  const kind = engagementKindName(engagement.kind, locale);
  const head = fr
    ? `Estimation ${kind} : ${engagement.estimate.total}.`
    : `${kind} estimate: ${engagement.estimate.total}.`;
  const items = engagement.estimate.lineItems?.length
    ? engagement.estimate.lineItems.map((item) => item.label).join(", ")
    : engagement.estimate.summary;
  const note = `${head} ${fr ? "Inclut" : "Includes"}: ${items}`.replace(/\s+/g, " ").trim();
  return note.length > max ? `${note.slice(0, max - 1).trimEnd()}…` : note;
}
