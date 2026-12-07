'use client'

import { useEffect, useMemo, useRef, useState } from 'react'
import Image from 'next/image'
import { ArrowRight, Check, BookOpen } from 'lucide-react'
import { Link } from '@/i18n/navigation'
import ServiceVisualTiles, { ServiceDetails } from '@/components/services/ServiceVisualTiles'
import { industryIntroductions, industryOutcomes } from '@/lib/industry-outcomes'
import Reveal from '@/components/motion/Reveal'
import AiEmployeeIndustryDetail from '@/components/AiEmployeeIndustryDetail'
import { trackAnalyticsEvent } from '@/lib/analytics'
import { aiEmployeeContent } from '@/lib/ai-employee-content'
import {
  INDUSTRY_SERVICE_TILE_IMAGES,
  SERVICE_KEYS,
  toIndustryOptImageSrc,
  type IndustryHub,
  type IndustryHubServiceKey,
} from '@/lib/industry-hub-content'
import { usePrefersReducedMotion } from '@/hooks/usePrefersReducedMotion'
import IndustryHeroMotion from '@/components/industries/IndustryHeroMotion'
import IndustryTechnologyCategoryVisual, {
  supportsIndustryTechnologyCategoryVisual,
} from '@/components/industries/IndustryTechnologyCategoryVisual'

const PATH_HASH_PREFIX = 'path='

function fitBriefQuery(hub: IndustryHub, conversionSource: string) {
  return {
    industry: hub.label,
    icp: hub.label,
    campaign: 'industry-hub',
    conversion_source: conversionSource,
    entry_page: `/industries/${hub.id}`,
    signal: 'ai-employee',
  }
}

function fitBriefHref(hub: IndustryHub, conversionSource: string) {
  return {
    pathname: '/tools/ai-employee-fit-brief' as const,
    query: fitBriefQuery(hub, conversionSource),
  }
}

function fitBriefAbsoluteHref(language: 'en' | 'fr', hub: IndustryHub, conversionSource: string) {
  return `/${language}/tools/ai-employee-fit-brief?${new URLSearchParams(fitBriefQuery(hub, conversionSource)).toString()}`
}

function contactAbsoluteHref(
  language: 'en' | 'fr',
  hub: IndustryHub,
  contactQuery: Record<string, string>,
) {
  return `/${language}/contact?${new URLSearchParams(contactQuery).toString()}`
}

function ucPathwayHref(
  hub: IndustryHub,
  focus: 'ucaas' | 'ccaas' | 'ai-employee',
  conversionSource: string,
) {
  return {
    pathname: '/services/unified-communications-contact-centres-ai-employees' as const,
    query: {
      industry: hub.id,
      focus,
      campaign: 'industry-hub',
      conversion_source: conversionSource,
      entry_page: `/industries/${hub.id}`,
      signal: focus === 'ai-employee' ? 'ai-employee' : 'unified-communications',
    },
  }
}

function serviceHref(hub: IndustryHub, key: IndustryHubServiceKey) {
  switch (key) {
    case 'aiEmployee':
      return fitBriefHref(hub, 'industry_hub_ai_employee')
    case 'security':
      return '/services/security-risk-compliance' as const
    case 'ucaas':
      return ucPathwayHref(hub, 'ucaas', 'industry_hub_ucaas')
    case 'ccaas':
      return ucPathwayHref(hub, 'ccaas', 'industry_hub_ccaas')
    case 'cloudMigration':
      return { pathname: '/solutions/[slug]' as const, params: { slug: 'cloud-infrastructure' } }
    case 'automation':
      return '/services/automation' as const
    case 'visibility':
      return '/services/search-ai-visibility' as const
    case 'websites':
      return '/website-design' as const
  }
}

function startHereHref(hub: IndustryHub) {
  switch (hub.startHere.target) {
    case 'ai-employee':
    case 'fit-brief':
      return fitBriefHref(hub, 'industry_hub_start_here')
    case 'security':
      return '/services/security-risk-compliance' as const
    case 'communications':
      return ucPathwayHref(hub, 'ucaas', 'industry_hub_start_here')
    case 'assessment':
      return '/assessment' as const
  }
}

function proofHref(hub: IndustryHub) {
  if (hub.proof.proof.kind === 'insight') {
    return {
      pathname: '/insights/[slug]' as const,
      params: { slug: hub.proof.proof.slug },
    }
  }
  return {
    pathname: '/use-cases' as const,
    hash: hub.proof.proof.slug,
  }
}

