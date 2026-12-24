import type { Metadata } from "next";
import Image from "next/image";
import { ArrowRight, CalendarDays, ChevronDown, ClipboardList, Clock3, Handshake, ListChecks, Megaphone, MessagesSquare, UserCheck } from "lucide-react";
import JsonLd from "@/components/JsonLd";
import { AiBusinessTeamFit, AiBusinessTeamInclusions, AiBusinessTeamNextSteps, AiBusinessTeamOutcomes, AiBusinessTeamPlainWords, AiBusinessTeamTimeline } from "@/components/AiBusinessTeamInclusions";
import AiBusinessTeamExamples from "@/components/AiBusinessTeamExamples";
import { Link } from "@/i18n/navigation";
import { aiBusinessTeamContent } from "@/lib/ai-business-team-content";
import { buildPageMetadata } from "@/lib/page-metadata";
import { getCopy } from "@/lib/site-2027";
import { breadcrumbJsonLd, servicePageJsonLd, webPageJsonLd } from "@/lib/structured-data";
import AiBusinessTeamExperience from "./AiBusinessTeamExperience";
import styles from "./page.module.css";

type Props = { params: Promise<{ locale: string }> };
const path = "/services/ai-business-team";
const heroRoles = [
  { icon: ClipboardList, colour: styles.coordinator, en: "Coordinator", fr: "Coordination" },
  { icon: Megaphone, colour: styles.marketing, en: "Marketing", fr: "Marketing" },
  { icon: Handshake, colour: styles.sales, en: "Sales", fr: "Ventes" },
  { icon: ListChecks, colour: styles.operations, en: "Operations", fr: "Opérations" },
];
const planStyles = [
  { icon: Clock3, colour: styles.coordinator },
  { icon: CalendarDays, colour: styles.sales },
  { icon: MessagesSquare, colour: styles.marketing },
];

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  const language = locale === "fr" ? "fr" : "en";
  const copy = aiBusinessTeamContent[language];
  return buildPageMetadata({ locale, path, title: copy.metadataTitle, description: copy.description });
}

