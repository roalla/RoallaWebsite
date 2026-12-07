import React from "react";
import type { Metadata } from "next";
import Image from "next/image";
import { CheckCircle2 } from "lucide-react";
import ServiceVisualTiles, { ServiceDetails } from "@/components/services/ServiceVisualTiles";
import JsonLd from "@/components/JsonLd";
import ServiceActionTiles from "@/components/services/ServiceActionTiles";
import ServiceTrends2027 from "@/components/services/ServiceTrends2027";
import SecurityGovernanceFramework from "@/components/services/SecurityGovernanceFramework";
import VisibilityCtas from "@/components/visibility/VisibilityCtas";
import { Link } from "@/i18n/navigation";
import { buildPageMetadata } from "@/lib/page-metadata";
import { breadcrumbJsonLd, servicePageJsonLd } from "@/lib/structured-data";
import {
  visibilityContent,
  type VisibilityLocale,
} from "@/lib/visibility-content";

type Props = { params: Promise<{ locale: string }> };

function contentFor(locale: string) {
  return visibilityContent[(locale === "fr" ? "fr" : "en") as VisibilityLocale];
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  const content = contentFor(locale);
  return buildPageMetadata({
    locale,
    path: "/services/search-ai-visibility",
    title: content.metadataTitle,
    description: content.metadataDescription,
  });
}

