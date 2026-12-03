import { ArrowRight } from "lucide-react";
import { getLocale, getTranslations } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import { ConversionEntryLink } from "./conversion/ConversionReviewLinks";
import TechnologyDecisionFramework from "./TechnologyDecisionFramework";

export const digitalServiceGroups = [
  {
    heading: "primaryHeading",
    services: [
      { key: "websites", href: "/website-design" },
      { key: "products", href: "/services/digital-products" },
      { key: "automation", href: "/services/automation" },
      { key: "agents", href: "/services/ai-agents" },
    ],
  },
  {
    heading: "secondaryHeading",
    services: [
      { key: "visibility", href: "/services/search-ai-visibility" },
      { key: "events", href: "/services/digital-events" },
      { key: "conversion", href: "/services/customer-conversion-systems" },
      { key: "improve", href: "/services/managed-optimization" },
    ],
  },
] as const;

const tools = [
  ["presence", "/tools/digital-presence-snapshot"],
  ["blueprint", "/tools/digital-value-blueprint"],
  ["value", "/tools/business-value-calculators"],
  ["monitoring", "/tools/digital-monitoring-dashboard"],
] as const;

const textLink = "inline-flex items-center gap-2 font-semibold text-primary-dark hover:underline";
const serviceCard = "group block h-full rounded-xl border border-slate-200 bg-white p-4 hover:border-primary";

export default async function DigitalBuilds() {
  const [t, locale] = await Promise.all([getTranslations("digitalBuilds"), getLocale()]);

  return (
    <div id="digital-builds" className="mx-auto max-w-6xl space-y-10">
      <header className="max-w-3xl">
        <h1 className="font-serif text-4xl font-bold text-slate-950 sm:text-5xl">{t("title")}</h1>
        <p className="my-4 text-lg text-slate-700">{t("subtitle")}</p>
        <Link href="/contact" className={textLink}>{t("discuss")} <ArrowRight size={16} aria-hidden /></Link>
      </header>

      {digitalServiceGroups.map(({ heading, services }) => (
        <nav key={heading} aria-labelledby={heading}>
          <h2 id={heading} className="mb-4 font-serif text-2xl font-bold text-slate-900">{t(heading)}</h2>
          <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {services.map(({ key, href }) => {
              const label = (
                <>
                  <span className="flex items-center justify-between gap-2 font-semibold text-primary-dark group-hover:underline">
                    {t(`${key}Title`)} <ArrowRight size={16} className="shrink-0" aria-hidden />
                  </span>
                  <span className="mt-2 block text-sm text-slate-600">{t(`${key}Description`)}</span>
                </>
              );
              return (
                <li key={key}>
                  {key === "conversion" ? (
                    <ConversionEntryLink entry="digital-enablement" className={serviceCard}>{label}</ConversionEntryLink>
                  ) : (
                    <Link href={href} className={serviceCard}>{label}</Link>
                  )}
                </li>
              );
            })}
          </ul>
        </nav>
      ))}

      <TechnologyDecisionFramework improveDescription={t("operatingRhythm")} />

      <nav aria-labelledby="digital-tools" className="rounded-xl bg-slate-50 p-5">
        <h2 id="digital-tools" className="font-serif text-xl font-bold">{t("toolsHeading")}</h2>
        <ul className="mt-3 flex flex-wrap gap-x-6 gap-y-3">
          {tools.map(([key, href]) => (
            <li key={key}><a className={textLink} href={`/${locale}${href}`}>{t(key)}</a></li>
          ))}
        </ul>
      </nav>

      <div className="grid gap-6 border-t border-slate-200 pt-6 sm:grid-cols-2">
        <div>
          <p className="mb-2 text-slate-700">{t("portfolioPrompt")}</p>
          <Link href="/services/portfolio" className={textLink}>{t("portfolioLink")}</Link>
        </div>
        <div>
          <p className="mb-2 text-slate-700">{t("advisoryPrompt")}</p>
          <Link href="/services/technology-advisory" className={textLink}>{t("advisoryLink")}</Link>
        </div>
      </div>
    </div>
  );
}
