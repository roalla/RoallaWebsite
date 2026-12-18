'use client'

import { useState } from 'react'
import { useLocale } from 'next-intl'
import { Link } from '@/i18n/navigation'
import EstimateShell from '@/components/estimates/EstimateShell'
import EstimateFormBody from '@/components/estimates/EstimateFormBody'
import { EstimateModeToggle } from '@/components/estimates/EstimateWizard'
import EstimateMarketContextFields from '@/components/estimates/EstimateMarketContextFields'
import EstimateConsiderations from '@/components/estimates/EstimateConsiderations'
import EstimateCommercialNotes from '@/components/estimates/EstimateCommercialNotes'
import { useEstimateMarketRegion } from '@/hooks/useEstimateMarketRegion'
import { useEstimateWizardMode } from '@/hooks/useEstimateWizardMode'
import { aiBusinessTeamContent } from '@/lib/ai-business-team-content'
import { AiBusinessTeamInclusions, AiBusinessTeamPlainWords, AiBusinessTeamTimeline } from '@/components/AiBusinessTeamInclusions'
import AiBusinessTeamExamples from '@/components/AiBusinessTeamExamples'
import { calculateAiBusinessTeamEstimate, formatAiBusinessTeamPrice, type AiBusinessTeamAssistance } from '@/lib/ai-business-team-estimate'
import { ESTIMATE_PRICING_VERSION } from '@/lib/estimate-commercial'
import { encodeEstimateItems } from '@/lib/estimate-handoff'

const copy = {
  en: {
    eyebrow: 'AI Business Team estimator',
    title: 'Build your AI Business Team estimate.',
    intro: 'Start with four configured AI assistants and five practical workflows. Choose how much optional help you would like after setup, and see the estimated cost for your business.',
    required: 'Included in your setup',
    assistance: 'Choose optional assistance',
    assistanceIntro: 'Select the support that suits you. You can change your selection or request help later.',
    none: 'Setup only',
    noneBody: 'Includes 30-day support after setup.',
    units: { hourly: 'Estimated hours', quarterly: 'Quarters to budget for', monthly: 'Months to budget for' },
    quantityIntro: 'Budget for up to 12 months or four quarters of assistance. Monthly assistance is month-to-month.',
    invalidHours: 'Enter a positive number of hours.',
    quantity: { hourly: 'hour(s)', quarterly: 'quarter(s)', monthly: 'month(s)' },
    summary: 'Your preliminary estimate',
    subtotal: 'Subtotal before tax',
    total: 'Total estimated investment',
    taxPrompt: 'Select your province or state to estimate tax.',
    taxDisclaimer: 'All prices are in CAD. Tax is estimated using the location you select and confirmed during scoping.',
    disclaimer: 'This is a preliminary estimate. Your assistance selections are for budgeting and the final scope and pricing will be confirmed in writing.',
    cta: 'Request scope confirmation',
    mobileCta: 'Request estimate',
    jump: 'See your running estimate',
    mobileSummary: 'Your estimate',
    next: 'Review the AI Business Team service',
  },
  fr: {
    eyebrow: 'Estimateur ROALLA AI Business Team',
    title: 'Préparez votre estimation pour votre équipe IA.',
    intro: 'Commencez avec quatre assistants IA configurés et cinq processus pratiques. Choisissez l’accompagnement facultatif souhaité après la configuration et voyez le coût estimé pour votre entreprise.',
    required: 'Inclus dans votre configuration',
    assistance: 'Choisissez votre accompagnement facultatif',
    assistanceIntro: 'Sélectionnez le soutien qui vous convient. Vous pouvez modifier votre choix ou demander de l’aide plus tard.',
    none: 'Configuration seulement',
    noneBody: 'Comprend 30 jours de soutien après la configuration.',
    units: { hourly: 'Nombre d’heures estimé', quarterly: 'Trimestres à prévoir', monthly: 'Mois à prévoir' },
    quantityIntro: 'Prévoyez jusqu’à 12 mois ou quatre trimestres d’accompagnement. L’accompagnement mensuel est de mois en mois.',
    invalidHours: 'Saisissez un nombre positif d’heures.',
    quantity: { hourly: 'heure(s)', quarterly: 'trimestre(s)', monthly: 'mois' },
    summary: 'Votre estimation préliminaire',
    subtotal: 'Sous-total avant taxes',
    total: 'Investissement total estimé',
    taxPrompt: 'Sélectionnez votre province ou État pour estimer les taxes.',
    taxDisclaimer: 'Tous les prix sont en $ CA. Les taxes sont estimées selon le lieu choisi et confirmées au cadrage.',
    disclaimer: 'Cette estimation est préliminaire. Vos choix d’accompagnement servent à la planification. La portée et le prix seront confirmés par écrit.',
    cta: 'Demander la confirmation de la portée',
    mobileCta: 'Demander l’estimation',
    jump: 'Voir votre estimation en cours',
    mobileSummary: 'Votre estimation',
    next: 'Découvrir le service ROALLA AI Business Team',
  },
}

