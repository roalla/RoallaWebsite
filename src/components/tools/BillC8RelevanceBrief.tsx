'use client'

import { FormEvent, useEffect, useMemo, useState, type ReactNode } from 'react'
import { ArrowLeft, ArrowRight, ShieldAlert } from 'lucide-react'
import { Link } from '@/i18n/navigation'
import { trackAnalyticsEvent } from '@/lib/analytics'
import {
  buildBillC8RelevanceResult,
  type BillC8RelevanceInput,
  type BillC8YesNo,
} from '@/lib/bill-c8-relevance'

type Props = { locale: string }

type Choice = { id: BillC8YesNo; label: string }

const DEFAULTS: BillC8RelevanceInput = {
  vitalSectorCustomer: 'unsure',
  criticalSupplier: 'unsure',
  opsTouchpoint: 'unsure',
  questionnaires: 'unsure',
  pressureNow: 'unsure',
  ownershipClear: 'unsure',
}

function OptionGroup({
  label,
  value,
  options,
  onChange,
}: {
  label: string
  value: BillC8YesNo
  options: Choice[]
  onChange: (id: BillC8YesNo) => void
}) {
  return (
    <fieldset>
      <legend className="text-sm font-semibold text-slate-950">{label}</legend>
      <div className="mt-3 grid gap-2 sm:grid-cols-3">
        {options.map((option) => {
          const selected = value === option.id
          return (
            <button
              key={option.id}
              type="button"
              aria-pressed={selected}
              onClick={() => onChange(option.id)}
              className={
                selected
                  ? 'rounded-xl border border-slate-900 bg-slate-950 px-4 py-3 text-left text-sm font-semibold text-white'
                  : 'rounded-xl border border-slate-300 bg-white px-4 py-3 text-left text-sm font-medium text-slate-800 hover:border-primary/50'
              }
            >
              {option.label}
            </button>
          )
        })}
      </div>
    </fieldset>
  )
}

