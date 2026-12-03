'use client'

import { useState, type FormEvent } from 'react'
import { useLocale } from 'next-intl'
import { Link } from '@/i18n/navigation'
import EstimateShell from '@/components/estimates/EstimateShell'
import EstimateFormBody from '@/components/estimates/EstimateFormBody'
import { EstimateModeToggle } from '@/components/estimates/EstimateWizard'
import EstimateMarketContextFields from '@/components/estimates/EstimateMarketContextFields'
import EstimateConsiderations from '@/components/estimates/EstimateConsiderations'
import EstimateCommercialNotes from '@/components/estimates/EstimateCommercialNotes'
import EstimateInvestmentPayback, { type EstimatePaybackPlanning } from '@/components/estimates/EstimateInvestmentPayback'
import { useEstimateMarketRegion } from '@/hooks/useEstimateMarketRegion'
import { useEstimateWizardMode } from '@/hooks/useEstimateWizardMode'
import { CONVERSION_INTENT } from '@/lib/customer-conversion'
import { ESTIMATE_PRICING_VERSION } from '@/lib/estimate-commercial'
import {
  calculateConversionReviewEstimate, CONVERSION_REVIEW_PRICES,
  conversionReviewScope, conversionReviewScopeLines,
} from '@/lib/conversion-review-estimate'

const copy = {
  en: {
    title: 'Estimate your Conversion Review',
    intro: 'Find where inquiries stall, decide who follows up, and plan how to measure the result. The review includes the four items below.',
    market: 'Market and region', required: 'Required — included in this review', optional: 'Optional — after the review',
    optionalIntro: 'Not required to request the review. Add only if you want implementation scoped with the estimate.',
    what: 'What you get', why: 'Why it helps', crm: 'Set up the recommended fields, stages, and owners in your CRM.',
    pilot: 'Put the agreed follow-up sequence into practice and track responses.',
    referral: 'Have a referral code?', code: 'Referral code', apply: 'Apply code', checking: 'Checking…', remove: 'Remove discount',
    invalid: 'That code is not valid. Check the spelling or continue without it.', error: 'Could not check the code. Please try again.',
    discount: 'Referral discount (foundation only)', summary: 'Your preliminary estimate', beforeTax: 'Subtotal before tax', total: 'Estimated total',
    taxPrompt: 'Select your province or state to continue.', taxDisclaimer: 'Prices are in CAD. Final tax is confirmed during scoping.',
    disclaimer: 'This is a non-binding estimate. ROALLA confirms scope, timing, and pricing in writing before work begins.',
    cta: 'Request scope confirmation', jump: 'See your running estimate', payback: 'How many new clients would cover this investment?',
    lead: 'Use your typical client value to estimate the break-even point.', input: 'Value of one new client (CAD)',
    result: (n: number) => `At that value, you would need about ${n} new client${n === 1 ? '' : 's'}.`,
    softClose: 'This is a planning aid, not a forecast.', taxInclusive: 'including estimated tax',
  },
  fr: {
    title: 'Estimez votre analyse de conversion',
    intro: 'Repérez où les demandes bloquent, décidez qui assure le suivi et planifiez la mesure des résultats. L’analyse comprend les quatre éléments ci-dessous.',
    market: 'Marché et région', required: 'Requis — inclus dans cette analyse', optional: 'Facultatif — après l’analyse',
    optionalIntro: 'Ces options ne sont pas nécessaires pour demander l’analyse. Ajoutez-les seulement si vous souhaitez chiffrer la mise en œuvre.',
    what: 'Ce que vous obtenez', why: 'Pourquoi c’est utile', crm: 'Configurez les champs, les étapes et les responsables recommandés dans votre CRM.',
    pilot: 'Mettez en pratique la séquence de suivi convenue et mesurez les réponses.',
    referral: 'Avez-vous un code de recommandation?', code: 'Code de recommandation', apply: 'Appliquer', checking: 'Vérification…', remove: 'Retirer le rabais',
    invalid: 'Code non valide. Vérifiez-le ou continuez sans rabais.', error: 'Impossible de vérifier le code. Veuillez réessayer.',
    discount: 'Rabais de recommandation (analyse de base seulement)', summary: 'Votre estimation préliminaire', beforeTax: 'Sous-total avant taxes', total: 'Total estimé',
    taxPrompt: 'Choisissez votre province ou votre État pour continuer.', taxDisclaimer: 'Les prix sont en dollars canadiens. Les taxes seront confirmées lors du cadrage.',
    disclaimer: 'Cette estimation est non contraignante. ROALLA confirme la portée, le calendrier et le prix par écrit avant le début des travaux.',
    cta: 'Demander la confirmation de la portée', jump: 'Voir votre estimation', payback: 'Combien de nouveaux clients couvriraient cet investissement?',
    lead: 'Utilisez la valeur habituelle d’un client pour estimer le seuil de rentabilité.', input: 'Valeur d’un nouveau client ($ CA)',
    result: (n: number) => `À cette valeur, il faudrait environ ${n} ${n === 1 ? 'nouveau client' : 'nouveaux clients'}.`,
    softClose: 'Il s’agit d’un outil de planification, pas d’une prévision.', taxInclusive: 'taxes estimées incluses',
  },
}