export default async function SearchAiVisibilityPage({
  params,
}: Props) {
  const { locale } = await params;
  const content = contentFor(locale);
  const path = "/services/search-ai-visibility";

  return (
    <div className="page-shell">
      <JsonLd
        data={[
          breadcrumbJsonLd(locale, [
            { name: locale === "fr" ? "Accueil" : "Home", path: "" },
            {
              name:
                locale === "fr"
                  ? "Accompagnement numérique"
                  : "Digital Enablement",
              path: "/services/digital",
            },
            { name: content.breadcrumb },
          ]),
          ...servicePageJsonLd({
            locale,
            path,
            name: content.breadcrumb,
            description: content.metadataDescription,
            serviceType: "Digital Visibility Optimization",
            offers: content.packages.map(([name, description]) => ({
              name,
              description,
            })),
            faqs: content.faqs.map(([question, answer]) => ({
              question,
              answer,
            })),
          }),
        ]}
      />

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 pt-24 lg:pt-28 pb-16">
        <header className="relative overflow-hidden rounded-2xl border border-slate-700/80 bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950 px-6 py-10 lg:px-12 lg:py-14 shadow-xl">
          <Image
            src="/images/services/search-ai-visibility-hero.opt.webp"
            alt=""
            fill
            priority
            fetchPriority="high"
            unoptimized
            sizes="(max-width: 1280px) 100vw, 1152px"
            className="pointer-events-none object-cover object-[72%_center] opacity-70"
            aria-hidden
          />
          <div
            className="pointer-events-none absolute inset-0 bg-gradient-to-r from-slate-950 via-slate-950/92 to-slate-950/50"
            aria-hidden
          />
          <div
            className="pointer-events-none absolute inset-0 bg-gradient-to-b from-slate-950/30 via-transparent to-slate-950/65"
            aria-hidden
          />
          <div
            className="pointer-events-none absolute inset-y-0 right-0 w-[55%] bg-gradient-to-l from-slate-950/45 via-slate-950/15 to-transparent"
            aria-hidden
          />
          <div className="relative max-w-3xl">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-primary-light mb-4">
                {content.eyebrow}
              </p>
              <h1 className="service-dark-heading text-4xl md:text-5xl font-serif font-bold leading-tight drop-shadow-[0_2px_12px_rgba(0,0,0,0.55)]">
                {content.title}
              </h1>
              <p className="mt-5 text-lg text-slate-200 leading-relaxed">
                {locale === "fr"
                  ? "ROALLA améliore le référencement et la visibilité dans les réponses IA pour aider les bons clients à trouver votre offre et à passer à l’action."
                  : "ROALLA improves SEO and AI search visibility so the right customers can find your offer, understand it and take the next step."}
              </p>
              <div className="mt-8">
                <VisibilityCtas
                  primaryLabel={content.primaryCta}
                  assessmentLabel={content.assessmentCta}
                  source="hero"
                />
              </div>
            </div>
          </div>
        </header>

        <div className="mx-auto max-w-6xl space-y-8 pt-8 sm:space-y-12 sm:pt-12">
          <section aria-labelledby="visibility-outcomes-title">
            <h2 id="visibility-outcomes-title" className="mb-4 font-serif text-2xl font-bold text-slate-950 sm:text-3xl">
              {locale === "fr" ? "De la découverte à la demande" : "From discovery to qualified demand"}
            </h2>
            <ServiceVisualTiles tiles={[
              { title: locale === "fr" ? "Aidez les clients à vous trouver" : "Help customers find you", summary: locale === "fr" ? "Recherche locale et réponses IA." : "Local search and AI-assisted discovery.", image: "/images/services/search-ai-visibility-hero.opt.webp" },
              { title: locale === "fr" ? "Donnez confiance et facilitez l’action" : "Build trust and make it easy to act", summary: locale === "fr" ? "Des pages claires et des étapes simples." : "Clear pages and useful next steps.", image: "/images/services/website-design-hero.opt.webp" },
              { title: locale === "fr" ? "Mesurez et améliorez" : "Measure and improve", summary: locale === "fr" ? "Suivez les demandes, les conversions et les progrès." : "Track inquiries, conversions and progress.", image: "/images/services/digital-outcome-growth.opt.webp" },
            ].map((tile, index) => ({
              ...tile,
              children: <ul className="space-y-3">{content.outcomes.slice(index * 2, index * 2 + 2).map(([title, body]) => (
                <li key={title}><strong className="block text-slate-950">{title}</strong>{body}</li>
              ))}</ul>,
            }))} />
          </section>
          <ServiceDetails title={locale === "fr" ? "Exemple de notre propre audit de visibilité" : "Example from our own visibility audit"}>
            <p className="max-w-3xl text-sm leading-6 text-slate-700">
              {locale === "fr"
                ? "En décembre 2026, nous avons relevé deux liens d’articles brisés dans notre guide destiné aux assistants IA et une FAQ qui contredisait la présence de notre guide sur le site. Nous avons corrigé les liens et harmonisé les descriptions. Pour évaluer la suite, nous suivons les impressions et les clics dans Search Console, les demandes dans Analytics et les pages citées pour des questions d’acheteurs définies."
                : "In December 2026, our audit found two broken article links in our guide for AI assistants and a FAQ that incorrectly said we had no public chatbot. We corrected the links and aligned the descriptions. To evaluate progress, we use Search Console impressions and clicks, Analytics inquiries and the pages cited for a defined set of buyer questions."}
            </p>
            <Link href={{ pathname: "/insights/[slug]", params: { slug: "search-and-ai-visibility" } }} className="mt-2 inline-flex min-h-11 items-center text-sm font-semibold text-primary-dark underline underline-offset-4">
              {locale === "fr" ? "Comprendre la visibilité dans la recherche et les réponses IA" : "Learn how search and AI visibility work"}
            </Link>
          </ServiceDetails>
          <div className="space-y-3">
          <ServiceDetails title={locale === "fr" ? "Comment nous travaillons et mesurons les progrès" : "How the work is done and measured"}>
          <section className="mb-6 rounded-2xl bg-slate-950 p-7 text-white lg:p-10" aria-labelledby="visibility-journey-title">
            <h2 id="visibility-journey-title" className="service-dark-heading text-3xl font-serif font-bold">{content.buyerJourneyTitle}</h2>
            <p className="mt-3 max-w-3xl leading-7 text-slate-300">{content.buyerJourneyIntro}</p>
            <ol className="mt-8 grid gap-3 md:grid-cols-3 lg:grid-cols-6">
              {content.buyerJourney.map((step, index) => (
                <li key={step} className="rounded-xl border border-white/15 bg-white/[0.06] p-4">
                  <span className="text-xs font-bold text-primary-light">{String(index + 1).padStart(2, "0")}</span>
                  <p className="mt-2 text-sm font-semibold">{step}</p>
                </li>
              ))}
            </ol>
          </section>
          <section className="py-6 border-y border-slate-200">
            <h2 className="text-3xl font-serif font-bold text-slate-900">
              {content.processTitle}
            </h2>
            <ol className="mt-8 grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {content.process.map(([title, body], index) => (
                <li
                  key={title}
                  className="rounded-xl bg-slate-50 border border-slate-200 p-5"
                >
                  <span className="text-xs font-bold text-primary-dark">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <h3 className="mt-2 font-serif font-bold text-slate-900">
                    {title}
                  </h3>
                  <p className="mt-2 text-sm text-slate-600">{body}</p>
                </li>
              ))}
            </ol>
          </section>
          <section className="rounded-2xl bg-slate-100 p-7 lg:p-10">
            <h2 className="text-2xl font-serif font-bold text-slate-900">
              {content.measurementTitle}
            </h2>
            <p className="mt-3 text-slate-700 leading-relaxed">
              {content.measurementBody}
            </p>
            <div className="mt-6 border-l-4 border-brand-gold bg-white p-5">
              <h3 className="font-bold text-slate-900">
                {content.disclaimerTitle}
              </h3>
              <p className="mt-2 text-sm text-slate-700">
                {content.disclaimer}
              </p>
            </div>
          </section>
          </ServiceDetails>
          <ServiceDetails title={locale === "fr" ? "Options, outils et services" : "Options, tools and services"}>
          <ServiceActionTiles
            serviceId="search-ai-visibility"
            locale={locale === "fr" ? "fr" : "en"}
            className="pt-6"
          />
          <section className="py-6">
            <h2 className="text-3xl font-serif font-bold text-slate-900">
              {content.packagesTitle}
            </h2>
            <div className="mt-8 grid md:grid-cols-2 gap-5">
              {content.packages.map(([title, body]) => (
                <article
                  key={title}
                  className="rounded-xl border border-primary/20 bg-primary/[0.03] p-6"
                >
                  <h3 className="text-lg font-serif font-bold text-slate-900">
                    {title}
                  </h3>
                  <p className="mt-2 text-sm text-slate-700">{body}</p>
                </article>
              ))}
            </div>
          </section>
          <section className="pt-6" aria-labelledby="digital-product-visibility-title">
            <div className="rounded-2xl border border-slate-200 bg-slate-950 p-7 text-white sm:p-9 lg:grid lg:grid-cols-[1.05fr_.95fr] lg:gap-10">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.16em] text-primary-light">
                  {content.productEyebrow}
                </p>
                <h2 id="digital-product-visibility-title" className="service-dark-heading mt-3 text-3xl font-serif font-bold">
                  {content.productTitle}
                </h2>
                <p className="mt-4 leading-relaxed text-slate-300">{content.productBody}</p>
                <div className="mt-6 flex flex-col gap-3 sm:flex-row">
                  <Link
                    href="/services/portfolio/digital-products"
                    className="inline-flex min-h-[48px] items-center justify-center rounded-lg bg-brand-gold px-6 py-3 text-sm font-semibold text-slate-950 transition-colors hover:bg-brand-gold-light"
                  >
                    {content.productPortfolioCta}
                  </Link>
                  <Link
                    href={{
                      pathname: "/contact",
                      query: { intent: "visibility", source: "visibility-product" },
                    }}
                    className="inline-flex min-h-[48px] items-center justify-center rounded-lg border border-white/30 px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-white/10"
                  >
                    {content.productInquiryCta}
                  </Link>
                </div>
              </div>
              <ul className="mt-7 space-y-3 lg:mt-0">
                {content.productItems.map((item) => (
                  <li key={item} className="flex gap-3 rounded-lg border border-white/10 bg-white/[0.05] p-4 text-sm leading-6 text-slate-200">
                    <CheckCircle2 className="mt-1 h-4 w-4 shrink-0 text-primary-light" aria-hidden />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </section>
          </ServiceDetails>
          <ServiceDetails title={locale === "fr" ? "Référencement, recherche IA et questions fréquentes" : "SEO, AI search and frequently asked questions"}>
          <section className="pb-6">
            <h2 className="text-3xl font-serif font-bold text-slate-900">
              {content.includesTitle}
            </h2>
            <p className="mt-3 text-slate-700 max-w-3xl">
              {content.includesIntro}
            </p>
            <div className="mt-8 grid md:grid-cols-2 gap-5">
              {content.lanes.map((lane) => (
                <article
                  key={lane.title}
                  className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm"
                >
                  <h3 className="text-xl font-serif font-bold text-slate-900">
                    {lane.title}
                  </h3>
                  <ul className="mt-4 space-y-2">
                    {lane.items.map((item) => (
                      <li
                        key={item}
                        className="flex gap-2.5 text-sm text-slate-700"
                      >
                        <CheckCircle2
                          className="w-4 h-4 text-primary shrink-0 mt-0.5"
                          aria-hidden
                        />
                        {item}
                      </li>
                    ))}
                  </ul>
                </article>
              ))}
            </div>
          </section>
          <section className="pb-6" aria-labelledby="visibility-jobs-title">
            <h2 id="visibility-jobs-title" className="text-3xl font-serif font-bold text-slate-900">
              {content.jobsTitle}
            </h2>
            <p className="mt-3 max-w-3xl text-slate-700 leading-relaxed">{content.jobsIntro}</p>
            <div className="mt-8 grid gap-4 sm:grid-cols-2">
              {content.jobs.map(([label, role, body]) => (
                <article key={label} className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
                  <p className="font-serif text-2xl font-bold text-slate-950">{label}</p>
                  <p className="mt-1 text-sm font-semibold text-primary-dark">{role}</p>
                  <p className="mt-3 text-sm leading-6 text-slate-700">{body}</p>
                </article>
              ))}
            </div>
          </section>
          <section className="py-6">
            <h2 className="text-3xl font-serif font-bold text-slate-900">
              {content.faqTitle}
            </h2>
            <div className="mt-7 divide-y divide-slate-200 border-y border-slate-200">
              {content.faqs.map(([question, answer]) => (
                <details key={question} className="group py-4">
                  <summary className="cursor-pointer font-semibold text-slate-900 focus:outline-none focus-visible:ring-2 focus-visible:ring-primary">
                    {question}
                  </summary>
                  <p className="mt-3 pr-6 text-sm text-slate-700 leading-relaxed">
                    {answer}
                  </p>
                </details>
              ))}
            </div>
          </section>
          <ServiceTrends2027
            serviceId="search-ai-visibility"
            locale={locale === "fr" ? "fr" : "en"}
          />
          <section className="py-6">
            <h2 className="text-2xl font-serif font-bold text-slate-900">
              {content.insightsTitle}
            </h2>
            <div className="mt-5 grid gap-3 md:grid-cols-3">
              {content.insights.map(([slug, title]) => (
                <Link
                  key={slug}
                  href={{ pathname: "/insights/[slug]", params: { slug } }}
                  className="rounded-lg border border-slate-200 bg-white px-5 py-4 font-semibold text-primary-dark hover:border-primary transition-colors"
                >
                  {title}
                </Link>
              ))}
            </div>
          </section>
          </ServiceDetails>
          </div>

          <aside className="rounded-2xl bg-slate-900 px-7 py-10 lg:px-12 lg:py-14 text-white">
            <h2 className="text-3xl font-serif font-bold text-white">
              {content.finalTitle}
            </h2>
            <p className="mt-3 text-slate-300 max-w-2xl">{content.finalBody}</p>
            <div className="mt-7">
              <VisibilityCtas
                primaryLabel={content.primaryCta}
                assessmentLabel={content.assessmentCta}
                source="final"
              />
            </div>
          </aside>
        </div>
      </div>
      <SecurityGovernanceFramework locale={locale} service="visibility" />
    </div>
  );
}