export default function BillC8RelevanceBrief({ locale }: Props) {
  const fr = locale === 'fr'
  const language = fr ? 'fr' : 'en'
  const [step, setStep] = useState(0)
  const [done, setDone] = useState(false)
  const [input, setInput] = useState<BillC8RelevanceInput>(DEFAULTS)

  useEffect(() => {
    trackAnalyticsEvent('bill_c8_relevance_started', {})
  }, [])

  const yesNo: Choice[] = fr
    ? [
        { id: 'yes', label: 'Oui' },
        { id: 'no', label: 'Non' },
        { id: 'unsure', label: 'Incertain' },
      ]
    : [
        { id: 'yes', label: 'Yes' },
        { id: 'no', label: 'No' },
        { id: 'unsure', label: 'Unsure' },
      ]

  const copy = fr
    ? {
        back: 'Retour',
        next: 'Continuer',
        seeResult: 'Voir mon résultat',
        stepOf: 'Étape',
        of: 'sur',
        disclaimer:
          'Aide informationnelle seulement—pas un avis juridique ni une détermination de désignation sous la LSTPCCI.',
        priorities: 'Priorités pratiques',
        restart: 'Recommencer',
        q1: 'Vendez-vous à la finance, aux télécoms, à l’énergie ou aux transports réglementés fédéralement?',
        q2: 'Êtes-vous un fournisseur critique ou avez-vous un accès privilégié à leurs systèmes?',
        q3: 'Vos opérations ou données pourraient-elles affecter un service de secteur vital?',
        q4: 'Recevez-vous déjà des questionnaires de sécurité clients sur le cyber ou la chaîne d’approvisionnement?',
        q5: 'Un conseil, un assureur ou un client demande-t-il des preuves cyber maintenant?',
        q6: 'Les responsables du programme cyber et de l’escalade d’incident sont-ils clairement nommés?',
      }
    : {
        back: 'Back',
        next: 'Continue',
        seeResult: 'See my result',
        stepOf: 'Step',
        of: 'of',
        disclaimer:
          'Informational guidance only—not legal advice or a CCSPA designation determination.',
        priorities: 'Practical priorities',
        restart: 'Start over',
        q1: 'Do you sell into federally regulated finance, telecom, energy, or transportation?',
        q2: 'Are you a critical supplier, or do you have privileged access to their systems?',
        q3: 'Could your operations or data affect a vital-sector service?',
        q4: 'Are you already receiving customer security questionnaires about cyber or supply chain?',
        q5: 'Is a board, insurer, or customer asking for cyber evidence now?',
        q6: 'Are cyber-program and incident-escalation owners clearly named?',
      }

  const result = useMemo(
    () => buildBillC8RelevanceResult(input, language),
    [input, language],
  )

  const contactHref = useMemo(() => {
    const params = new URLSearchParams({
      intent: 'security',
      from_page: '/tools/bill-c8-relevance',
      goal: result.headline,
      conversion_source: 'bill_c8_relevance',
      campaign: 'bill-c8-relevance',
      selected_problem: 'bill-c8-readiness',
    })
    if (result.offer) params.set('offer', result.offer)
    return `/${language}/contact?${params.toString()}`
  }, [result.headline, result.offer, language])

  const totalSteps = 6

  function onSubmit(event: FormEvent) {
    event.preventDefault()
    if (step < totalSteps - 1) {
      setStep((value) => value + 1)
      return
    }
    setDone(true)
    trackAnalyticsEvent('bill_c8_relevance_complete', {
      band: result.band,
      score: result.score,
    })
  }

  const steps: ReactNode[] = [
    <OptionGroup
      key="vital"
      label={copy.q1}
      value={input.vitalSectorCustomer}
      options={yesNo}
      onChange={(vitalSectorCustomer) => setInput((prev) => ({ ...prev, vitalSectorCustomer }))}
    />,
    <OptionGroup
      key="supplier"
      label={copy.q2}
      value={input.criticalSupplier}
      options={yesNo}
      onChange={(criticalSupplier) => setInput((prev) => ({ ...prev, criticalSupplier }))}
    />,
    <OptionGroup
      key="ops"
      label={copy.q3}
      value={input.opsTouchpoint}
      options={yesNo}
      onChange={(opsTouchpoint) => setInput((prev) => ({ ...prev, opsTouchpoint }))}
    />,
    <OptionGroup
      key="q"
      label={copy.q4}
      value={input.questionnaires}
      options={yesNo}
      onChange={(questionnaires) => setInput((prev) => ({ ...prev, questionnaires }))}
    />,
    <OptionGroup
      key="pressure"
      label={copy.q5}
      value={input.pressureNow}
      options={yesNo}
      onChange={(pressureNow) => setInput((prev) => ({ ...prev, pressureNow }))}
    />,
    <OptionGroup
      key="owners"
      label={copy.q6}
      value={input.ownershipClear}
      options={yesNo}
      onChange={(ownershipClear) => setInput((prev) => ({ ...prev, ownershipClear }))}
    />,
  ]

  if (done) {
    return (
      <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
        <div className="flex items-start gap-3">
          <ShieldAlert className="mt-1 h-6 w-6 shrink-0 text-primary-dark" aria-hidden />
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.16em] text-primary-dark">
              {fr ? 'Résultat' : 'Result'} · {result.band}
            </p>
            <h2 className="mt-2 font-serif text-2xl font-bold text-slate-950">{result.headline}</h2>
            <p className="mt-3 leading-7 text-slate-700">{result.summary}</p>
          </div>
        </div>
        <h3 className="mt-8 text-sm font-bold uppercase tracking-[0.14em] text-slate-600">
          {copy.priorities}
        </h3>
        <ul className="mt-3 space-y-2">
          {result.priorities.map((item) => (
            <li key={item} className="rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-800">
              {item}
            </li>
          ))}
        </ul>
        <div className="mt-8 flex flex-col gap-3 sm:flex-row">
          <Link
            href={result.primaryHref}
            className="inline-flex min-h-12 items-center justify-center rounded-lg bg-primary px-5 text-sm font-bold text-white hover:bg-primary-dark"
          >
            {result.primaryLabel}
            <ArrowRight className="ml-2 h-4 w-4" aria-hidden />
          </Link>
          {result.secondaryHref === '/contact' ? (
            <a
              href={contactHref}
              className="inline-flex min-h-12 items-center justify-center rounded-lg border border-slate-300 px-5 text-sm font-bold text-slate-900 hover:border-primary"
            >
              {result.secondaryLabel}
            </a>
          ) : (
            <Link
              href={result.secondaryHref}
              className="inline-flex min-h-12 items-center justify-center rounded-lg border border-slate-300 px-5 text-sm font-bold text-slate-900 hover:border-primary"
            >
              {result.secondaryLabel}
            </Link>
          )}
        </div>
        <p className="mt-6 text-xs leading-5 text-slate-500">{copy.disclaimer}</p>
        <button
          type="button"
          className="mt-4 text-sm font-semibold text-primary-dark underline-offset-4 hover:underline"
          onClick={() => {
            setDone(false)
            setStep(0)
            setInput(DEFAULTS)
          }}
        >
          {copy.restart}
        </button>
      </div>
    )
  }

  return (
    <form onSubmit={onSubmit} className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
      <p className="text-xs font-bold uppercase tracking-[0.16em] text-primary-dark">
        {copy.stepOf} {step + 1} {copy.of} {totalSteps}
      </p>
      <div className="mt-6">{steps[step]}</div>
      <div className="mt-8 flex items-center justify-between gap-3">
        <button
          type="button"
          disabled={step === 0}
          onClick={() => setStep((value) => Math.max(0, value - 1))}
          className="inline-flex min-h-11 items-center gap-2 rounded-lg border border-slate-300 px-4 text-sm font-semibold text-slate-800 disabled:opacity-40"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden />
          {copy.back}
        </button>
        <button
          type="submit"
          className="inline-flex min-h-11 items-center gap-2 rounded-lg bg-primary px-5 text-sm font-bold text-white hover:bg-primary-dark"
        >
          {step === totalSteps - 1 ? copy.seeResult : copy.next}
          <ArrowRight className="h-4 w-4" aria-hidden />
        </button>
      </div>
      <p className="mt-6 text-xs leading-5 text-slate-500">{copy.disclaimer}</p>
    </form>
  )
}
