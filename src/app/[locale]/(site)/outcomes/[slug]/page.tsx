import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getTranslations } from "next-intl/server";
import {
  AlertCircle,
  ArrowLeft,
  ArrowRight,
  BookOpen,
  CalendarClock,
  ChevronRight,
  Compass,
  Cpu,
  Gauge,
  Waypoints,
  Wrench,
  type LucideIcon,
} from "lucide-react";
import JsonLd from "@/components/JsonLd";
import Reveal from "@/components/motion/Reveal";
import CtaBand from "@/components/site2027/CtaBand";
import InsightCard from "@/components/site2027/InsightCard";
import OutcomeToolkit from "@/components/solutions/OutcomeToolkit";
import { Link } from "@/i18n/navigation";
import { buildPageMetadata } from "@/lib/page-metadata";
import { breadcrumbJsonLd, webPageJsonLd } from "@/lib/structured-data";
import { insightCoverImage } from "@/lib/insights";
import {
  OUTCOME_INSIGHTS,
  OUTCOME_SLUG_LIST,
  OUTCOME_SOLUTION,
  OUTCOME_TOOL_GROUPS,
  getCopy,
  getOutcome,
  getOutcomePage,
  langOf,
  outcomeKeyFromSlug,
} from "@/lib/site-2027";

type Props = { params: Promise<{ locale: string; slug: string }> };

export function generateStaticParams() {
  return OUTCOME_SLUG_LIST.flatMap((slug) => [
    { locale: "en", slug },
    { locale: "fr", slug },
  ]);
}

export const dynamicParams = false;

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale, slug } = await params;
  const key = outcomeKeyFromSlug(slug);
  if (!key) return {};
  const page = getOutcomePage(langOf(locale), key);
  return buildPageMetadata({
    locale,
    path: `/outcomes/${slug}`,
    title: page.metaTitle,
    description: page.metaDescription,
  });
}

function SectionHeading({ icon: Icon, eyebrow, title }: { icon: LucideIcon; eyebrow: string; title: string }) {
  return (
    <div>
      <p className="inline-flex items-center gap-2 text-sm font-semibold uppercase tracking-[0.16em] text-brand-700">
        <Icon className="size-4" aria-hidden /> {eyebrow}
      </p>
      <h2 className="mt-2 text-3xl font-bold">{title}</h2>
    </div>
  );
}

