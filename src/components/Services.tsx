"use client";

import React, { useEffect } from "react";
import Image from "next/image";
import Reveal from "./motion/Reveal";
import { useLocale, useTranslations } from "next-intl";
import { Link, useRouter } from "@/i18n/navigation";
import {
  TrendingUp,
  Users,
  Target,
  BarChart3,
  ArrowRight,
  CheckCircle,
  Award,
  Briefcase,
  Network,
  type LucideIcon,
} from "lucide-react";
import ScheduleButton from "./ScheduleButton";
import StickyMobileCTA from "./StickyMobileCTA";
import ServiceMiniFAQ from "./services/ServiceMiniFAQ";
import type { ConsultingFocus } from "@/lib/consultation-request";
import { SERVICE_PAGE_FAQ_KEYS } from "@/lib/service-faq-jsonld";
import {
  ServicePageHero,
  ConsultingHeroVisual,
  ServiceAnchorNav,
  ServiceSectionHeading,
  ServicePageCTA,
  serviceCardClass,
  serviceCardIconMotionClass,
  servicePrimaryLinkClass,
} from "./services/ServicePageSections";

const serviceIcons = [Target, TrendingUp, Users, BarChart3] as const;
const serviceAnchors = [
  "strategy-roadmaps",
  "operations",
  "leadership",
  "readiness",
] as const;
const fitKeys = ["fit1", "fit2", "fit3"] as const;
const howWeWorkSteps = ["step1", "step2", "step3", "step4"] as const;

type ConsultingService = {
  title: string;
  desc: string;
  features: string[];
  ideal: string;
  outcome: string;
  notFor: string;
  icon: LucideIcon;
  focus: ConsultingFocus;
  anchor: string;
  starter: string;
  starterBody: string;
};

function ConsultingServiceCard({
  service,
  t,
}: {
  service: ConsultingService;
  t: ReturnType<typeof useTranslations<"services">>;
}) {
  return (
    <Reveal as="article" id={service.anchor} className="scroll-mt-28 h-full">
      <div className={serviceCardClass}>
        <div className="p-7 lg:p-8 flex flex-col flex-1">
          <div className="flex items-start gap-4 mb-5">
            <div
              className={`w-11 h-11 shrink-0 rounded-md border border-primary/20 bg-primary/10 flex items-center justify-center group-hover:border-primary/35 group-hover:bg-primary/15 transition-colors duration-300 ${serviceCardIconMotionClass}`}
            >
              <service.icon className="w-5 h-5 text-primary-dark" />
            </div>
            <div className="min-w-0 flex-1">
              <h3 className="text-lg font-serif font-bold text-slate-900">
                {service.title}
              </h3>
              <p className="mt-2 text-sm text-slate-700 leading-relaxed">
                {service.desc}
              </p>
            </div>
          </div>

          <p className="text-sm font-medium text-slate-800 border-l-4 border-primary bg-primary/[0.06] rounded-r-md pl-3 py-2 mb-5 leading-relaxed">
            {service.ideal}
          </p>

          <div className="space-y-3 mb-5 text-sm">
            <p className="text-slate-800 bg-slate-50 rounded-md border border-slate-200 px-3 py-2.5">
              <span className="block text-xs font-semibold uppercase tracking-wide text-primary-dark mb-1">
                {t("outcomeLabel")}
              </span>
              {service.outcome}
            </p>
            <p className="text-slate-700 px-3">
              <span className="block text-xs font-semibold uppercase tracking-wide text-slate-600 mb-1">
                {t("notForLabel")}
              </span>
              {service.notFor}
            </p>
          </div>

          <ul className="space-y-2 mb-6">
            {service.features.map((feature) => (
              <li
                key={feature}
                className="flex items-start text-sm text-slate-700"
              >
                <CheckCircle className="w-4 h-4 mr-2 flex-shrink-0 mt-0.5 text-primary-dark" />
                <span>{feature}</span>
              </li>
            ))}
          </ul>

          <div className="mb-6 rounded-lg border border-brand-gold/40 bg-brand-gold/10 p-4">
            <span className="text-[11px] font-bold uppercase tracking-wide text-slate-600">
              {t("starterOfferLabel")}
            </span>
            <p className="mt-1 font-serif font-bold text-slate-950">{service.starter}</p>
            <p className="mt-1 text-xs leading-5 text-slate-600">{service.starterBody}</p>
          </div>

          <div className="mt-auto pt-5 border-t border-slate-200">
            <Link
              href={{
                pathname: "/contact",
                query: { intent: "consulting", focus: service.focus },
              }}
              className={servicePrimaryLinkClass}
            >
              {t("requestConsultation")}
              <ArrowRight className="ml-2 w-4 h-4" />
            </Link>
          </div>
        </div>
      </div>
    </Reveal>
  );
}

