'use client'

import React, { Suspense, useMemo } from 'react'
import { useSearchParams } from 'next/navigation'
import { assessmentStartingPoints } from '@/lib/assessment-starting-points'
import { useLocale, useTranslations } from 'next-intl'
import { Link } from '@/i18n/navigation'
import { CheckCircle2 } from 'lucide-react'
import ConsultationRequestForm, {
  resolveInitialAiGoal,
  resolveInitialAutomationGoal,
  resolveInitialEventGoal,
  resolveInitialFocus,
  resolveInitialIntent,
  resolveInitialPlatformType,
  resolveInitialWebsiteGoal,
  resolveInitialWorkshopTopic,
} from '@/components/ConsultationRequestForm'
import { isDigitalIntent } from '@/lib/consultation-request'
import { parseEstimateItemsParam } from '@/lib/estimate-handoff'
import { getPortfolioItem, getPortfolioIndustryCategory, isValidPortfolioReference } from '@/lib/digitalPortfolio'
import { isSolutionPathId } from '@/lib/solution-outcome-pages'
import { CONVERSION_INTENT, CONVERSION_OFFER, conversionEntry, conversionPlacement, conversionReviewCopy } from '@/lib/customer-conversion'
import type { PortfolioIndustryCategoryId, PortfolioItemId } from '@/lib/digitalPortfolio'

const PORTFOLIO_NAME_KEYS = {
  t1: 't1Name',
  t5: 't5Name',
  t6: 't6Name',
  t7: 't7Name',
  t8: 't8Name',
  t9: 't9Name',
  t10: 't10Name',
  t11: 't11Name',
  t12: 't12Name',
  t13: 't13Name',
  t14: 't14Name',
  t15: 't15Name',
  t16: 't16Name',
  t17: 't17Name',
  t18: 't18Name',
  t19: 't19Name',
} as const

const ATTRIBUTION_PARAMS = [
  'campaign',
  'offer',
  'icp',
  'industry',
  'region',
  'conversion_source',
  'entry_page',
  'selected_problem',
  'signal',
  'situation',
  'scope',
  'need',
  'utm_source',
  'utm_medium',
  'utm_campaign',
  'utm_content',
  'utm_term',
] as const

function resolveAttributedSourcePage(searchParams: ReturnType<typeof useSearchParams>) {
  const fromPage = searchParams.get('from_page')
  if (!fromPage?.startsWith('/') || fromPage.length > 512) return null

  const source = new URL(fromPage, 'https://www.roalla.com')
  ATTRIBUTION_PARAMS.forEach((key) => {
    const value = searchParams.get(key)?.trim()
    if (value) source.searchParams.set(key, value.slice(0, 240))
  })
  return `${source.pathname}${source.search}`.slice(0, 2048)
}

function resolvePortfolioReference(
  reference: string | null,
  tConsult: ReturnType<typeof useTranslations<'consultationRequest'>>,
  tPortfolio: ReturnType<typeof useTranslations<'digitalCreations'>>,
): {
  goal: string | null
  referenceId: string | null
  referenceLabel: string | null
  referenceImage: string | null
} {
  if (!reference || !isValidPortfolioReference(reference)) {
    return { goal: null, referenceId: null, referenceLabel: null, referenceImage: null }
  }

  if (reference === 'fleet' || reference === 'fleet-logistics') {
    const project = tPortfolio('industryFleetTitle')
    return {
      goal: tConsult('portfolioReferenceGoal', { project }),
      referenceId: reference,
      referenceLabel: project,
      referenceImage: null,
    }
  }

  const industry = getPortfolioIndustryCategory(reference as PortfolioIndustryCategoryId)
  if (industry) {
    const titleKey = `${industry.i18nPrefix}Title` as 'industryFleetTitle'
    const project = tPortfolio(titleKey)
    return {
      goal: tConsult('portfolioReferenceGoal', { project }),
      referenceId: reference,
      referenceLabel: project,
      referenceImage: null,
    }
  }

  const item = getPortfolioItem(reference as PortfolioItemId)
  if (!item) return { goal: null, referenceId: null, referenceLabel: null, referenceImage: null }

  const nameKey = PORTFOLIO_NAME_KEYS[item.i18nPrefix]
  const project = tPortfolio(nameKey)
  return {
    goal: tConsult('portfolioReferenceGoal', { project }),
    referenceId: reference,
    referenceLabel: project,
    referenceImage: item.imageUrl,
  }
}