export default async function OutcomePage({ params }: Props) {
  const { locale, slug } = await params;
  const key = outcomeKeyFromSlug(slug);
  if (!key) notFound();

  const lang = langOf(locale);
  const copy = getCopy(lang);
  const t = copy.outcomePage;
  const outcome = getOutcome(lang, key);
  const page = getOutcomePage(lang, key);
  const tInsights = await getTranslations({ locale, namespace: "insights" });
  const related = OUTCOME_INSIGHTS[key].map((insightSlug) => ({
    slug: insightSlug,
    title: tInsights(`${insightSlug}.title`),
    summary: tInsights(`${insightSlug}.summary`),
    cover: insightCoverImage(insightSlug),
  }));
  const path = `/outcomes/${slug}`;
  const toolGroups = OUTCOME_TOOL_GROUPS[key];

  return (
    <div className="s27">
      <JsonLd
        data={[
          webPageJsonLd(locale, path, page.metaTitle, page.metaDescription),
          breadcrumbJsonLd(locale, [
            { name: t.breadcrumbHome, path: "" },
            { name: outcome.title },
          ]),
        ]}
      />

      <section data-header-tone="dark" className="bg-aurora relative isolate overflow-hidden text-white">
        <div aria-hidden className="bg-grid absolute inset-0 -z-10" />
        <div className="mx-auto max-w-7xl px-5 pb-20 pt-32 lg:px-8 lg:pb-24 lg:pt-44">
          <nav aria-label={lang === "fr" ? "Fil d’Ariane" : "Breadcrumb"}>
            <ol className="flex flex-wrap items-center gap-1.5 text-sm text-white/70">
              <li>
                <Link href="/" className="hover:text-white">
                  {t.breadcrumbHome}
                </Link>
              </li>
              <li className="flex items-center gap-1.5">
                <ChevronRight className="size-3.5 text-white/40" aria-hidden />
                <Link href={{ pathname: "/", hash: "outcomes" }} className="inline-flex items-center gap-1 hover:text-white">
                  <ArrowLeft className="size-3.5" aria-hidden /> {t.back}
                </Link>
              </li>
              <li className="flex items-center gap-1.5 text-white">
                <ChevronRight className="size-3.5 text-white/40" aria-hidden />
                <span aria-current="page">{outcome.title}</span>
              </li>
            </ol>
          </nav>
          <p className="mt-8 text-sm font-semibold uppercase tracking-[0.18em] text-brand-300">{t.eyebrow}</p>
          <h1 className="mt-3 max-w-3xl text-5xl font-bold leading-[1.05] sm:text-6xl">{outcome.title}</h1>
          <p className="mt-6 max-w-2xl text-lg leading-relaxed text-white/75">{page.lead}</p>
          <p className="mt-6 inline-block rounded-2xl rounded-tl-sm bg-white/10 px-4 py-3 italic text-white/85 ring-1 ring-white/10">
            {outcome.quote}
          </p>
          <div className="mt-9 flex flex-wrap gap-3">
            <Link
              href={{ pathname: "/outcomes/[slug]", params: { slug }, hash: "contact" }}
              className="inline-flex items-center gap-2 rounded-full bg-brand-500 px-6 py-3.5 font-semibold text-ink-950 shadow-lg shadow-brand-500/30 transition hover:bg-brand-400"
            >
              {copy.cta.button} <ArrowRight className="size-4" aria-hidden />
            </Link>
            {toolGroups.length > 0 && (
              <Link
                href={{ pathname: "/outcomes/[slug]", params: { slug }, hash: "tools" }}
                className="inline-flex items-center rounded-full border border-white/25 px-6 py-3.5 font-semibold text-white transition hover:bg-white/10"
              >
                {t.toolsHeroCta}
              </Link>
            )}
          </div>
        </div>
      </section>

      <section className="py-20 lg:py-28">
        <div className="mx-auto grid max-w-7xl gap-14 px-5 lg:grid-cols-2 lg:px-8">
          <Reveal>
            <SectionHeading icon={AlertCircle} eyebrow={t.signsEyebrow} title={t.signsTitle} />
            <ul className="mt-6 space-y-3">
              {page.signs.map((s) => (
                <li key={s} className="rounded-2xl bg-ink-900/[0.03] px-5 py-4 text-ink-900/80 ring-1 ring-ink-900/5">
                  {s}
                </li>
              ))}
            </ul>
          </Reveal>
          <Reveal delayMs={100}>
            <SectionHeading icon={Waypoints} eyebrow={t.pathEyebrow} title={t.pathTitle} />
            <ol className="mt-6 space-y-5">
              {page.path.map((p, i) => (
                <li key={p.title} className="flex gap-4">
                  <span className="font-display text-3xl font-bold leading-none text-brand-600" aria-hidden>{`0${i + 1}`}</span>
                  <span>
                    <span className="block text-lg font-semibold">{p.title}</span>
                    <span className="mt-1 block text-ink-900/70">{p.body}</span>
                  </span>
                </li>
              ))}
            </ol>
          </Reveal>
        </div>
      </section>

      {toolGroups.length > 0 && (
        <section id="tools" className="scroll-mt-24 pb-20 lg:pb-28">
          <div className="mx-auto max-w-5xl px-5 lg:px-8">
            <SectionHeading icon={Wrench} eyebrow={t.toolsEyebrow} title={t.toolsTitle} />
            {toolGroups.map((groupId) => (
              <div key={groupId} className="mt-8">
                <OutcomeToolkit groupId={groupId} locale={lang} fromPage={path} />
              </div>
            ))}
          </div>
        </section>
      )}

      <section className="bg-ink-900/[0.03] py-20 lg:py-28">
        <div className="mx-auto max-w-7xl px-5 lg:px-8">
          <Reveal>
            <SectionHeading icon={Cpu} eyebrow={t.techEyebrow} title={t.techTitle} />
            <p className="mt-3 max-w-2xl text-ink-900/70">{t.techBody}</p>
          </Reveal>
          <ul className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {page.technology.map((item, i) => (
              <li key={item.name}>
                <Reveal delayMs={i * 70} className="h-full rounded-3xl bg-white p-6 ring-1 ring-ink-900/5">
                  <h3 className="text-lg font-semibold">{item.name}</h3>
                  <p className="mt-1 text-sm text-ink-900/70">{item.detail}</p>
                </Reveal>
              </li>
            ))}
          </ul>

          <div className="mt-16 grid gap-14 lg:grid-cols-2">
            <Reveal>
              <SectionHeading icon={CalendarClock} eyebrow={t.timelineEyebrow} title={t.timelineTitle} />
              <ol className="mt-6">
                {page.timeline.map((item) => (
                  <li key={item.when} className="relative border-l-2 border-brand-400/50 pb-6 pl-6 last:pb-0">
                    <span className="absolute -left-[7px] top-1 size-3 rounded-full bg-brand-500" aria-hidden />
                    <p className="text-sm font-semibold text-brand-700">{item.when}</p>
                    <p className="mt-0.5 font-medium">{item.what}</p>
                  </li>
                ))}
              </ol>
              <p className="mt-4 text-sm text-ink-900/65">{t.timelineNote}</p>
            </Reveal>
            <Reveal delayMs={100}>
              <SectionHeading icon={Gauge} eyebrow={t.measuresEyebrow} title={t.measuresTitle} />
              <ul className="mt-6 space-y-3">
                {page.measures.map((m) => (
                  <li key={m} className="flex items-center gap-3 rounded-2xl bg-white px-5 py-4 font-medium ring-1 ring-ink-900/5">
                    <Gauge className="size-5 shrink-0 text-brand-600" aria-hidden /> {m}
                  </li>
                ))}
              </ul>
            </Reveal>
          </div>

          <Reveal className="mt-16 flex flex-col items-start gap-5 rounded-3xl bg-white p-7 ring-1 ring-ink-900/5 sm:flex-row sm:items-center">
            <span className="flex size-12 shrink-0 items-center justify-center rounded-2xl bg-brand-50 text-brand-700">
              <Compass className="size-6" aria-hidden />
            </span>
            <div className="flex-1">
              <h2 className="font-display text-lg font-semibold">{t.deeper}</h2>
              <p className="mt-0.5 text-sm text-ink-900/70">{t.deeperBody}</p>
            </div>
            {key === "providers" ? (
              <Link
                href="/providers"
                className="inline-flex items-center gap-2 rounded-full bg-ink-900 px-5 py-3 text-sm font-semibold text-white hover:bg-ink-800"
              >
                {t.providersDeeperCta} <ArrowRight className="size-4" aria-hidden />
              </Link>
            ) : (
              <Link
                href={{ pathname: "/solutions/[slug]", params: { slug: OUTCOME_SOLUTION[key] } }}
                className="inline-flex items-center gap-2 rounded-full bg-ink-900 px-5 py-3 text-sm font-semibold text-white hover:bg-ink-800"
              >
                {t.deeperCta} <ArrowRight className="size-4" aria-hidden />
              </Link>
            )}
          </Reveal>
        </div>
      </section>

      <section className="py-20 lg:py-28">
        <div className="mx-auto max-w-7xl px-5 lg:px-8">
          <Reveal className="flex flex-wrap items-end justify-between gap-4">
            <SectionHeading icon={BookOpen} eyebrow={t.relatedEyebrow} title={t.relatedTitle} />
            <Link href="/insights" className="inline-flex items-center gap-1.5 font-semibold text-brand-700 hover:text-brand-800">
              {t.allInsights} <ArrowRight className="size-4" aria-hidden />
            </Link>
          </Reveal>
          <ul className="mt-8 grid gap-5 md:grid-cols-3">
            {related.map((item, i) => (
              <li key={item.slug}>
                <Reveal delayMs={i * 80} className="h-full">
                  <InsightCard insight={item} guideLabel={copy.insights.guide} readLabel={copy.insights.read} />
                </Reveal>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <CtaBand lang={lang} title={copy.cta.readyTitle(outcome.title)} defaultGoal={key} source={`outcome_${key}`} />
    </div>
  );
}