export default async function AiBusinessTeamPage({ params }: Props) {
  const { locale } = await params;
  const language = locale === "fr" ? "fr" : "en";
  const copy = aiBusinessTeamContent[language];
  const estimateLabel = language === "fr" ? "Préparer une estimation" : "Build your estimate";
  const heroLead = getCopy(language).featured.title;
  const consultationHref = {
    pathname: "/contact" as const,
    query: { offer: "ai-business-team", intent: "ai-support", goal: copy.title, from_page: path },
  };

  return (
    <div className="page-shell">
      <JsonLd data={[
        webPageJsonLd(locale, path, copy.title, copy.description),
        ...servicePageJsonLd({
          locale, path, name: copy.title, description: copy.description,
          serviceType: locale === "fr" ? "Configuration et formation aux assistants IA" : "AI assistant setup and training",
          offers: [
            { name: copy.setupTitle, description: [copy.setupPrice, ...copy.setupIncludes, copy.terms].join(". ") },
            ...copy.assistance.map(({ name, price, description }) => ({ name, description: `${price}. ${description}` })),
          ],
          faqs: copy.faqs,
        }),
        breadcrumbJsonLd(locale, [
          { name: locale === "fr" ? "Accueil" : "Home", path: "" },
          { name: locale === "fr" ? "Comment nous aidons" : "How We Help", path: "/solutions" },
          { name: copy.title },
        ]),
      ]} />
      <div className="container mx-auto px-4 pb-16 pt-24 sm:px-6 lg:px-8 lg:pt-28">
        <header className={styles.hero} data-header-tone="dark">
          <div className={styles.heroCopy}>
            <p className="text-sm font-semibold uppercase tracking-[0.18em] text-gold-400">{heroLead}</p>
            <h1 className="mt-3 font-display text-4xl font-bold leading-tight tracking-[-0.02em] text-white md:text-5xl xl:text-6xl">{copy.title}</h1>
            <p className="mt-5 text-lg leading-7 text-slate-200">{copy.description}</p>
            <p className="mt-4 leading-7 text-slate-200">{copy.intro}</p>
            <div className="mt-7 flex flex-wrap gap-3">
              <Link href="/ai-business-team-estimate" className="inline-flex min-h-12 items-center gap-2 rounded-full bg-brand-500 px-6 py-3 font-semibold text-ink-950 shadow-lg shadow-brand-500/30 hover:bg-brand-400">
                {estimateLabel}<ArrowRight className="h-4 w-4 shrink-0" aria-hidden />
              </Link>
              <Link href={consultationHref} className="inline-flex min-h-12 items-center gap-2 rounded-full border border-white/40 px-6 py-3 font-semibold text-white hover:bg-white/10">
                {copy.cta}<ArrowRight className="h-4 w-4 shrink-0" aria-hidden />
              </Link>
            </div>
          </div>
          <div className={styles.heroVisual} aria-hidden>
            <div className={styles.heroHalo} />
            <div className={styles.heroOrbit} />
            <div className={styles.heroPhoto}>
              <Image src="/images/services/ai-business-team-owner.webp" alt="" fill priority sizes="(min-width: 1024px) 420px, 75vw" />
            </div>
            {heroRoles.map(({ icon: Icon, colour, ...label }) => (
              <span key={label.en} className={`${styles.heroNode} ${colour}`}><Icon aria-hidden />{label[language]}</span>
            ))}
            <span className={styles.heroOwner}><UserCheck className="h-4 w-4" aria-hidden />{language === "fr" ? "Vous gardez le contrôle" : "You stay in charge"}</span>
          </div>
        </header>

        <div className="mx-auto max-w-6xl space-y-12 pt-12 sm:space-y-16">
          <AiBusinessTeamOutcomes locale={language} />

          <AiBusinessTeamPlainWords locale={language} />

          <AiBusinessTeamExperience locale={language} />

          <AiBusinessTeamExamples locale={language} />

          <section aria-labelledby="setup-heading" className={styles.setupSection}>
            <div>
              <h2 id="setup-heading" className="font-serif text-3xl font-bold text-slate-950">{copy.setupTitle}</h2>
              <p className={`mt-4 font-serif text-4xl font-bold sm:text-5xl ${styles.setupPrice}`}>{copy.setupPrice}</p>
              <Link href="/ai-business-team-estimate" className="mt-5 inline-flex min-h-12 items-center gap-2 rounded-lg bg-slate-950 px-5 py-3 font-semibold text-white hover:bg-slate-800">
                {estimateLabel}<ArrowRight className="h-4 w-4 shrink-0" aria-hidden />
              </Link>
            </div>
            <AiBusinessTeamInclusions locale={language} />
          </section>

          <AiBusinessTeamTimeline locale={language} />

          <AiBusinessTeamFit locale={language} />

          <AiBusinessTeamNextSteps locale={language} />

          <section aria-labelledby="assistance-heading">
            <h2 id="assistance-heading" className="font-serif text-3xl font-bold text-slate-950 sm:text-4xl">{copy.assistanceTitle}</h2>
            <div className="mt-6 grid gap-5 md:grid-cols-3">
              {copy.assistance.map((plan, index) => {
                const { icon: Icon, colour } = planStyles[index];
                return (
                  <article key={plan.name} className={`${styles.planCard} ${colour}`}>
                    <span className={styles.planIcon}><Icon className="h-6 w-6" aria-hidden /></span>
                    <h3 className="mt-4 font-serif text-xl font-bold text-slate-950">{plan.name}</h3>
                    <p className={`mt-3 text-xl font-bold ${styles.planPrice}`}>{plan.price}</p>
                    <p className="mt-3 leading-7 text-slate-700">{plan.description}</p>
                  </article>
                );
              })}
            </div>
            <p className="mt-5 text-sm leading-6 text-slate-700">{copy.terms}</p>
            <Link href="/ai-business-team-estimate" className="mt-5 inline-flex min-h-12 items-center gap-2 rounded-lg bg-primary-dark px-6 py-3 font-semibold text-white hover:bg-primary-darker">
              {estimateLabel}<ArrowRight className="h-4 w-4 shrink-0" aria-hidden />
            </Link>
          </section>

          <section aria-labelledby="faq-heading">
            <h2 id="faq-heading" className="font-serif text-3xl font-bold text-slate-950">{copy.faqsTitle}</h2>
            <div className="mt-6 grid gap-3">
              {copy.faqs.map(({ question, answer }) => (
                <details key={question} className={styles.faqItem}>
                  <summary className={styles.faqSummary}>{question}<ChevronDown aria-hidden /></summary>
                  <p className={styles.faqAnswer}>{answer}</p>
                </details>
              ))}
            </div>
          </section>

          <section className={styles.finalSection}>
            <h2 className="font-serif text-3xl font-bold text-white">{copy.finalTitle}</h2>
            <p className="mt-3 max-w-2xl leading-7 text-slate-200">{copy.finalBody}</p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Link href="/ai-business-team-estimate" className="inline-flex min-h-12 items-center gap-2 rounded-lg bg-brand-gold px-6 py-3 font-semibold text-slate-950 hover:bg-brand-gold-light">
                {estimateLabel}<ArrowRight className="h-4 w-4 shrink-0" aria-hidden />
              </Link>
              <Link href={consultationHref} className="inline-flex min-h-12 items-center gap-2 rounded-lg border border-white/40 px-6 py-3 font-semibold text-white hover:bg-white/10">
                {copy.cta}<ArrowRight className="h-4 w-4 shrink-0" aria-hidden />
              </Link>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}