export default function AiBusinessTeamEstimateBuilder() {
  const locale = useLocale() === 'fr' ? 'fr' : 'en'
  const t = copy[locale]
  const service = aiBusinessTeamContent[locale]
  const { mode, toggleMode } = useEstimateWizardMode('ai-business-team')
  const { marketId, setMarketId, regionId, setRegionId, regionReady, considerations, contextSummary, attributionQuery } =
    useEstimateMarketRegion(locale, 'ai-business-team')
  const [assistance, setAssistance] = useState<AiBusinessTeamAssistance>('none')
  const [quantity, setQuantity] = useState('1')
  const [weeklyHours, setWeeklyHours] = useState('')
  const [hourlyValue, setHourlyValue] = useState('')
  const [savedShare, setSavedShare] = useState('20')
  const quantityValue = Number(quantity)
  const validQuantity = assistance === 'none' || (Number.isFinite(quantityValue) && quantityValue > 0)
  const estimate = calculateAiBusinessTeamEstimate({ assistance, quantity: validQuantity ? quantityValue : 0, regionId })
  const money = (amount: number) => formatAiBusinessTeamPrice(amount, locale, 2)
  const options = [
    { id: 'none' as const, name: t.none, price: money(0), description: t.noneBody },
    { id: 'hourly' as const, ...service.assistance[0] },
    { id: 'quarterly' as const, ...service.assistance[1] },
    { id: 'monthly' as const, ...service.assistance[2] },
  ]
  const selected = options.find(option => option.id === assistance)!
  const assistanceSummary = assistance === 'none'
    ? selected.name
    : `${selected.name} (${validQuantity ? quantityValue : 0} ${t.quantity[assistance]} × ${selected.price})`
  const totalLabel = money(estimate.total)
  const hoursValue = Number(weeklyHours)
  const rateValue = Number(hourlyValue)
  const shareValue = Number(savedShare)
  const weeklySavedValue = hoursValue * (shareValue / 100) * rateValue
  const valueReady = hoursValue > 0 && rateValue > 0 && shareValue > 0 && Number.isFinite(weeklySavedValue)
  const monthlyHoursSaved = valueReady ? Math.round(hoursValue * (shareValue / 100) * 52 / 12) : 0
  const paybackWeeks = valueReady ? Math.max(1, Math.ceil(estimate.setup / weeklySavedValue)) : 0
  const fill = (template: string, values: Record<string, string | number>) =>
    template.replace(/\{(\w+)\}/g, (_, key: string) => String(values[key] ?? ''))
  const valueHoursText = fill(service.valueCalcResultHours, { share: shareValue, hours: monthlyHoursSaved })
  const valuePaybackText = fill(service.valueCalcResultPayback, { rate: formatAiBusinessTeamPrice(rateValue, locale), weeks: paybackWeeks })
  const valueSummary = valueReady ? `${service.valueCalcItemLabel}: ${valueHoursText} ${valuePaybackText}` : ''
  const summary = [
    `${service.setupTitle} (${money(estimate.setup)}): ${service.setupIncludes.join(', ')}`,
    `${assistanceSummary}: ${money(estimate.assistanceCost)}. ${selected.description}`,
    `${t.subtotal}: ${money(estimate.subtotal)}`,
    ...estimate.taxLines.map(line => `${line.label[locale]}: ${money(line.amount)}`),
    estimate.taxNote?.[locale],
    service.terms,
    contextSummary,
    valueSummary,
  ].filter(Boolean).join('; ')
  const query = {
    ...attributionQuery,
    intent: 'ai-support',
    offer: 'estimate',
    from_page: '/ai-business-team-estimate',
    goal: `${service.title} — ${totalLabel}. ${summary}`,
    estimate_total: totalLabel,
    estimate_summary: summary,
    estimate_items: encodeEstimateItems([
      { label: service.setupTitle, amount: money(estimate.setup) },
      assistance !== 'none' && { label: assistanceSummary, amount: money(estimate.assistanceCost) },
      { label: t.subtotal, amount: money(estimate.subtotal) },
      ...estimate.taxLines.map(line => ({ label: line.label[locale], amount: money(line.amount) })),
      valueReady && { label: service.valueCalcItemLabel, amount: fill(service.valueCalcItemAmount, { hours: monthlyHoursSaved, weeks: paybackWeeks }) },
    ]),
    estimate_tool: 'ai-business-team',
    estimate_pricing_version: ESTIMATE_PRICING_VERSION,
    estimate_region: regionId,
    ...(marketId ? { estimate_market: marketId } : {}),
  }
  const ready = regionReady && validQuantity
  const cta = (mobile: boolean) => (
    ready ? (
      <Link href={{ pathname: '/contact', query }} className={`inline-flex min-h-11 items-center justify-center rounded-lg bg-primary px-4 py-3 text-center text-sm font-bold text-white hover:bg-primary-dark ${mobile ? 'shrink-0' : 'mt-6 w-full'}`}>
        {mobile ? t.mobileCta : t.cta}
      </Link>
    ) : (
      <p className="mt-3 text-sm font-semibold text-amber-900">{validQuantity ? t.taxPrompt : t.invalidHours}</p>
    )
  )
  const setupSection = (
    <section className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h2 className="font-serif text-xl font-bold text-slate-950">{t.required}</h2>
        <span className="font-bold text-primary-dark">{service.setupPrice}</span>
      </div>
      <div className="mt-3">
        <AiBusinessTeamInclusions locale={locale} />
      </div>
      <div className="mt-5">
        <AiBusinessTeamPlainWords locale={locale} compact />
      </div>
      <div className="mt-5 space-y-5">
        <AiBusinessTeamExamples locale={locale} />
        <AiBusinessTeamTimeline locale={locale} />
      </div>
    </section>
  )
  const supportSection = (
    <fieldset className="space-y-4">
      <legend className="font-serif text-xl font-bold text-slate-950">{t.assistance}</legend>
      <p className="text-sm leading-6 text-slate-600">{t.assistanceIntro}</p>
      <div className="grid gap-3">
        {options.map(option => (
          <label key={option.id} className={`flex cursor-pointer gap-3 rounded-xl border p-4 transition ${assistance === option.id ? 'border-primary bg-primary/10 ring-1 ring-primary/40' : 'border-slate-200 bg-white hover:border-primary/40'}`}>
            <input type="radio" name="assistance" value={option.id} checked={assistance === option.id} onChange={() => { setAssistance(option.id); setQuantity('1') }} className="mt-1 h-4 w-4 shrink-0 accent-primary" />
            <span className="flex-1">
              <span className="flex flex-wrap items-baseline justify-between gap-2 font-bold text-slate-950">
                <span>{option.name}</span><span className="text-primary-dark">{option.price}</span>
              </span>
              <span className="mt-2 block text-sm leading-6 text-slate-700">{option.description}</span>
            </span>
          </label>
        ))}
      </div>
      {assistance !== 'none' && (
        <div className="rounded-xl border border-slate-200 bg-slate-50 p-4">
          <label className="block text-sm font-semibold text-slate-950">
            {t.units[assistance]}
            {assistance === 'hourly' ? (
              <input type="number" min="0" step="any" value={quantity} onChange={event => setQuantity(event.target.value)} aria-invalid={!validQuantity} className="mt-2 block min-h-12 w-full rounded-lg border border-slate-300 bg-white px-3" />
            ) : (
              <select value={quantity} onChange={event => setQuantity(event.target.value)} className="mt-2 block min-h-12 w-full rounded-lg border border-slate-300 bg-white px-3">
                {Array.from({ length: assistance === 'monthly' ? 12 : 4 }, (_, index) => (
                  <option key={index + 1} value={index + 1}>{index + 1}</option>
                ))}
              </select>
            )}
          </label>
          <p className="mt-2 text-xs leading-5 text-slate-600">{assistance === 'hourly' ? selected.description : t.quantityIntro}</p>
        </div>
      )}
    </fieldset>
  )
  const valueField = (label: string, value: string, onChange: (next: string) => void, max?: number) => (
    <label className="block text-sm font-semibold text-slate-950">
      {label}
      <input type="number" inputMode="decimal" min="0" max={max} step="any" value={value} onChange={event => onChange(event.target.value)} className="mt-2 block min-h-12 w-full rounded-lg border border-slate-300 bg-white px-3 font-normal" />
    </label>
  )
  const valueSection = (
    <section aria-labelledby="ai-team-value-heading" className="rounded-2xl border border-slate-200 bg-slate-50 p-5">
      <h3 id="ai-team-value-heading" className="font-serif text-lg font-bold text-slate-950">{service.valueCalcTitle}</h3>
      <p className="mt-1 text-sm leading-6 text-slate-600">{service.valueCalcIntro}</p>
      <div className="mt-4 grid gap-4 sm:grid-cols-3">
        {valueField(service.valueCalcHours, weeklyHours, setWeeklyHours)}
        {valueField(service.valueCalcRate, hourlyValue, setHourlyValue)}
        {valueField(service.valueCalcShare, savedShare, setSavedShare, 100)}
      </div>
      <div className="mt-4 rounded-lg border border-slate-200 bg-white px-4 py-3 text-sm leading-6 text-slate-800" aria-live="polite" data-testid="ai-team-value-result">
        {valueReady ? <><p>{valueHoursText}</p><p className="font-semibold text-primary-dark">{valuePaybackText}</p></> : <p>{service.valueCalcInvalid}</p>}
      </div>
    </section>
  )
  const afterSubmit = (
    <div className="mt-4 rounded-xl border border-slate-200 bg-slate-50 p-4">
      <p className="text-sm font-bold text-slate-950">{service.afterSubmitTitle}</p>
      <ol className="mt-2 list-decimal space-y-1 pl-5 text-sm leading-6 text-slate-700">
        {service.afterSubmit.map(item => <li key={item}>{item}</li>)}
      </ol>
    </div>
  )

  return (
    <EstimateShell
      eyebrow={t.eyebrow}
      title={t.title}
      intro={t.intro}
      jumpToEstimate={t.jump}
      mobileSummaryLabel={t.mobileSummary}
      mobileTotalLabel={totalLabel}
      mobileCta={cta(true)}
      modeToggle={<EstimateModeToggle locale={locale} mode={mode} onToggle={toggleMode} />}
      form={
        <EstimateFormBody locale={locale} mode={mode} sections={[
          { id: 'setup', title: t.required, content: setupSection },
          { id: 'assistance', title: t.assistance, content: supportSection, canContinue: validQuantity },
          { id: 'market', title: locale === 'fr' ? 'Votre entreprise' : 'Your business', content: (
            <div className="space-y-6">
              <EstimateMarketContextFields locale={locale} marketId={marketId} regionId={regionId} onMarketChange={setMarketId} onRegionChange={setRegionId} />
              {valueSection}
            </div>
          ), canContinue: regionReady },
        ]} />
      }
      summary={
        <div aria-live="polite">
          <h2 className="font-serif text-2xl font-bold text-slate-950">{t.summary}</h2>
          <dl className="mt-5 space-y-3 text-sm">
            <div className="flex justify-between gap-4"><dt>{service.setupTitle}</dt><dd className="shrink-0 font-semibold tabular-nums">{money(estimate.setup)}</dd></div>
            <div className="flex justify-between gap-4"><dt>{assistanceSummary}</dt><dd className="shrink-0 font-semibold tabular-nums">{money(estimate.assistanceCost)}</dd></div>
            <div className="flex justify-between gap-4 border-t border-slate-300 pt-4"><dt>{t.subtotal}</dt><dd className="shrink-0 font-semibold tabular-nums">{money(estimate.subtotal)}</dd></div>
            {estimate.taxLines.map(line => (
              <div key={line.id} className="flex justify-between gap-4"><dt>{line.label[locale]}</dt><dd className="shrink-0 font-semibold tabular-nums">{money(line.amount)}</dd></div>
            ))}
          </dl>
          {estimate.taxNote && <p className="mt-3 text-xs leading-5 text-slate-600">{estimate.taxNote[locale]}</p>}
          <div className="mt-5 flex items-end justify-between gap-3 border-t border-slate-300 pt-4">
            <p className="font-bold text-slate-950">{t.total}</p>
            <p className="text-right font-serif text-2xl font-bold tabular-nums text-primary-dark" data-testid="ai-business-team-estimate-total">{totalLabel}</p>
          </div>
          <p className="mt-3 text-sm leading-6 text-slate-700">{service.terms}</p>
          {cta(false)}
          {afterSubmit}
          <EstimateCommercialNotes locale={locale} disclaimer={t.disclaimer} taxDisclaimer={t.taxDisclaimer} />
          <EstimateConsiderations locale={locale} items={considerations} />
          <Link href="/services/ai-business-team" className="mt-5 block text-sm font-bold text-primary-dark hover:underline">{t.next} →</Link>
        </div>
      }
    />
  )
}