const Services = () => {
  const t = useTranslations("services");
  const tCommon = useTranslations("common");
  const tBreadcrumb = useTranslations("breadcrumb");
  const locale = useLocale();
  const french = locale === "fr";
  const router = useRouter();

  useEffect(() => {
    if (window.location.hash === "#technology-advisory") {
      router.replace("/services/technology-advisory");
    }
  }, [router]);

  const services: ConsultingService[] = [
    {
      title: t("s0Title"),
      desc: t("s0Desc"),
      features: [t("s0F1"), t("s0F2"), t("s0F3")],
      ideal: t("s0Ideal"),
      outcome: t("s0Outcome"),
      notFor: t("s0NotFor"),
      icon: serviceIcons[0],
      focus: "strategy",
      anchor: serviceAnchors[0],
      starter: french ? "Sprint d’alignement stratégique" : "Strategy Alignment Sprint",
      starterBody: french ? "Plan de 90 jours, priorités, propriétaires, mesures et critères de décision. Habituellement 1 à 2 semaines." : "A 90-day plan with priorities, owners, measures, and decision criteria. Usually 1 to 2 weeks.",
    },
    {
      title: t("s1Title"),
      desc: t("s1Desc"),
      features: [t("s1F1"), t("s1F2"), t("s1F3")],
      ideal: t("s1Ideal"),
      outcome: t("s1Outcome"),
      notFor: t("s1NotFor"),
      icon: serviceIcons[1],
      focus: "operations",
      anchor: serviceAnchors[1],
      starter: french ? "Sprint de flux et responsabilités" : "Workflow and Ownership Sprint",
      starterBody: french ? "Flux actuel, goulots, droits de décision et une expérience d’amélioration mesurable. Habituellement 1 à 2 semaines." : "Current workflow, bottlenecks, decision rights, and one measurable improvement experiment. Usually 1 to 2 weeks.",
    },
    {
      title: t("s2Title"),
      desc: t("s2Desc"),
      features: [t("s2F1"), t("s2F2"), t("s2F3")],
      ideal: t("s2Ideal"),
      outcome: t("s2Outcome"),
      notFor: t("s2NotFor"),
      icon: serviceIcons[2],
      focus: "team",
      anchor: serviceAnchors[2],
      starter: french ? "Sprint de rythme de leadership" : "Leadership Operating Rhythm Sprint",
      starterBody: french ? "Rôles, décisions, réunions, escalades et cadence de responsabilisation. Habituellement 1 à 2 semaines." : "Roles, decisions, meetings, escalation paths, and accountability cadence. Usually 1 to 2 weeks.",
    },
    {
      title: t("s3Title"),
      desc: t("s3Desc"),
      features: [t("s3F1"), t("s3F2"), t("s3F3")],
      ideal: t("s3Ideal"),
      outcome: t("s3Outcome"),
      notFor: t("s3NotFor"),
      icon: serviceIcons[3],
      focus: "data",
      anchor: serviceAnchors[3],
      starter: french ? "Sprint de données et décisions" : "Data and Decision Readiness Sprint",
      starterBody: french ? "Mesures prioritaires, sources, définitions, responsabilités et prochaine amélioration de rapport. Habituellement 1 à 2 semaines." : "Priority measures, sources, definitions, ownership, and the next useful reporting improvement. Usually 1 to 2 weeks.",
    },
  ];

  const stats = [
    { value: t("stat1Value"), label: t("stat1Label"), icon: Award },
    { value: t("stat2Value"), label: t("stat2Label"), icon: Briefcase },
    { value: t("stat3Value"), label: t("stat3Label"), icon: Users },
  ];

  const outcomes = [
    {
      label: t("outcome1Label"),
      title: t("outcome1Title"),
      body: t("outcome1Body"),
      link: t("outcome1Link"),
      alt: t("outcome1Alt"),
      href: "#strategy-roadmaps",
      image: "/images/programs/business-outcome-focus.opt.webp",
    },
    {
      label: t("outcome2Label"),
      title: t("outcome2Title"),
      body: t("outcome2Body"),
      link: t("outcome2Link"),
      alt: t("outcome2Alt"),
      href: "#operations",
      image: "/images/programs/business-outcome-improve.opt.webp",
    },
    {
      label: t("outcome3Label"),
      title: t("outcome3Title"),
      body: t("outcome3Body"),
      link: t("outcome3Link"),
      alt: t("outcome3Alt"),
      href: "#leadership",
      image: "/images/programs/business-outcome-lead.opt.webp",
    },
  ];

  return (
    <section id="services" className="relative bg-slate-50/60 pb-16">
      <ServicePageHero
        layout="bleed"
        breadcrumb={[{ label: tBreadcrumb("home"), href: "/" }, { label: tBreadcrumb("businessEnablement") }]}
        breadcrumbLabel={tBreadcrumb("label")}
        variant="consulting"
        backgroundImage="/images/services/business-advisory-hero.opt.webp"
        backgroundScrim="strong"
        backgroundObjectClass="object-[68%_42%]"
        eyebrow={t("heroEyebrow")}
        title={t("title")}
        subtitle={t("subtitle")}
        subtitleHighlight={t("subtitleHighlight")}
        journeyLine={undefined}
        stats={stats}
        visual={
          <ConsultingHeroVisual
            contrast="solid"
            proofTitle={t("heroProofTitle")}
            proofSubtitle={t("heroProofSubtitle")}
            outcomes={[t("heroOutcome1"), t("heroOutcome2"), t("heroOutcome3")]}
            caseLines={[t("heroCase1"), t("heroCase2")]}
          />
        }
        primaryCta={
          <ScheduleButton variant="hero" size="md" icon>
            {t("ctaButton")}
          </ScheduleButton>
        }
        ctaSubtext={tCommon("ctaSubtext")}
        tertiaryLink={{ href: "/assessment", label: t("heroCtaAssessment") }}
      />

      <div className="max-w-6xl mx-auto px-4 pt-12 sm:px-6 lg:px-8 lg:pt-16">
        <Reveal className="mb-10 grid gap-4 md:grid-cols-3">
          {[
            { href: "/assessment" as const, title: french ? "Plan de valeur d’affaires" : "Business Value Blueprint", body: french ? "Obtenez un point de départ et une direction simple sur 90 jours." : "Get a recommended starting point and a simple 90-day direction." },
            { href: "/tools/advisory-value-calculators" as const, title: french ? "Calculateurs de valeur" : "Advisory Value Calculators", body: french ? "Explorez le coût possible des processus, des réunions et des décisions retardées." : "Explore the possible cost of workflow friction, meetings, and delayed decisions." },
            { href: "/tools/execution-partner-dashboard" as const, title: french ? "Aperçu du suivi d’exécution" : "Execution Dashboard Preview", body: french ? "Essayez un tableau simple pour les priorités, les responsables et les mesures." : "Try a simple board for priorities, owners, and measures." },
          ].map((tool) => <a key={tool.href} href={`/${locale}${tool.href}`} className="group rounded-xl border border-slate-200 bg-white p-5 shadow-sm transition hover:border-primary/40"><p className="font-serif text-lg font-bold text-slate-950">{tool.title}</p><p className="mt-2 text-sm leading-6 text-slate-600">{tool.body}</p><span className="mt-4 inline-flex items-center text-sm font-semibold text-primary-dark">{french ? "Ouvrir l’outil" : "Open the tool"}<ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" /></span></a>)}
        </Reveal>

        <Reveal
          as="section"
          id="business-outcomes"
          className="mb-10 scroll-mt-28 overflow-hidden rounded-3xl bg-slate-950 px-5 py-8 text-white shadow-xl sm:px-7 lg:px-9 lg:py-10"
        >
          <div className="max-w-3xl">
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-brand-gold">
              {t("outcomesEyebrow")}
            </p>
            <h2 className="mt-3 text-3xl font-serif font-bold text-white lg:text-4xl">
              {t("outcomesTitle")}
            </h2>
            <p className="mt-4 text-base leading-7 text-slate-300">
              {t("outcomesDescription")}
            </p>
          </div>

          <div className="mt-8 grid gap-5 lg:grid-cols-3">
            {outcomes.map((outcome) => (
              <article key={outcome.href} className="group overflow-hidden rounded-2xl border border-white/10 bg-white/[0.06]">
                <div className="relative aspect-[3/2] overflow-hidden">
                  <Image
                    src={outcome.image}
                    alt={outcome.alt}
                    fill
                    loading="lazy"
                    unoptimized
                    decoding="async"
                    sizes="(min-width: 1024px) 360px, (min-width: 768px) 50vw, 100vw"
                    className="object-cover transition duration-500 group-hover:scale-[1.03]"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950/45 to-transparent" aria-hidden />
                </div>
                <div className="p-5">
                  <p className="text-xs font-bold uppercase tracking-[0.16em] text-brand-gold">{outcome.label}</p>
                  <h3 className="mt-2 text-xl font-serif font-bold text-white">{outcome.title}</h3>
                  <p className="mt-3 text-sm leading-6 text-slate-300">{outcome.body}</p>
                  <a href={outcome.href} className="mt-5 inline-flex items-center text-sm font-semibold text-white hover:text-brand-gold">
                    {outcome.link}
                    <ArrowRight className="ml-2 h-4 w-4" aria-hidden />
                  </a>
                </div>
              </article>
            ))}
          </div>

          <div className="mt-7 flex flex-col gap-5 rounded-2xl border border-white/10 bg-white/[0.05] p-5 sm:flex-row sm:items-center sm:justify-between lg:p-6">
            <div className="max-w-3xl">
              <h3 className="text-xl font-serif font-bold text-white">{t("outcomesInsightTitle")}</h3>
              <p className="mt-2 text-sm leading-6 text-slate-300">{t("outcomesInsightBody")}</p>
            </div>
            <Link
              href={{ pathname: "/contact", query: { intent: "consulting", focus: "strategy" } }}
              className="inline-flex shrink-0 items-center justify-center rounded-lg bg-primary px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-primary-dark"
            >
              {t("outcomesCta")}
              <ArrowRight className="ml-2 h-4 w-4" aria-hidden />
            </Link>
          </div>
        </Reveal>

        <ServiceAnchorNav
          label={t("jumpNavLabel")}
          items={[
            { id: "business-outcomes", label: t("outcomesEyebrow") },
            ...services.map((s) => ({ id: s.anchor, label: s.title })),
          ]}
        />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
          {services.map((service) => (
            <ConsultingServiceCard
              key={service.anchor}
              service={service}
              t={t}
            />
          ))}
        </div>

        <p className="mt-6 text-xs leading-5 text-slate-500">
          {french ? "Les résultats chiffrés publiés reposent sur des preuves d’engagement confirmées. Chaque organisation est différente et aucun résultat futur n’est garanti." : "Published quantified results are based on confirmed engagement evidence. Every organization is different, and future results are not guaranteed."}
        </p>

        <Reveal className="mt-10 rounded-2xl border border-primary/25 bg-white p-6 lg:p-8">
          <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
            <div className="flex items-start gap-4 max-w-3xl">
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-primary/10">
                <Network className="h-5 w-5 text-primary-dark" aria-hidden />
              </span>
              <div>
                <h2 className="text-xl font-serif font-bold text-slate-900">
                  {t("technologyTitle")}
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-slate-700">
                  {t("technologyPageTeaser")}
                </p>
              </div>
            </div>
            <Link
              href="/services/technology-advisory"
              className={servicePrimaryLinkClass}
            >
              {t("technologyPageTeaserCta")}
              <ArrowRight className="ml-2 w-4 h-4" />
            </Link>
          </div>
        </Reveal>

        <Reveal className="mt-16 pt-12 border-t-2 border-slate-200">
          <ServiceSectionHeading
            title={t("engagementTitle")}
            description={t("engagementSubtitle")}
          />
          <ol className="grid grid-cols-1 sm:grid-cols-2 gap-4 lg:gap-6">
            {howWeWorkSteps.map((stepKey, index) => (
              <li
                key={stepKey}
                className="rounded-lg border border-slate-200 bg-white p-5 lg:p-6 flex gap-4"
              >
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-md bg-primary/10 text-sm font-bold text-primary-dark">
                  {index + 1}
                </span>
                <div className="min-w-0">
                  <p className="text-xs font-semibold uppercase tracking-wide text-slate-500 mb-1">
                    {t("stepLabel", { number: index + 1 })}
                  </p>
                  <p className="text-sm text-slate-800 leading-relaxed">
                    {t(stepKey)}
                  </p>
                </div>
              </li>
            ))}
          </ol>
        </Reveal>

        <Reveal className="mt-16 pt-12 border-t-2 border-slate-200 grid lg:grid-cols-2 gap-6">
          <div className="rounded-lg border-2 border-primary/30 bg-primary/[0.04] p-6 lg:p-8">
            <h2 className="text-xl font-serif font-bold text-slate-900 mb-4">
              {t("fitTitle")}
            </h2>
            <ul className="space-y-3">
              {fitKeys.map((key) => (
                <li
                  key={key}
                  className="flex items-start gap-2.5 text-sm font-medium text-slate-800"
                >
                  <CheckCircle className="w-4 h-4 text-primary-dark shrink-0 mt-0.5" />
                  {t(key)}
                </li>
              ))}
            </ul>
          </div>
          <div className="rounded-lg border border-slate-300 bg-slate-100 p-6 lg:p-8 flex flex-col justify-center gap-4">
            <p className="text-slate-800 leading-relaxed text-sm font-medium">
              {t("fitDigitalNote")}
            </p>
            <Link
              href="/services/digital"
              className="inline-flex items-center text-primary-dark font-semibold text-sm hover:underline"
            >
              {t("compareBuildingLink")}
              <ArrowRight className="ml-1.5 w-4 h-4" />
            </Link>
            <p className="text-sm text-slate-700 border-t border-slate-200 pt-4">
              {t("fitAssessmentTeaser")}{" "}
              <Link href="/assessment" className="link-action font-medium">
                {t("heroCtaAssessment")}
              </Link>
            </p>
          </div>
        </Reveal>

        <Reveal className="mt-16 pt-12 border-t-2 border-slate-200">
          <ServiceSectionHeading title={t("faqTitle")} />
          <ServiceMiniFAQ namespace="services" keys={SERVICE_PAGE_FAQ_KEYS} />
        </Reveal>

        <ServicePageCTA
          badge={t("ctaBadge")}
          title={t("ctaTitle")}
          subtitle={t("ctaSubtitle")}
          qualifier={t("ctaQualifier")}
          ctaSubtext={tCommon("ctaSubtext")}
          primaryCta={
            <ScheduleButton
              variant="secondary"
              size="lg"
              icon
              className="bg-white text-slate-900 hover:bg-slate-100 border-0"
            >
              {t("ctaButton")}
            </ScheduleButton>
          }
          secondaryCta={
            <Link
              href="/assessment"
              className="inline-flex items-center justify-center text-sm font-medium text-slate-300 hover:text-white underline underline-offset-4 transition-colors"
            >
              {t("ctaAssessment")}
            </Link>
          }
          confidentiality={{
            href: "/contact",
            label: t("confidentialityLink"),
            title: t("ctaConfidentialTitle"),
            hint: t("ctaConfidentialHint"),
          }}
          links={[
            {
              href: "/services/technology-advisory",
              label: t("technologyPageTeaserCta"),
              title: t("ctaPathTechnologyTitle"),
              hint: t("ctaPathTechnologyHint"),
            },
            {
              href: "/programs/workshops/decision-hour",
              label: french ? "Découvrir l’atelier de prise de décision" : "Explore the Decision Hour workshop",
              title: french ? "Votre équipe doit prendre une décision?" : "Does your team need to make a decision?",
              hint: french ? "Travaillez sur une question précise et désignez une personne responsable du suivi." : "Bring one open question and leave with a decision record and an owner.",
            },
            {
              href: "/programs/workshops",
              label: t("crossLinkWorkshops"),
              title: t("ctaPathWorkshopsTitle"),
              hint: t("ctaPathWorkshopsHint"),
            },
            {
              href: "/services/digital-events",
              label: t("crossLinkDigitalEvents"),
              title: t("ctaPathEventsTitle"),
              hint: t("ctaPathEventsHint"),
            },
            {
              href: "/services/digital",
              label: t("crossLinkDigital"),
              title: t("ctaPathDigitalTitle"),
              hint: t("ctaPathDigitalHint"),
            },
            {
              href: "/services/portfolio",
              label: t("crossLinkOurWork"),
              title: t("ctaPathPortfolioTitle"),
              hint: t("ctaPathPortfolioHint"),
            },
          ]}
        />
      </div>
      <StickyMobileCTA
        label={t("ctaButton")}
        sublabel={tCommon("ctaSubtext")}
      />
    </section>
  );
};

export default Services;