const focusedOffers: ReadonlyMap<string, readonly [string, string]> = new Map([
  ["ai-business-team", ["ROALLA AI Business Team", "ROALLA AI Business Team"]],
  ["ai-business-team-estimate", ["ROALLA AI Business Team estimate", "Estimation ROALLA AI Business Team"]],
  ["small-business-security-privacy-checkup", ["Small Business Security & Privacy Checkup","Bilan de sécurité et de confidentialité pour petites entreprises"]],
  ["critical-technology-supplier-review", ["Critical Technology Supplier Review","Revue des fournisseurs technologiques critiques"]],
  ["canadian-digital-sovereignty", ["Canadian Digital Sovereignty Review","Revue de souveraineté numérique canadienne"]],
  ["post-quantum-readiness", ["Post-Quantum Readiness Review","Revue de préparation postquantique"]],
  ["business-technology-risk-assessment", ["Business Technology Risk Review","Revue des risques technologiques"]],
  ["technology-commercialization", ["Technology Commercialization","Commercialisation de technologies"]],
  ["bill-c8-readiness-analysis", ["Bill C-8 / CCSPA readiness analysis","Analyse de préparation Bill C-8 / LSTPCCI"]],
  ["Security and Compliance Readiness Review", ["Security and Compliance Readiness Review","Revue de préparation en sécurité et conformité"]],
  ["Revue de préparation en sécurité et conformité", ["Security and Compliance Readiness Review","Revue de préparation en sécurité et conformité"]],
])

const assessmentOffers: ReadonlyMap<string, readonly [string, string]> = new Map(
  Object.entries(assessmentStartingPoints).map(([id, offer]) => [id, offer.name]),
)

const ESTIMATOR_PATHS: Record<string, '/website-estimate' | '/visibility-improvement-estimate' | '/ai-business-team-estimate'> = {
  '/website-estimate': '/website-estimate',
  '/visibility-improvement-estimate': '/visibility-improvement-estimate',
  '/ai-business-team-estimate': '/ai-business-team-estimate',
}

function getServiceOfferFromPath(path: string | null) {
  if (path === '/ai-business-team-estimate') return 'ai-business-team-estimate'
  return path?.startsWith('/services/') ? path.slice('/services/'.length) : ''
}