export default function ConversionReviewEstimateBuilder() {
  const locale = useLocale() === 'fr' ? 'fr' : 'en'
  const t = copy[locale]
  const scope = conversionReviewScope[locale]
  const money = new Intl.NumberFormat(`${locale}-CA`, { style: 'currency', currency: 'CAD' }).format
  const market = useEstimateMarketRegion(locale, 'conversion-review')
  const { mode, toggleMode } = useEstimateWizardMode('conversion-review')
  const [addons, setAddons] = useState({ crmFoundation: false, campaignPilot: false })
  const [code, setCode] = useState('')
  const [appliedCode, setAppliedCode] = useState('')
  const [status, setStatus] = useState<'idle' | 'loading' | 'invalid' | 'error'>('idle')
  const [planning, setPlanning] = useState<EstimatePaybackPlanning>({ value: 2500, paybackCount: null })
  const estimate = calculateConversionReviewEstimate({ ...addons, referralDiscount: Boolean(appliedCode), regionId: market.regionId })
  const total = money(estimate.firstYearTotal)
  const summary = [...conversionReviewScopeLines(locale, addons), appliedCode && `${t.discount}: ${appliedCode}`, market.contextSummary].filter(Boolean).join(' · ')
  const query = {
    ...market.attributionQuery, intent: CONVERSION_INTENT, offer: 'estimate', from_page: '/conversion-review-estimate',
    goal: `${scope.foundation}: ${total} (${estimate.taxReady ? t.taxInclusive : t.beforeTax}). ${summary}`,
    estimate_total: total, estimate_summary: summary, estimate_tool: 'conversion-review',
    estimate_pricing_version: ESTIMATE_PRICING_VERSION, estimate_region: market.regionId,
    ...(market.marketId && { estimate_market: market.marketId }),
    ...(appliedCode && { estimate_referral_code: appliedCode }),
    ...(planning.value > 0 && { client_value: money(planning.value), clients_to_payback: String(planning.paybackCount ?? '') }),
  }
  const cta = market.regionReady ? (
    <Link href={{ pathname: '/contact', query }} className="inline-flex min-h-11 items-center justify-center rounded-lg bg-primary px-4 py-2 text-sm font-bold text-white hover:bg-primary-dark">{t.cta}</Link>
  ) : <span className="text-sm font-semibold text-slate-700">{t.taxPrompt}</span>

  async function applyReferral(event: FormEvent) {
    event.preventDefault()
    const normalized = code.trim().toUpperCase()
    if (!normalized || status === 'loading') return
    setStatus('loading')
    try {
      const response = await fetch('/api/website-estimate/referral', {
        method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ code: normalized }),
      })
      if (!response.ok) throw new Error()
      if ((await response.json()).valid === true) {
        setAppliedCode(normalized)
        setStatus('idle')
      } else setStatus('invalid')
    } catch { setStatus('error') }
  }
  const optionKeys = ['crmFoundation', 'campaignPilot'] as const
  const heading = 'font-serif text-xl font-bold text-slate-950'
  const priceRow = (label: string, value: number) => (
    <div key={label} className="flex justify-between gap-4"><dt>{label}</dt><dd className="font-semibold tabular-nums">{money(value)}</dd></div>
  )

  return <EstimateShell
    eyebrow={scope.foundation} title={t.title} intro={t.intro} jumpToEstimate={t.jump}
    mobileSummaryLabel={t.total} mobileTotalLabel={total} mobileCta={cta}
    modeToggle={<EstimateModeToggle locale={locale} mode={mode} onToggle={toggleMode} />}
    form={<EstimateFormBody locale={locale} mode={mode} sections={[
      { id: 'market', title: t.market, content: <EstimateMarketContextFields locale={locale}
        marketId={market.marketId} regionId={market.regionId} onMarketChange={market.setMarketId} onRegionChange={market.setRegionId} /> },
      { id: 'foundation', title: scope.foundation, content: <section>
        <h2 className={heading}>{t.required}</h2>
        <p className="mt-2 font-semibold">{scope.foundation} · {money(estimate.core)}</p>
        <ul className="mt-4 grid gap-3">{scope.included.map(item => <li key={item.title} className="rounded-xl border border-slate-200 p-4">
          <h3 className="font-bold">{item.title}</h3>
          <p className="mt-2 text-sm"><strong>{t.what}: </strong>{item.what}</p>
          <p className="mt-1 text-sm"><strong>{t.why}: </strong>{item.why}</p>
        </li>)}</ul>
      </section> },
      { id: 'extras', title: t.optional, content: <fieldset className="rounded-xl border border-dashed border-slate-300 p-4">
        <legend className={heading}>{t.optional}</legend><p className="text-sm">{t.optionalIntro}</p>
        {optionKeys.map(key => <label key={key} className="mt-4 flex cursor-pointer gap-3 rounded-xl border bg-white p-4">
          <input type="checkbox" className="accent-primary" checked={addons[key]} onChange={event => setAddons({ ...addons, [key]: event.target.checked })} />
          <span><strong>{scope[key]} · {money(CONVERSION_REVIEW_PRICES[key])}</strong>
            <span className="mt-1 block text-sm">{key === 'crmFoundation' ? t.crm : t.pilot}</span></span>
        </label>)}
      </fieldset> },
      { id: 'referral', title: t.referral, content: <form id="referral-code-section" className="rounded-xl border border-amber-200 bg-amber-50 p-4" onSubmit={applyReferral}>
        <h2 className={heading}>{t.referral}</h2>
        {appliedCode ? <div className="mt-2"><p role="status">{t.discount}: {appliedCode} (−{money(estimate.referralDiscount)})</p>
          <button type="button" className="mt-2 underline" onClick={() => { setAppliedCode(''); setCode('') }}>{t.remove}</button>
        </div> : <div className="mt-3 flex flex-wrap gap-2">
          <input aria-label={t.code} placeholder={t.code} value={code} disabled={status === 'loading'}
            onChange={event => { setCode(event.target.value); setStatus('idle') }} className="min-w-0 flex-1 rounded-lg border px-3 py-2" />
          <button disabled={!code.trim() || status === 'loading'} className="rounded-lg bg-slate-950 px-4 py-2 text-white disabled:opacity-50">{status === 'loading' ? t.checking : t.apply}</button>
        </div>}
        {(status === 'invalid' || status === 'error') && <p role="alert" className="mt-2 text-sm text-red-700">{t[status]}</p>}
      </form> },
    ]} />}
    summary={<>
      <h2 className={heading}>{t.summary}</h2>
      <dl className="mt-5 space-y-3 text-sm">
        {priceRow(scope.foundation, estimate.core)}
        {optionKeys.map(key => addons[key] && priceRow(scope[key], estimate[key]))}
        {appliedCode && priceRow(t.discount, -estimate.referralDiscount)}
        {priceRow(t.beforeTax, estimate.firstYearBeforeTax)}
        {estimate.taxLines.map(line => priceRow(line.label[locale], line.amount))}
      </dl>
      {estimate.taxNote && <p className="mt-2 text-xs">{estimate.taxNote[locale]}</p>}
      <p className="mt-4 flex justify-between gap-3 border-t pt-4 text-xl font-bold">{t.total}<span>{total}</span></p>
      <EstimateConsiderations locale={locale} items={market.considerations} />
      <EstimateInvestmentPayback locale={locale} title={t.payback} lead={t.lead} inputLabel={t.input} softClose={t.softClose}
        total={estimate.firstYearTotal} formatResult={({ paybackCount }) => t.result(paybackCount)} onPlanningChange={setPlanning} />
      <EstimateCommercialNotes locale={locale} disclaimer={t.disclaimer} taxDisclaimer={t.taxDisclaimer} />
      <div className="mt-6">{cta}</div>
    </>}
  />
}
