import { getTranslations } from "next-intl/server";
import { Link } from "@/i18n/navigation";

const sectionClass = "mx-auto max-w-7xl px-6 sm:px-10 lg:px-12";
const cardClass = "rounded-xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8";
const linkClass = "inline-flex min-h-11 items-center rounded-lg px-4 py-2 text-sm font-bold focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary";

export default async function HomePositioning({ locale }: { locale: string }) {
  const t = await getTranslations({ locale, namespace: "home.positioning" });

  return (
      <section className={`${sectionClass} grid gap-4 pt-12 md:grid-cols-2`} aria-label={t("journeysLabel")}>
        <article className={cardClass} aria-labelledby="business-journey-title">
          <p className="text-sm font-bold uppercase tracking-wide text-primary-dark">{t("business.label")}</p>
          <h2 id="business-journey-title" className="mt-2 font-serif text-2xl font-bold text-slate-950">{t("business.title")}</h2>
          <p className="mt-3 leading-7 text-slate-600">{t("business.description")}</p>
          <div className="mt-5 flex flex-wrap gap-3">
            <a href="#lanes" className={`${linkClass} bg-primary text-slate-950 hover:bg-cyan-300`}>{t("business.explore")}</a>
            <Link href={{ pathname: "/contact", query: { intent: "unsure", quick: "outcome", from_page: "/", conversion_source: "home_hero_outcome" } }} className={`${linkClass} border border-slate-300 text-slate-900 hover:border-primary`}>
              {t("business.contact")}
            </Link>
          </div>
        </article>
        <article id="technology-providers" className={`${cardClass} scroll-mt-28`} aria-labelledby="provider-journey-title">
          <p className="text-sm font-bold uppercase tracking-wide text-primary-dark">{t("providers.label")}</p>
          <h2 id="provider-journey-title" className="mt-2 font-serif text-2xl font-bold text-slate-950">{t("providers.title")}</h2>
          <p className="mt-3 leading-7 text-slate-600">{t("providers.description")}</p>
          <div className="mt-5 flex flex-wrap gap-3">
            <Link href={{ pathname: "/contact", query: { intent: "consulting", focus: "technology", from_page: "/", conversion_source: "home_partner_journey" } }} className={`${linkClass} bg-primary text-slate-950 hover:bg-cyan-300`}>
              {t("providers.contact")}
            </Link>
            <Link href="/partners/strategic-relationships" className={`${linkClass} border border-slate-300 text-slate-900 hover:border-primary`}>
              {t("providers.explore")}
            </Link>
          </div>
        </article>
      </section>
  );
}