function ScheduleContent() {
  const t = useTranslations('consultationRequest')
  const tPortfolio = useTranslations('digitalCreations')
  const locale = useLocale()
  const searchParams = useSearchParams()
  const pageEyebrow = locale === 'fr' ? 'Demande de service' : 'Service inquiry'
  const needParam = searchParams.get('need')
  const referenceParam = searchParams.get('reference')
  const offerParam = searchParams.get('offer')
  const selectedOffer = assessmentOffers.get(offerParam ?? '') ?? focusedOffers.get(offerParam ?? '') ?? focusedOffers.get(getServiceOfferFromPath(searchParams.get('from_page')))
  const conversionReview = offerParam === CONVERSION_OFFER
  const reviewCopy = conversionReviewCopy[locale === 'fr' ? 'fr' : 'en']
  const conversionReviewContext = conversionReview ? {
    entry: conversionEntry(searchParams.get('entry')),
    placement: conversionPlacement(searchParams.get('conversion_source')),
  } : undefined
  const packageOffers = ['founding', 'visibility', 'growth', 'custom'] as const
  type PackageOffer = (typeof packageOffers)[number]
  const isPackageOffer = (value: string | null): value is PackageOffer =>
    value !== null && (packageOffers as readonly string[]).includes(value)
  const fromPackageOffer = isPackageOffer(offerParam)
  const estimateFromPage = searchParams.get('from_page')
  const aiBusinessTeamEstimate = estimateFromPage === '/ai-business-team-estimate'
  const fromWebsiteEstimate =
    offerParam === 'estimate' &&
    (estimateFromPage === '/website-estimate' ||
      estimateFromPage === '/visibility-improvement-estimate' ||
      estimateFromPage === '/conversion-review-estimate' ||
      estimateFromPage === '/email-reach-estimate' ||
      estimateFromPage === '/workshop-estimate' ||
      Boolean(searchParams.get('estimate_total')))
  const estimateTotal = searchParams.get('estimate_total')
  const estimateSummary = searchParams.get('estimate_summary')
  const estimateReferralCode = searchParams.get('estimate_referral_code')?.trim().toUpperCase() || null
  const estimateItems = parseEstimateItemsParam(searchParams.get('estimate_items'))
  const estimateTool = searchParams.get('estimate_tool')
  const visibilityEstimate = estimateTool === 'visibility' || estimateFromPage === '/visibility-improvement-estimate'
  const estimateBackHref = estimateFromPage ? ESTIMATOR_PATHS[estimateFromPage] ?? null : null
  const hasEstimateHandoff = (fromWebsiteEstimate || aiBusinessTeamEstimate) && Boolean(estimateTotal || estimateSummary)
  const clientValue = searchParams.get('client_value')
  const clientsToPayback = searchParams.get('clients_to_payback')
  const tFounding = useTranslations('foundingClient')
  const packagePrefillGoal = (() => {
    if (!fromPackageOffer) return null
    if (offerParam === 'visibility') return tFounding('schedulePrefillGoalVisibility')
    if (offerParam === 'growth') return tFounding('schedulePrefillGoalGrowth')
    if (offerParam === 'custom') return tFounding('schedulePrefillGoalCustom')
    return tFounding('schedulePrefillGoal')
  })()
  const initialIntent =
    conversionReview ? CONVERSION_INTENT : resolveInitialIntent(
      searchParams.get('intent'),
      searchParams.get('service'),
      needParam,
    ) ?? (fromPackageOffer || fromWebsiteEstimate ? (offerParam === 'custom' ? 'platform' : 'website') : null)
  const initialFocus = resolveInitialFocus(searchParams.get('focus'))
  const selectedProblemParam = searchParams.get('selected_problem')?.trim()
  const initialWebsiteGoal =
    resolveInitialWebsiteGoal(needParam) ??
    (selectedProblemParam === 'looks-outdated' ? 'redesign' : null) ??
    (fromPackageOffer && offerParam !== 'custom' ? 'new' : null)
  const initialPlatformType = resolveInitialPlatformType(needParam)
  const initialAutomationGoal = resolveInitialAutomationGoal(needParam)
  const initialAiGoal = resolveInitialAiGoal(needParam)
  const initialEventGoal = resolveInitialEventGoal(needParam)
  const initialWorkshopTopic = resolveInitialWorkshopTopic(needParam, searchParams.get('topic'))
  const fromAssessment = searchParams.get('from') === 'assessment'
  const initialSourcePage = resolveAttributedSourcePage(searchParams)
  const outcomeParam = searchParams.get('outcome')
  const initialOutcome = outcomeParam && isSolutionPathId(outcomeParam) ? outcomeParam : null
  const visibilityReview =
    searchParams.get('review') === 'results' && initialIntent === 'visibility'
  const websiteParam = searchParams.get('website')
  const initialWebsiteUrl =
    websiteParam && websiteParam.length <= 2048 ? websiteParam : null
  const emailParam = searchParams.get('email')?.trim()
  const initialEmail =
    emailParam && emailParam.length <= 254 && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailParam) ? emailParam : null

  const { goal: referenceGoal, referenceId, referenceLabel, referenceImage } = useMemo(
    () => resolvePortfolioReference(referenceParam, t, tPortfolio),
    [referenceParam, t, tPortfolio],
  )

  const signalParam = searchParams.get('signal')?.trim()
  const signalGoal =
    !referenceGoal && !packagePrefillGoal && !searchParams.get('goal') && signalParam
      ? `Selected challenge: ${signalParam.replace(/-/g, ' ')}`
      : null
  const estimateGoal = hasEstimateHandoff
    ? searchParams.get('goal') ?? [estimateTotal, estimateSummary].filter(Boolean).join(' — ')
    : null
  const initialGoal = conversionReview
    ? searchParams.get('goal') ?? reviewCopy.goal
    : hasEstimateHandoff
      ? referenceGoal ?? packagePrefillGoal
      : referenceGoal ?? packagePrefillGoal ?? searchParams.get('goal') ?? signalGoal

  const isDigital = isDigitalIntent(initialIntent)
  const genericInquiry = searchParams.size === 0 ||
    (searchParams.get('quick') === 'outcome' && initialIntent === 'unsure' && !initialGoal)
  const simpleInquiry = genericInquiry || fromAssessment || Boolean(selectedOffer)
  const whatYouGetItems = conversionReview ? reviewCopy.benefits : visibilityReview
    ? [
        t('visibilityReviewBenefit1'),
        t('visibilityReviewBenefit2'),
        t('visibilityReviewBenefit3'),
        t('visibilityReviewBenefit4'),
        t('visibilityReviewBenefit5'),
      ]
    : isDigital
    ? [t('whatYouGetDigital1'), t('whatYouGetDigital2'), t('whatYouGetDigital3'), t('whatYouGetDigital4')]
    : [t('whatYouGet1'), t('whatYouGet2'), t('whatYouGet3'), t('whatYouGet4')]

  const title = conversionReview ? reviewCopy.title : visibilityReview ? t('visibilityReviewPageTitle') : (genericInquiry || fromAssessment)
    ? (locale === 'fr' ? 'Que souhaitez-vous améliorer ou décider?' : 'What would you like to improve or decide?')
    : t('title')
  const subtitle = conversionReview ? reviewCopy.formHint : visibilityReview
    ? t('visibilityReviewPageSubtitle')
    : isDigital
      ? t('subtitleDigital')
      : t('subtitle')
  const expectation = conversionReview ? reviewCopy.next : visibilityReview
    ? t('visibilityReviewPageExpectation')
    : t('whatToExpect')

  return (
    <div className="relative isolate overflow-hidden bg-gradient-to-b from-slate-50 via-cyan-50/40 to-white">
      <div
        className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_top,_rgba(0,180,197,0.16),_transparent_55%),radial-gradient(ellipse_at_bottom_right,_rgba(242,193,78,0.12),_transparent_45%)]"
        aria-hidden
      />
      <div className="h-1.5 bg-gradient-to-r from-brand-gold via-primary to-primary-dark" aria-hidden />
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 pt-24 lg:pt-28 pb-16">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-10 lg:mb-12">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-primary-dark">
              <span className="text-brand-gold-dark">ROALLA</span>
              <span className="mx-2 text-slate-300" aria-hidden>
                ·
              </span>
              {pageEyebrow}
            </p>
            <h1 className="mt-3 text-4xl md:text-5xl font-serif font-extrabold text-slate-900">
              {title}
            </h1>
            <p className="mt-4 text-lg text-slate-600">{subtitle}</p>
            <p className="mt-3 text-sm text-slate-500">{expectation}</p>
            {genericInquiry && (
              <Link href="/partners/commercialization" className="mt-4 inline-flex font-semibold text-primary-dark underline underline-offset-4">
                {locale === 'fr' ? 'Vous voulez commercialiser votre technologie?' : 'Looking to bring your technology to market?'}
              </Link>
            )}
          </div>

          {selectedOffer && (
            <section aria-labelledby="requested-offer" className="mb-8 rounded-2xl border border-primary/25 bg-cyan-50 p-5">
              <h2 id="requested-offer" className="font-serif text-xl font-bold text-slate-950">
                {locale === 'fr' ? 'Votre demande' : 'You’re requesting'}{' · '}{selectedOffer[locale === 'fr' ? 1 : 0]}
              </h2>
              <p className="mt-2 leading-7 text-slate-700">
                {locale === 'fr'
                  ? 'Nous confirmerons si ce service vous convient, ainsi que la portée et le prix, avant tout engagement.'
                  : 'We’ll confirm fit, scope and price before you decide to proceed.'}
              </p>
            </section>
          )}

          {hasEstimateHandoff ? (
            <section aria-labelledby="estimate-echo-title" className="mb-8 overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
              <div className="flex flex-wrap items-end justify-between gap-3 border-b border-slate-200 bg-slate-950 px-5 py-4 text-white sm:px-6">
                <div className="min-w-0">
                  <p id="estimate-echo-title" className="text-xs font-bold uppercase tracking-[.14em] text-primary-light">
                    {aiBusinessTeamEstimate
                      ? (locale === 'fr' ? 'Votre estimation préliminaire pour l’équipe IA' : 'Your preliminary AI Business Team estimate')
                      : visibilityEstimate
                        ? t('estimateEchoTitleVisibility')
                        : t('estimateEchoTitle')}
                  </p>
                  <p className="mt-1 text-sm text-slate-200">
                    {aiBusinessTeamEstimate ? (locale === 'fr' ? 'Investissement total estimé' : 'Total estimated investment') : t('estimateEchoTotalLabel')}
                  </p>
                </div>
                {estimateTotal ? (
                  <p className="font-serif text-3xl font-bold tabular-nums text-white">{estimateTotal}</p>
                ) : null}
              </div>
              <div className="px-5 py-4 sm:px-6">
                {estimateItems?.length ? (
                  <dl className="divide-y divide-slate-100 text-sm">
                    {estimateItems.map((item) => (
                      <div key={`${item.label}-${item.amount}`} className="flex justify-between gap-4 py-2">
                        <dt className="min-w-0 text-slate-700">{item.label}</dt>
                        <dd className="shrink-0 font-semibold tabular-nums text-slate-950">{item.amount}</dd>
                      </div>
                    ))}
                  </dl>
                ) : estimateSummary ? (
                  <>
                    <p className="text-xs font-bold uppercase tracking-wide text-slate-600">{t('estimateEchoSelectionsLabel')}</p>
                    <p className="mt-2 text-sm leading-6 text-slate-800">{estimateSummary}</p>
                  </>
                ) : null}
                {clientValue && clientsToPayback ? (
                  <p className="mt-3 rounded-lg bg-cyan-50 px-3 py-2 text-sm text-slate-800">
                    {t('estimateEchoPayback', { value: clientValue, count: clientsToPayback })}
                  </p>
                ) : null}
                {estimateReferralCode ? (
                  <p className="mt-3 flex flex-wrap items-center gap-2 text-sm text-slate-800">
                    <span className="font-semibold">{t('estimateEchoReferralLabel')}</span>
                    <span className="inline-flex rounded-full bg-emerald-100 px-2.5 py-0.5 text-[11px] font-bold uppercase tracking-wide text-emerald-900">
                      {estimateReferralCode}
                    </span>
                  </p>
                ) : null}
                <div className="mt-4 flex flex-col gap-2 border-t border-slate-100 pt-3 text-sm sm:flex-row sm:items-center sm:justify-between">
                  <p className="leading-6 text-slate-700">{t('estimateEchoNote')}</p>
                  {estimateBackHref ? (
                    <Link href={estimateBackHref} className="shrink-0 font-semibold text-primary-dark underline underline-offset-4 hover:text-primary">
                      {t('estimateEchoAdjust')}
                    </Link>
                  ) : null}
                </div>
              </div>
            </section>
          ) : null}

          {fromAssessment && (
            <div className="mb-6 rounded-xl border border-slate-200 bg-white p-4 text-sm text-slate-700">
              <p>{locale === 'fr' ? 'Vos réponses sont reprises ci-dessous. Vous pouvez les modifier avant l’envoi.' : 'Your answers are included below. You can edit them before sending.'}</p>
              <Link href={{ pathname: '/assessment', query: { edit: 'inquiry' } }} className="mt-2 inline-flex font-semibold text-primary-dark underline underline-offset-4">
                {locale === 'fr' ? 'Revenir à ma recommandation' : 'Return to my recommendation'}
              </Link>
            </div>
          )}

          <div className="mb-8 rounded-2xl border border-primary/25 border-l-4 border-l-brand-gold bg-gradient-to-br from-primary/[0.08] to-cyan-50/80 p-5 lg:hidden">
            <p className="text-sm font-semibold text-slate-900 mb-3">
              {visibilityReview ? t('visibilityReviewBenefitsTitle') : t('whatYouGetTitle')}
            </p>
            <ul className="space-y-2">
              {whatYouGetItems.map((item) => (
                <li key={item} className="flex items-start gap-2 text-sm text-slate-700">
                  <CheckCircle2 className="w-4 h-4 text-brand-gold-dark shrink-0 mt-0.5" aria-hidden />
                  {item}
                </li>
              ))}
            </ul>
          </div>

          <div className="grid lg:grid-cols-[1fr_280px] gap-8 lg:gap-10 items-start">
            <ConsultationRequestForm
              initialIntent={initialIntent}
              initialFocus={initialFocus}
              initialGoal={initialGoal}
              estimateGoal={estimateGoal}
              askRoallaHandoffId={searchParams.get('conversion_source') === 'ask_roalla' ? searchParams.get('handoff') : null}
              initialReference={referenceId}
              initialReferenceLabel={referenceLabel}
              initialReferenceImage={referenceImage}
              initialWebsiteGoal={initialWebsiteGoal}
              initialPlatformType={initialPlatformType}
              initialAutomationGoal={initialAutomationGoal}
              initialAiGoal={initialAiGoal}
              initialEventGoal={initialEventGoal}
              initialWorkshopTopic={initialWorkshopTopic}
              initialSourcePage={initialSourcePage}
              initialOutcome={initialOutcome}
              initialWebsiteUrl={initialWebsiteUrl}
              initialEmail={initialEmail}
              fromAssessment={fromAssessment}
              fromFoundingOffer={fromPackageOffer}
              visibilityReview={visibilityReview}
              conversionReview={conversionReviewContext}
              initialQuickMode={simpleInquiry || searchParams.get('quick') === 'outcome'}
              preserveQuickIntent={Boolean(selectedOffer) || fromAssessment}
              requireQuickCompany={simpleInquiry}
            />
            <aside className="sticky top-28 hidden rounded-2xl border border-primary/25 border-l-4 border-l-brand-gold bg-gradient-to-br from-primary/[0.08] via-cyan-50/90 to-white p-6 lg:block">
              <p className="text-sm font-semibold text-slate-900 mb-4">
                {visibilityReview ? t('visibilityReviewBenefitsTitle') : t('whatYouGetTitle')}
              </p>
              <ul className="space-y-3">
                {whatYouGetItems.map((item) => (
                  <li key={item} className="flex items-start gap-2.5 text-sm leading-snug text-slate-700">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-brand-gold-dark" aria-hidden />
                    {item}
                  </li>
                ))}
              </ul>
            </aside>
          </div>

          {!visibilityReview ? (
            <p className="mt-8 text-center">
              <Link href="/assessment" className="text-primary hover:underline text-sm font-medium">
                {t('assessmentLink')}
              </Link>
            </p>
          ) : null}
        </div>
      </div>
    </div>
  )
}

export default function SchedulePage() {
  return (
    <Suspense fallback={<div className="min-h-[60vh] bg-gradient-to-b from-slate-50 via-cyan-50/40 to-white" />}>
      <ScheduleContent />
    </Suspense>
  )
}
