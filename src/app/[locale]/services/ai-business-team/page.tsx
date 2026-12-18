import type { Metadata } from "next";
import { ArrowRight, CheckCircle2, ClipboardList, ListChecks, Megaphone, Handshake } from "lucide-react";
import JsonLd from "@/components/JsonLd";
import RouteCinematicHero from "@/components/hero/RouteCinematicHero";
import { Link } from "@/i18n/navigation";
import { aiBusinessTeamContent } from "@/lib/ai-business-team-content";
import { buildPageMetadata } from "@/lib/page-metadata";
import { breadcrumbJsonLd, servicePageJsonLd, webPageJsonLd } from "@/lib/structured-data";

type Props = { params: Promise<{ locale: string }> };
const path = "/services/ai-business-team";
const icons = [ClipboardList, Megaphone, Handshake, ListChecks];

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  const copy = aiBusinessTeamContent[locale === "fr" ? "fr" : "en"];
  return buildPageMetadata({ locale, path, title: copy.title, description: copy.description });
}

export default async function AiBusinessTeamPage({ params }: Props) {
  const { locale } = await params;
  const copy = aiBusinessTeamContent[locale === "fr" ? "fr" : "en"];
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
        <header className="relative overflow-hidden rounded-3xl border border-slate-700/80 bg-slate-950 px-5 py-10 text-white shadow-xl sm:px-8 sm:py-14 lg:px-12 lg:py-20" data-header-tone="dark">
          <RouteCinematicHero variant="ai-agents" priority className="absolute inset-0" />
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-slate-950 via-slate-950/95 to-slate-950/45" aria-hidden />
          <div className="relative max-w-2xl">
            <h1 className="font-serif text-4xl font-bold leading-tight text-white md:text-6xl">{copy.title}</h1>
            <p className="mt-5 text-lg leading-7 text-slate-200">{copy.description}</p>
            <p className="mt-4 leading-7 text-slate-200">{copy.intro}</p>
            <Link href={consultationHref} className="mt-7 inline-flex min-h-12 items-center gap-2 rounded-lg bg-brand-gold px-6 py-3 font-semibold text-slate-950 hover:bg-brand-gold-light">
              {copy.cta}<ArrowRight className="h-4 w-4 shrink-0" aria-hidden />
            </Link>
            <Link href="/ai-business-team-estimate" className="mt-7 ml-0 inline-flex min-h-12 items-center gap-2 rounded-lg border border-white/30 px-6 py-3 font-semibold text-white hover:bg-white/10 sm:ml-3">
              {locale === "fr" ? "Préparer une estimation" : "Build your estimate"}<ArrowRight className="h-4 w-4 shrink-0" aria-hidden />
            </Link>
          </div>
        </header>

        <div className="mx-auto max-w-6xl space-y-12 pt-12 sm:space-y-16">
          <section aria-labelledby="team-heading">
            <h2 id="team-heading" className="font-serif text-3xl font-bold text-slate-950">{copy.teamTitle}</h2>
            <div className="mt-6 grid gap-5 sm:grid-cols-2">
              {copy.team.map((assistant, index) => {
                const Icon = icons[index];
                return (
                  <article key={assistant.title} className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
                    <Icon className="h-7 w-7 text-primary-dark" aria-hidden />
                    <h3 className="mt-4 font-serif text-xl font-bold text-slate-950">{assistant.title}</h3>
                    <p className="mt-2 leading-7 text-slate-600">{assistant.description}</p>
                  </article>
                );
              })}
            </div>
          </section>

          <section className="grid gap-8 rounded-3xl border border-primary/20 bg-primary/[.04] p-6 sm:p-9 md:grid-cols-2" aria-labelledby="workflows-heading">
            <div>
              <h2 id="workflows-heading" className="font-serif text-3xl font-bold text-slate-950">{copy.workflowsTitle}</h2>
              <p className="mt-3 leading-7 text-slate-700">{copy.workflowsIntro}</p>
            </div>
            <ul className="space-y-3">
              {copy.workflows.map((workflow) => (
                <li key={workflow} className="flex gap-3 rounded-xl bg-white p-4 text-slate-700">
                  <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-primary-dark" aria-hidden />{workflow}
                </li>
              ))}
            </ul>
          </section>

          <section aria-labelledby="setup-heading" className="grid gap-8 rounded-3xl border border-brand-gold/50 bg-brand-gold/10 p-6 sm:p-9 md:grid-cols-2">
            <div>
              <h2 id="setup-heading" className="font-serif text-3xl font-bold text-slate-950">{copy.setupTitle}</h2>
              <p className="mt-4 font-serif text-4xl font-bold text-slate-950 sm:text-5xl">{copy.setupPrice}</p>
            </div>
            <ul className="space-y-3">
              {copy.setupIncludes.map((item) => (
                <li key={item} className="flex gap-3 text-slate-700">
                  <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-primary-dark" aria-hidden />{item}
                </li>
              ))}
            </ul>
          </section>

          <section aria-labelledby="assistance-heading">
            <h2 id="assistance-heading" className="font-serif text-3xl font-bold text-slate-950">{copy.assistanceTitle}</h2>
            <div className="mt-6 grid gap-5 md:grid-cols-3">
              {copy.assistance.map((plan) => (
                <article key={plan.name} className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
                  <h3 className="font-serif text-xl font-bold text-slate-950">{plan.name}</h3>
                  <p className="mt-3 text-xl font-bold text-primary-dark">{plan.price}</p>
                  <p className="mt-3 leading-7 text-slate-600">{plan.description}</p>
                </article>
              ))}
            </div>
            <p className="mt-5 text-sm leading-6 text-slate-700">{copy.terms}</p>
            <Link href="/ai-business-team-estimate" className="mt-5 inline-flex min-h-12 items-center gap-2 rounded-lg bg-primary px-6 py-3 font-semibold text-white hover:bg-primary-dark">
              {locale === "fr" ? "Préparer une estimation" : "Build your estimate"}<ArrowRight className="h-4 w-4 shrink-0" aria-hidden />
            </Link>
          </section>

          <section aria-labelledby="faq-heading">
            <h2 id="faq-heading" className="font-serif text-3xl font-bold text-slate-950">{copy.faqsTitle}</h2>
            <dl className="mt-6 grid gap-5">
              {copy.faqs.map(({ question, answer }) => (
                <div key={question} className="rounded-2xl border border-slate-200 bg-white p-6">
                  <dt className="font-serif text-xl font-bold text-slate-950">{question}</dt>
                  <dd className="mt-2 leading-7 text-slate-600">{answer}</dd>
                </div>
              ))}
            </dl>
          </section>

          <section className="rounded-3xl bg-slate-950 p-6 text-white sm:p-9">
            <h2 className="font-serif text-3xl font-bold text-white">{copy.finalTitle}</h2>
            <p className="mt-3 max-w-2xl leading-7 text-slate-200">{copy.finalBody}</p>
            <Link href={consultationHref} className="mt-5 inline-flex min-h-12 items-center gap-2 rounded-lg bg-brand-gold px-6 py-3 font-semibold text-slate-950 hover:bg-brand-gold-light">
              {copy.cta}<ArrowRight className="h-4 w-4 shrink-0" aria-hidden />
            </Link>
          </section>
        </div>
      </div>
    </div>
  );
}