function readPathFromHash(hash: string): IndustryHubServiceKey | null {
  const raw = hash.replace(/^#/, '')
  if (!raw.startsWith(PATH_HASH_PREFIX)) return null
  const key = raw.slice(PATH_HASH_PREFIX.length)
  return (SERVICE_KEYS as readonly string[]).includes(key) ? (key as IndustryHubServiceKey) : null
}

function writePathHash(key: IndustryHubServiceKey | null) {
  const url = new URL(window.location.href)
  url.hash = key ? `${PATH_HASH_PREFIX}${key}` : ''
  window.history.replaceState(window.history.state, '', `${url.pathname}${url.search}${url.hash}`)
}

export default function IndustryHubPage({
  locale,
  hub,
}: {
  locale: string
  hub: IndustryHub
}) {
  const french = locale === 'fr'
  const language = french ? 'fr' : 'en'
  const reduceMotion = usePrefersReducedMotion()
  const aiCopy = aiEmployeeContent[language]
  const aiIndustry = aiCopy.industries.find((entry) => entry.id === hub.id)
  const [selectedPath, setSelectedPath] = useState<IndustryHubServiceKey | null>(null)
  const detailRef = useRef<HTMLDivElement>(null)
  const contactQuery = useMemo(
    () => ({
      intent: 'consulting',
      from_page: `/industries/${hub.id}`,
      goal: french
        ? `Secteur: ${hub.label}. ${hub.hero.title}`
        : `Industry: ${hub.label}. ${hub.hero.title}`,
      reference: hub.id,
    }),
    [french, hub.hero.title, hub.id, hub.label],
  )
  const isTrades = hub.id === 'trades-field'
  const aiFitHref = useMemo(
    () => fitBriefAbsoluteHref(language, hub, 'industry_hub_path_detail'),
    [hub, language],
  )
  const aiContactHref = useMemo(
    () => contactAbsoluteHref(language, hub, contactQuery),
    [contactQuery, hub, language],
  )

  const trackService = (key: IndustryHubServiceKey) => {
    trackAnalyticsEvent('industry_hub_service_click', {
      industry: hub.id,
      service: key,
    })
  }

  const selectPath = (key: IndustryHubServiceKey, opts?: { scroll?: boolean; track?: boolean }) => {
    setSelectedPath(key)
    writePathHash(key)
    if (opts?.track !== false) trackService(key)
    if (opts?.scroll !== false) {
      window.requestAnimationFrame(() => {
        detailRef.current?.scrollIntoView({
          behavior: reduceMotion ? 'auto' : 'smooth',
          block: 'start',
        })
      })
    }
  }

  useEffect(() => {
    if (!window.location.hash) window.scrollTo({ top: 0, left: 0, behavior: 'auto' })
    const fromHash = readPathFromHash(window.location.hash)
    const allowed = fromHash
    setSelectedPath(allowed)
    if (allowed) {
      window.requestAnimationFrame(() => {
        detailRef.current?.scrollIntoView({ behavior: 'auto', block: 'start' })
      })
    }
  }, [hub.id])

  useEffect(() => {
    const onHashChange = () => {
      const fromHash = readPathFromHash(window.location.hash)
      setSelectedPath(fromHash)
      if (fromHash) {
        window.requestAnimationFrame(() => {
          detailRef.current?.scrollIntoView({
            behavior: reduceMotion ? 'auto' : 'smooth',
            block: 'start',
          })
        })
      }
    }
    window.addEventListener('hashchange', onHashChange)
    return () => window.removeEventListener('hashchange', onHashChange)
  }, [reduceMotion])

  const selectedBlock = selectedPath ? hub.services[selectedPath] : null
  const showAiDetail = selectedPath === 'aiEmployee' && Boolean(aiIndustry)
  const outcomes = industryOutcomes[hub.id]
  const startHref = startHereHref(hub)

  return (
    <div className="page-shell bg-white">
      <section
        data-header-tone="dark"
        className="relative isolate overflow-hidden bg-slate-950 px-4 pb-8 pt-24 text-white sm:px-6 lg:px-8 lg:pb-14 lg:pt-32"
      >
        <div className="absolute inset-0 -z-10" aria-hidden>
          <Image
            src={toIndustryOptImageSrc(hub.heroImage.src)}
            alt=""
            fill
            priority
            unoptimized
            sizes="100vw"
            className="industry-hero-photo object-cover object-center opacity-55"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-slate-950 via-slate-950/88 to-slate-950/55" />
          <div className="absolute inset-0 bg-gradient-to-b from-slate-950/40 via-transparent to-slate-950/75" />
          <IndustryHeroMotion industry={hub.id} />
        </div>
        <div className="relative mx-auto max-w-7xl">
          <p className="text-xs font-bold uppercase tracking-[0.18em] text-primary-light">{hub.hero.eyebrow}</p>
          <h1 className="mt-4 max-w-3xl font-serif text-3xl font-bold text-white sm:text-5xl lg:text-6xl">
            {hub.label}
          </h1>
          <p className="mt-3 max-w-2xl text-lg text-slate-100 sm:text-xl">{industryIntroductions[hub.id][french ? 1 : 0]}</p>
          <div className="mt-5 flex flex-wrap items-center gap-3">
            <Link
              href={{ pathname: '/contact', query: contactQuery }}
              onClick={() =>
                trackAnalyticsEvent('industry_hub_cta', { industry: hub.id, slot: 'hero_primary' })
              }
              className="inline-flex min-h-12 items-center justify-center rounded-lg bg-brand-gold px-4 py-3 text-sm font-bold text-slate-950 hover:bg-brand-gold-light"
            >
              {isTrades ? (french ? 'Discuter de la couverture des appels' : 'Discuss after-hours call coverage') : hub.hero.primaryCta}
            </Link>
            <a href="#industry-outcomes" className="inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-white underline underline-offset-4">
              {french ? 'Voir les options' : 'Explore outcomes'}<ArrowRight className="h-4 w-4" aria-hidden />
            </a>
          </div>
        </div>
      </section>

      <div className="mx-auto max-w-7xl space-y-4 px-4 py-8 sm:space-y-6 sm:px-6 lg:px-8">
        {isTrades && (
          <ServiceDetails title={french ? 'Comment un appel devient une demande prête pour la répartition' : 'How an after-hours call reaches dispatch'}>
            <p className="max-w-3xl text-sm leading-6 text-slate-700">
              {french
                ? 'Dans la simulation, un robinet fuit. Le guide recueille la zone de service et vérifie si l’eau coule toujours. Si oui, il signale la demande à la répartition. Si l’eau est coupée, la demande passe dans la file des visites courantes. La répartition confirme la disponibilité.'
                : 'In the demo, a caller reports a leak. The guide collects the service area and checks whether water is still flowing. An active leak is flagged for dispatcher review, while a stopped leak enters the routine queue. The dispatcher confirms availability.'}
            </p>
            <button type="button" aria-haspopup="dialog" className="mt-2 inline-flex min-h-11 items-center gap-2 font-semibold text-primary-dark underline underline-offset-4"
              onClick={() => window.dispatchEvent(new Event('ask-roalla:open-demo'))}>
              {french ? 'Simuler un appel avec Demandez à ROALLA' : 'Try the trades call demo with Ask ROALLA'}
              <ArrowRight className="h-4 w-4" aria-hidden />
            </button>
          </ServiceDetails>
        )}
        <section id="industry-outcomes" aria-labelledby="industry-outcomes-title" className="scroll-mt-24">
          <h2 id="industry-outcomes-title" className="mb-4 font-serif text-2xl font-bold text-slate-950 sm:text-3xl">
            {french ? 'Ce que vous pouvez améliorer' : 'What you can improve'}
          </h2>
          <ServiceVisualTiles tiles={outcomes.map(([key, en, fr, exampleEn, exampleFr]) => ({
            title: french ? fr : en,
            summary: french ? exampleFr : exampleEn,
            image: INDUSTRY_SERVICE_TILE_IMAGES[key],
            children: (
              <div>
                <ul className="list-disc space-y-2 pl-5">
                  {hub.services[key].points.map((point) => <li key={point}>{point}</li>)}
                </ul>
                <button type="button" data-industry-path={key} onClick={() => selectPath(key)} className="mt-3 inline-flex min-h-11 items-center gap-2 font-semibold text-primary-dark underline underline-offset-4">
                  {french ? 'Voir comment ça fonctionne' : 'See how it works'}<ArrowRight className="h-4 w-4" aria-hidden />
                </button>
              </div>
            ),
          }))} />
        </section>
      {selectedPath && selectedBlock ? (
        <section aria-label={french ? 'Service sélectionné' : 'Selected service'} className="rounded-xl border border-slate-200 bg-slate-50 px-4 py-6 sm:p-8">
          {showAiDetail && aiIndustry ? (
            <AiEmployeeIndustryDetail
              industry={aiIndustry}
              audienceSelectHint={aiCopy.audienceSelectHint}
              selectedLabel={aiCopy.selectedLabel}
              primaryCta={aiCopy.primaryCta}
              secondaryCta={aiCopy.secondaryCta}
              fitHref={aiFitHref}
              contactHref={aiContactHref}
              detailRef={detailRef}
              className="mx-auto max-w-6xl"
              onAudienceChange={(audienceId) =>
                trackAnalyticsEvent('ai_employee_audience', {
                  industry: hub.id,
                  audience: audienceId,
                })
              }
              onFitClick={() => trackService('aiEmployee')}
              onContactClick={() =>
                trackAnalyticsEvent('industry_hub_cta', {
                  industry: hub.id,
                  slot: 'path_detail_contact',
                })
              }
              footer={
                <Link
                  href={ucPathwayHref(hub, 'ai-employee', 'industry_hub_ai_uc_bridge')}
                  onClick={() =>
                    trackAnalyticsEvent('industry_hub_cta', {
                      industry: hub.id,
                      slot: 'path_detail_uc_bridge',
                    })
                  }
                  className="inline-flex items-center gap-2 text-sm font-bold text-primary-dark underline-offset-4 hover:underline"
                >
                  {french
                    ? 'Voir comment cela s’intègre à la téléphonie et au centre de contact'
                    : 'See how this fits with calling and the contact centre'}
                  <ArrowRight className="h-4 w-4" aria-hidden />
                </Link>
              }
            />
          ) : (
            <div ref={detailRef} className="mx-auto max-w-3xl scroll-mt-28">
              <Reveal>
                <p className="text-xs font-bold uppercase tracking-[0.16em] text-primary-dark">
                  {selectedBlock.eyebrow}
                </p>
                <h2 className="mt-3 font-serif text-3xl font-bold text-slate-950 sm:text-4xl">
                  {selectedBlock.title}
                </h2>
                <p className="mt-4 text-base leading-7 text-slate-600">{selectedBlock.lead}</p>
                <ul className="mt-6 space-y-3">
                  {selectedBlock.points.map((point) => (
                    <li key={point} className="flex gap-3 text-sm leading-6 text-slate-700">
                      <Check className="mt-0.5 h-4 w-4 shrink-0 text-primary" aria-hidden />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
                <div className="mt-8">
                  <Link
                    href={serviceHref(hub, selectedPath)}
                    onClick={() => trackService(selectedPath)}
                    className="inline-flex min-h-12 items-center gap-2 rounded-lg bg-primary px-5 py-3 text-sm font-bold text-white transition hover:bg-primary-dark"
                  >
                    {selectedBlock.ctaLabel}
                    <ArrowRight className="h-4 w-4" aria-hidden />
                  </Link>
                </div>
              </Reveal>
            </div>
          )}
        </section>
      ) : null}

        <ServiceDetails title={french ? 'Autres services et outils' : 'More services and tools'}>
          <div className="space-y-4">
            <div className="rounded-xl bg-slate-50 p-4">
              <h3 className="font-semibold text-slate-950">{hub.startHere.title}</h3>
              <p className="mt-2 text-sm leading-6 text-slate-700">{hub.startHere.lead}</p>
              <Link href={startHref} className="mt-2 inline-flex min-h-11 items-center gap-2 font-semibold text-primary-dark underline underline-offset-4"
                onClick={() => trackAnalyticsEvent('industry_hub_cta', { industry: hub.id, slot: 'start_here' })}>
                {hub.startHere.ctaLabel}<ArrowRight className="h-4 w-4" aria-hidden />
              </Link>
            </div>
            <ul className="grid gap-2 sm:grid-cols-2">
              {SERVICE_KEYS.map((key) => (
                <li key={key}>
                  <button type="button" onClick={() => selectPath(key)} className="inline-flex min-h-11 items-center gap-2 text-left font-semibold text-primary-dark underline underline-offset-4">
                    {hub.services[key].eyebrow}<ArrowRight className="h-4 w-4 shrink-0" aria-hidden />
                  </button>
                </li>
              ))}
            </ul>
          </div>
        </ServiceDetails>
        <ServiceDetails title={french ? 'Contexte du secteur et schéma technologique' : 'Industry context and technology overview'}>
          <p className="max-w-3xl text-sm leading-6 text-slate-700">{hub.hero.lead}</p>
          <h3 className="mt-4 font-semibold text-slate-950">{hub.pressuresTitle}</h3>
          <ul className="mt-2 list-disc space-y-2 pl-5 text-sm text-slate-700">
            {hub.pressures.map((pressure) => <li key={pressure}>{pressure}</li>)}
          </ul>
          {supportsIndustryTechnologyCategoryVisual(hub.id) && <IndustryTechnologyCategoryVisual locale={language} industry={hub.id} />}
        </ServiceDetails>
      </div>

      <section className="border-y border-slate-200 bg-white px-4 py-5 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <Reveal className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between sm:gap-8">
            <div>
              <p className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.16em] text-slate-500">
                <BookOpen className="h-4 w-4" aria-hidden />
                {hub.ui.proofEyebrow}
              </p>
              <h3 className="mt-2 font-serif text-xl font-bold text-slate-950">{hub.proof.label}</h3>
            </div>
            <Link
              href={proofHref(hub)}
              onClick={() =>
                trackAnalyticsEvent('industry_hub_cta', {
                  industry: hub.id,
                  slot: 'proof',
                  kind: hub.proof.proof.kind,
                })
              }
              className="inline-flex shrink-0 items-center gap-2 text-sm font-bold text-primary-dark underline-offset-4 hover:underline"
            >
              {french ? 'Lire la suite' : 'Read more'}
              <ArrowRight className="h-4 w-4" aria-hidden />
            </Link>
          </Reveal>
        </div>
      </section>

      <section className="relative isolate overflow-hidden bg-slate-950 px-4 py-8 text-white sm:px-6 lg:px-8 lg:py-12">
        <div className="absolute inset-0 -z-10" aria-hidden>
          <div className="absolute -right-16 top-8 h-64 w-64 rounded-full bg-primary/20 blur-3xl" />
          <div className="absolute -left-12 bottom-0 h-48 w-48 rounded-full bg-cyan-400/10 blur-3xl" />
        </div>
        <div className="relative mx-auto max-w-3xl text-center">
          <Reveal>
            <h2 className="font-serif text-3xl font-bold text-white sm:text-4xl">{hub.closer.title}</h2>
            <p className="mt-4 text-base leading-7 text-slate-300">{hub.closer.lead}</p>
            <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
              <Link
                href={{ pathname: '/contact', query: contactQuery }}
                onClick={() =>
                  trackAnalyticsEvent('industry_hub_cta', { industry: hub.id, slot: 'closer_primary' })
                }
                className="inline-flex min-h-12 items-center justify-center rounded-lg bg-brand-gold px-4 py-3 text-sm font-bold text-slate-950 hover:bg-brand-gold-light"
              >
                {hub.closer.primaryCta}
              </Link>
              <Link
                href="/industries"
                onClick={() =>
                  trackAnalyticsEvent('industry_hub_cta', { industry: hub.id, slot: 'closer_secondary' })
                }
                className="inline-flex min-h-12 items-center justify-center gap-2 rounded-lg border border-white/25 px-6 py-3 text-sm font-bold text-white transition hover:bg-white/10"
              >
                {hub.closer.secondaryCta}
                <ArrowRight className="h-4 w-4" aria-hidden />
              </Link>
            </div>
            <Link
              href={{ pathname: '/use-cases', query: { industry: hub.id } }}
              onClick={() =>
                trackAnalyticsEvent('industry_hub_cta', { industry: hub.id, slot: 'closer_use_cases' })
              }
              className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-cyan-200 underline-offset-4 hover:text-white hover:underline"
            >
              {french ? 'Voir les scénarios pour ce secteur' : 'See scenarios for this industry'}
              <ArrowRight className="h-4 w-4" aria-hidden />
            </Link>
          </Reveal>
        </div>
      </section>
    </div>
  )
}
