import { ArrowRight } from "lucide-react";
import { getLocale, getTranslations } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import { ConversionEntryLink } from "./conversion/ConversionReviewLinks";
import TechnologyDecisionFramework from "./TechnologyDecisionFramework";
import ServiceVisualTiles, { ServiceDetails } from "./services/ServiceVisualTiles";

export const digitalServiceGroups = [
  {
    en: ["Build or launch", "Websites, digital products and in-person event technology."],
    fr: ["Créer ou lancer", "Sites Web, produits numériques et technologie événementielle."],
    image: "/images/services/digital-outcome-launch.opt.webp",
    services: [
      { key: "websites", href: "/website-design" },
      { key: "products", href: "/services/digital-products" },
      { key: "events", href: "/services/digital-events" },
    ],
  },
  {
    en: ["Connect and automate", "Make handoffs easier with connected tools and AI agents."],
    fr: ["Relier et automatiser", "Facilitez les transferts avec des outils connectés et des agents IA."],
    image: "/images/services/digital-outcome-operations.opt.webp",
    services: [
      { key: "automation", href: "/services/automation" },
      { key: "agents", href: "/services/ai-agents" },
    ],
  },
  {
    en: ["Get found and keep improving", "Bring in inquiries and improve what is already live."],
    fr: ["Gagner en visibilité et s’améliorer", "Suscitez des demandes et améliorez les services déjà en ligne."],
    image: "/images/services/digital-outcome-growth.opt.webp",
    services: [
      { key: "visibility", href: "/services/search-ai-visibility" },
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
  const lang = locale === "fr" ? "fr" : "en";

  return (
    <div id="digital-builds" className="mx-auto max-w-6xl space-y-6 sm:space-y-10">
      <header className="max-w-3xl">
        <h1 className="font-serif text-4xl font-bold text-slate-950 sm:text-5xl">{t("title")}</h1>
        <p className="my-4 text-lg text-slate-700">{t("subtitle")}</p>
        <Link href="/contact" className="inline-flex min-h-12 items-center gap-2 rounded-lg bg-brand-gold px-4 py-2 font-semibold text-slate-950 hover:bg-brand-gold-light">{t("discuss")} <ArrowRight size={16} aria-hidden /></Link>
      </header>

      <ServiceVisualTiles tiles={digitalServiceGroups.map((group) => {
        const [title, summary] = group[lang];
        return {
          title,
          summary,
          image: group.image,
          children: (
            <ul className="space-y-2">
              {group.services.map(({ key, href }) => {
                const label = (
                  <>
                    <span className="flex items-center justify-between gap-2 font-semibold text-primary-dark group-hover:underline">
                      {t(`${key}Title`)} <ArrowRight size={16} className="shrink-0" aria-hidden />
                    </span>
                    <span className="mt-1 block text-sm text-slate-600">{t(`${key}Description`)}</span>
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
          ),
        };
      })} />

      <div className="space-y-3">
        <ServiceDetails title={lang === "fr" ? "Acheter, créer, connecter ou améliorer?" : "Buy, build, connect or improve?"}>
          <TechnologyDecisionFramework improveDescription={t("operatingRhythm")} />
        </ServiceDetails>
        <ServiceDetails title={t("toolsHeading")}>
          <ul className="grid gap-2 sm:grid-cols-2">
            {tools.map(([key, href]) => (
              <li key={key}><a className={`${textLink} min-h-11`} href={`/${locale}${href}`}>{t(key)}</a></li>
            ))}
          </ul>
        </ServiceDetails>
      </div>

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
