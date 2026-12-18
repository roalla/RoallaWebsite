'use client'

import { useEffect, useRef, useState, type FormEvent, type ReactNode } from 'react'
import { ArrowRight, CheckCircle2, Download, LoaderCircle, RefreshCw } from 'lucide-react'
import { Link, type AppHref } from '@/i18n/navigation'
import { trackAnalyticsEvent } from '@/lib/analytics'
import { readContactProfile, saveContactProfile } from '@/lib/contact-profile'

export type ResultsTone = 'strong' | 'improve' | 'attention'
export type ResultsTabId = 'overview' | 'speed' | 'ai' | 'reach' | 'domain'

export type ScoreboardTile = {
  id: string
  tab: ResultsTabId
  title: string
  detail: string
  tone: ResultsTone
  score?: number | null
}

type UnlockPayload = {
  name: string
  email: string
  phone: string
  website: string
  locale: string
  sourcePage: string
  lead: string
  recommendationTitle: string
  recommendationBody: string
  findingText: string
  actions: Array<{ priority: string; title: string; why: string }>
  tiles: Array<{ title: string; detail: string; tone: string }>
}

type ShellCopy = {
  checkedJustNow: string
  findingLabel: string
  nextMoveLabel: string
  unlockCta: string
  talkCta: string
  recheck: string
  tabs: Record<ResultsTabId, string>
  unlockTitle: string
  unlockBody: string
  unlockName: string
  unlockEmail: string
  unlockPhone: string
  unlockSubmit: string
  unlockWorking: string
  unlockSuccess: string
  unlockError: string
  savePdf: string
  reviewTitle: string
  reviewBody: string
  reviewCta: string
  estimateTitle: string
  estimateBody: string
  estimateCta: string
  estimateSecondary: string
  howItWorks: string
  howItWorksBody: string
}

const toneAccent: Record<ResultsTone, string> = {
  strong: 'border-l-emerald-700',
  improve: 'border-l-amber-600',
  attention: 'border-l-rose-700',
}

const toneScore: Record<ResultsTone, string> = {
  strong: 'text-emerald-800',
  improve: 'text-amber-800',
  attention: 'text-rose-800',
}

const toneBadge: Record<ResultsTone, string> = {
  strong: 'bg-emerald-100 text-emerald-950',
  improve: 'bg-amber-100 text-amber-950',
  attention: 'bg-rose-100 text-rose-950',
}

const toneLabel: Record<ResultsTone, { en: string; fr: string }> = {
  strong: { en: 'In good shape', fr: 'En bon état' },
  improve: { en: 'Can improve', fr: 'Peut s’améliorer' },
  attention: { en: 'Needs attention', fr: 'Demande l’attention' },
}

const TAB_ORDER: ResultsTabId[] = ['overview', 'speed', 'ai', 'reach', 'domain']

function AnimatedScore({ value, active }: { value: number; active: boolean }) {
  const [display, setDisplay] = useState(0)
  useEffect(() => {
    if (!active) return
    let frame = 0
    const frames = 18
    const tick = () => {
      frame += 1
      setDisplay(Math.round((value * frame) / frames))
      if (frame < frames) requestAnimationFrame(tick)
    }
    const id = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(id)
  }, [value, active])
  return <span>{display}</span>
}

export default function DigitalPresenceResultsShell({
  locale,
  website,
  sourcePage,
  copy,
  tiles,
  lead,
  recommendationTitle,
  recommendationBody,
  findingText,
  actions,
  reviewHref,
  estimatePreferred,
  estimateHref,
  methodologyBody,
  panels,
  onRecheck,
  recheckBusy,
  onPrint,
  reportUnlocked,
  onReportUnlocked,
}: {
  locale: string
  website: string
  sourcePage: string
  copy: ShellCopy
  tiles: ScoreboardTile[]
  lead: string
  recommendationTitle: string
  recommendationBody: string
  findingText: string
  actions: UnlockPayload['actions']
  reviewHref: AppHref
  estimatePreferred: boolean
  estimateHref: AppHref
  methodologyBody: string
  panels: Record<ResultsTabId, ReactNode>
  onRecheck: () => void
  recheckBusy: boolean
  onPrint: () => void
  reportUnlocked: boolean
  onReportUnlocked: () => void
}) {
  const [tab, setTab] = useState<ResultsTabId>('overview')
  const [panelVisible, setPanelVisible] = useState(true)
  const [scoresReady, setScoresReady] = useState(false)
  const [unlockHighlight, setUnlockHighlight] = useState(false)
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [phone, setPhone] = useState('')
  const [unlockBusy, setUnlockBusy] = useState(false)
  const [unlockError, setUnlockError] = useState('')
  const [unlockDone, setUnlockDone] = useState(reportUnlocked)
  const unlockRef = useRef<HTMLElement>(null)

  useEffect(() => {
    const id = requestAnimationFrame(() => setScoresReady(true))
    return () => cancelAnimationFrame(id)
  }, [])

  useEffect(() => {
    if (reportUnlocked) setUnlockDone(true)
  }, [reportUnlocked])

  useEffect(() => {
    const profile = readContactProfile()
    if (!profile) return
    setName((current) => current || profile.name)
    setEmail((current) => current || profile.email)
    setPhone((current) => current || profile.phone || '')
  }, [])

  function selectTab(next: ResultsTabId) {
    if (next === tab) return
    setPanelVisible(false)
    window.setTimeout(() => {
      setTab(next)
      setPanelVisible(true)
    }, 120)
  }

  function jumpToUnlock() {
    setUnlockHighlight(true)
    unlockRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' })
    window.setTimeout(() => setUnlockHighlight(false), 1600)
  }

  async function submitUnlock(event: FormEvent) {
    event.preventDefault()
    if (unlockBusy) return
    setUnlockBusy(true)
    setUnlockError('')
    try {
      const response = await fetch('/api/digital-presence-report', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name,
          email,
          phone,
          website,
          locale,
          sourcePage,
          lead,
          recommendationTitle,
          recommendationBody,
          findingText,
          actions: actions.slice(0, 5),
          tiles: tiles.map((tile) => ({ title: tile.title, detail: tile.detail, tone: tile.tone })),
          websiteHoney: '',
        } satisfies UnlockPayload & { websiteHoney: string }),
      })
      const payload = await response.json().catch(() => null)
      if (!response.ok) {
        setUnlockError(typeof payload?.error === 'string' ? payload.error : copy.unlockError)
        return
      }
      saveContactProfile({ name, email, phone })
      setUnlockDone(true)
      onReportUnlocked()
      trackAnalyticsEvent('digital_snapshot_report_unlocked', { source_page: sourcePage })
    } catch {
      setUnlockError(copy.unlockError)
    } finally {
      setUnlockBusy(false)
    }
  }

  const statusLocale = locale === 'fr' ? 'fr' : 'en'

  return (
    <section className="space-y-5 outline-none sm:space-y-6" aria-live="polite">
      <header className="relative overflow-hidden rounded-2xl border border-slate-200 bg-gradient-to-br from-slate-950 via-slate-900 to-slate-800 p-5 text-white shadow-lg sm:rounded-3xl sm:p-8">
        <div className="pointer-events-none absolute -right-16 -top-20 h-56 w-56 rounded-full bg-primary/25 blur-3xl" aria-hidden />
        <div className="pointer-events-none absolute -bottom-24 left-10 h-48 w-48 rounded-full bg-brand-gold/15 blur-3xl" aria-hidden />
        <div className="relative flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
          <div className="min-w-0">
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-primary-light">{copy.checkedJustNow}</p>
            <h2 className="mt-2 break-all font-serif text-xl font-bold text-white sm:text-3xl">{website}</h2>
          </div>
          <button
            type="button"
            disabled={recheckBusy}
            onClick={onRecheck}
            className="inline-flex min-h-11 w-full shrink-0 items-center justify-center gap-2 rounded-full border border-white/25 bg-white/10 px-4 text-sm font-semibold text-white hover:bg-white/15 disabled:opacity-60 sm:w-auto"
          >
            <RefreshCw className={`h-4 w-4 ${recheckBusy ? 'animate-spin' : ''}`} aria-hidden />
            {copy.recheck}
          </button>
        </div>

        <div className="relative mt-6 grid gap-5 border-t border-white/15 pt-5 lg:grid-cols-[1.2fr_auto] lg:items-end">
          <div>
            {findingText ? (
              <p className="text-sm leading-6 text-slate-100">
                <span className="font-semibold text-brand-gold">{copy.findingLabel}. </span>
                {findingText}
              </p>
            ) : null}
            <p className="mt-3 text-xs font-bold uppercase tracking-[0.16em] text-primary-light">{copy.nextMoveLabel}</p>
            <h3 className="mt-2 font-serif text-xl font-bold text-white sm:text-2xl">{recommendationTitle}</h3>
            <p className="mt-2 max-w-3xl text-sm leading-6 text-slate-200">{recommendationBody || lead}</p>
          </div>
          <div className="flex flex-col gap-2 print:hidden sm:min-w-[14rem]">
            <button
              type="button"
              onClick={jumpToUnlock}
              className="inline-flex min-h-12 w-full items-center justify-center rounded-full bg-brand-gold px-5 text-sm font-bold text-slate-950 hover:bg-brand-gold-light"
            >
              {copy.unlockCta}
              <ArrowRight className="ml-2 h-4 w-4" aria-hidden />
            </button>
            <Link
              href={reviewHref}
              className="inline-flex min-h-11 w-full items-center justify-center rounded-full border border-white/30 bg-white/5 px-5 text-sm font-semibold text-white hover:bg-white/10"
            >
              {copy.talkCta}
            </Link>
          </div>
        </div>
      </header>

      <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm sm:rounded-3xl sm:p-6">
        <ul
          className={`grid grid-cols-1 gap-3 min-[420px]:grid-cols-2 lg:grid-cols-3 ${
            scoresReady ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-2'
          } transition-all duration-500 motion-safe:ease-out`}
        >
          {tiles.map((tile) => (
            <li key={tile.id}>
              <button
                type="button"
                onClick={() => selectTab(tile.tab)}
                className={`flex w-full min-h-[8rem] flex-col rounded-2xl border border-slate-200 border-l-4 bg-white p-4 text-left shadow-sm transition hover:-translate-y-0.5 hover:border-slate-300 hover:shadow-md focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary ${toneAccent[tile.tone]}`}
              >
                <span className="flex items-start justify-between gap-2">
                  <span className="text-xs font-bold uppercase tracking-wide text-slate-800">{tile.title}</span>
                  <span className={`shrink-0 rounded-full px-2 py-0.5 text-[11px] font-bold leading-4 ${toneBadge[tile.tone]}`}>
                    {toneLabel[tile.tone][statusLocale]}
                  </span>
                </span>
                {typeof tile.score === 'number' ? (
                  <span className={`mt-3 font-serif text-3xl font-bold tabular-nums sm:text-4xl ${toneScore[tile.tone]}`}>
                    <AnimatedScore value={tile.score} active={scoresReady} />
                    <span className="text-base font-semibold text-slate-700">/100</span>
                  </span>
                ) : (
                  <CheckCircle2 className={`mt-3 h-7 w-7 ${toneScore[tile.tone]}`} aria-hidden />
                )}
                <span className="mt-2 line-clamp-3 text-sm leading-5 text-slate-800">{tile.detail}</span>
              </button>
            </li>
          ))}
        </ul>
      </div>

      <div className="sticky top-14 z-20 border-b border-slate-200 bg-white/95 py-2 backdrop-blur supports-[backdrop-filter]:bg-white/90 sm:top-16 print:static print:border-0">
        <div
          role="tablist"
          aria-label="Results sections"
          className="-mx-1 flex gap-2 overflow-x-auto px-1 pb-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        >
          {TAB_ORDER.map((id) => (
            <button
              key={id}
              type="button"
              role="tab"
              aria-selected={tab === id}
              onClick={() => selectTab(id)}
              className={`min-h-11 shrink-0 rounded-full px-4 text-sm font-semibold transition ${
                tab === id
                  ? 'bg-primary text-white shadow-sm'
                  : 'border border-slate-300 bg-white text-slate-800 hover:border-primary'
              }`}
            >
              {copy.tabs[id]}
            </button>
          ))}
        </div>
      </div>

      <div
        role="tabpanel"
        className={`space-y-6 transition-all duration-200 motion-safe:ease-out ${
          panelVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-1'
        }`}
      >
        {panels[tab]}
      </div>

      <details className="rounded-xl border border-slate-200 bg-white p-5 print:hidden">
        <summary className="cursor-pointer font-semibold text-slate-950">{copy.howItWorks}</summary>
        <p className="mt-3 text-sm leading-6 text-slate-700">{methodologyBody || copy.howItWorksBody}</p>
      </details>

      <aside
        ref={unlockRef}
        id="presence-report-unlock"
        className={`scroll-mt-28 rounded-3xl border bg-slate-50 p-6 sm:p-8 print:hidden transition-shadow duration-500 ${
          unlockHighlight ? 'border-brand-gold shadow-[0_0_0_4px_rgba(245,197,24,0.25)]' : 'border-slate-200'
        }`}
      >
        <p className="text-xs font-bold uppercase tracking-[0.16em] text-primary-dark">
          {locale === 'fr' ? 'Rapport portable' : 'Portable report'}
        </p>
        <h2 className="mt-3 font-serif text-2xl font-bold text-slate-950 sm:text-3xl">{copy.unlockTitle}</h2>
        <p className="mt-3 max-w-2xl text-sm leading-6 text-slate-700">{copy.unlockBody}</p>

        {unlockDone ? (
          <div className="mt-6 space-y-4">
            <p className="rounded-xl border border-emerald-200 bg-emerald-50 p-4 text-sm font-semibold text-emerald-900" role="status">
              {copy.unlockSuccess}
            </p>
            <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap">
              <button
                type="button"
                onClick={onPrint}
                className="inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-full border border-slate-300 bg-white px-5 text-sm font-semibold text-slate-900 hover:border-primary sm:w-auto"
              >
                <Download className="h-4 w-4" aria-hidden />
                {copy.savePdf}
              </button>
              <Link
                href={reviewHref}
                onClick={() => trackAnalyticsEvent('digital_snapshot_cta', { source_page: sourcePage })}
                className="inline-flex min-h-12 w-full items-center justify-center rounded-full bg-primary px-5 text-sm font-semibold text-white hover:bg-primary-dark sm:w-auto"
              >
                {copy.reviewCta}
                <ArrowRight className="ml-2 h-4 w-4" aria-hidden />
              </Link>
            </div>
          </div>
        ) : (
          <form onSubmit={submitUnlock} className="mt-6 grid gap-4 sm:grid-cols-2">
            <label className="block text-sm font-semibold text-slate-900">
              {copy.unlockName}
              <input
                required
                name="name"
                autoComplete="name"
                maxLength={120}
                value={name}
                onChange={(event) => setName(event.target.value)}
                className="mt-2 block min-h-12 w-full rounded-xl border border-slate-300 bg-white px-4 font-normal text-slate-950 outline-none focus:border-primary focus:ring-2 focus:ring-primary/20"
              />
            </label>
            <label className="block text-sm font-semibold text-slate-900">
              {copy.unlockEmail}
              <input
                required
                type="email"
                name="email"
                autoComplete="email"
                maxLength={180}
                value={email}
                onChange={(event) => setEmail(event.target.value)}
                className="mt-2 block min-h-12 w-full rounded-xl border border-slate-300 bg-white px-4 font-normal text-slate-950 outline-none focus:border-primary focus:ring-2 focus:ring-primary/20"
              />
            </label>
            <label className="block text-sm font-semibold text-slate-900 sm:col-span-2">
              {copy.unlockPhone}
              <input
                type="tel"
                name="phone"
                autoComplete="tel"
                maxLength={40}
                value={phone}
                onChange={(event) => setPhone(event.target.value)}
                className="mt-2 block min-h-12 w-full rounded-xl border border-slate-300 bg-white px-4 font-normal text-slate-950 outline-none focus:border-primary focus:ring-2 focus:ring-primary/20"
              />
            </label>
            <div className="absolute left-[-10000px] top-auto h-px w-px overflow-hidden" aria-hidden>
              <label>
                Website
                <input name="website" type="text" tabIndex={-1} autoComplete="off" />
              </label>
            </div>
            {unlockError ? (
              <p className="sm:col-span-2 rounded-lg bg-rose-50 p-3 text-sm text-rose-800" role="alert">
                {unlockError}
              </p>
            ) : null}
            <button
              type="submit"
              disabled={unlockBusy}
              className="inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-full bg-primary px-6 text-sm font-bold text-white hover:bg-primary-dark disabled:opacity-60 sm:col-span-2 sm:w-auto sm:justify-self-start"
            >
              {unlockBusy ? <LoaderCircle className="h-4 w-4 animate-spin" aria-hidden /> : null}
              {unlockBusy ? copy.unlockWorking : copy.unlockSubmit}
            </button>
          </form>
        )}
      </aside>

      <aside className="rounded-3xl bg-slate-950 p-7 text-white sm:p-9 print:hidden">
        {estimatePreferred ? (
          <>
            <h2 className="font-serif text-2xl font-bold text-white">{copy.estimateTitle}</h2>
            <p className="mt-3 max-w-3xl text-sm leading-6 text-slate-300">{copy.estimateBody}</p>
            <Link
              href={estimateHref}
              onClick={() =>
                trackAnalyticsEvent('digital_snapshot_estimate_cta', {
                  source_page: sourcePage,
                  from_tool: 'digital-presence-snapshot',
                })
              }
              className="mt-6 inline-flex min-h-12 w-full items-center justify-center rounded-full bg-brand-gold px-6 text-sm font-bold text-slate-950 hover:bg-brand-gold-light sm:w-auto"
            >
              {copy.estimateCta}
              <ArrowRight className="ml-2 h-4 w-4" aria-hidden />
            </Link>
            <Link
              href={reviewHref}
              className="mt-4 inline-flex min-h-11 items-center text-sm font-semibold text-slate-200 underline-offset-4 hover:text-white hover:underline"
            >
              {copy.estimateSecondary}
            </Link>
          </>
        ) : (
          <>
            <h2 className="font-serif text-2xl font-bold text-white">{copy.reviewTitle}</h2>
            <p className="mt-3 max-w-3xl text-sm leading-6 text-slate-300">{copy.reviewBody}</p>
            <Link
              href={reviewHref}
              onClick={() => trackAnalyticsEvent('digital_snapshot_cta', { source_page: sourcePage })}
              className="mt-6 inline-flex min-h-12 w-full items-center justify-center rounded-full bg-brand-gold px-6 text-sm font-bold text-slate-950 hover:bg-brand-gold-light sm:w-auto"
            >
              {copy.reviewCta}
              <ArrowRight className="ml-2 h-4 w-4" aria-hidden />
            </Link>
          </>
        )}
      </aside>
    </section>
  )
}

export const resultsShellCopy = {
  en: {
    checkedJustNow: 'Checked just now',
    findingLabel: 'Key finding',
    nextMoveLabel: 'Recommended next move',
    unlockCta: 'Unlock my action plan',
    talkCta: 'Talk through these results',
    recheck: 'Run a fresh check',
    tabs: {
      overview: 'Overview',
      speed: 'Speed & trust',
      ai: 'AI & search',
      reach: 'Reach',
      domain: 'Domain',
    },
    unlockTitle: 'Get your ROALLA action plan',
    unlockBody:
      'Enter your details to receive a branded priority plan by email. On-screen scores stay free—this unlocks the portable report and saves context for a free review.',
    unlockName: 'Name',
    unlockEmail: 'Work email',
    unlockPhone: 'Phone (optional)',
    unlockSubmit: 'Email my action plan',
    unlockWorking: 'Sending…',
    unlockSuccess: 'Your action plan is on the way. You can also save a PDF copy below.',
    unlockError: 'We could not send the report right now. Try again, or email sales@roalla.com.',
    savePdf: 'Save as PDF',
    reviewTitle: 'Want a specialist to walk through this?',
    reviewBody: 'A free 15-minute results review covers your biggest opportunity and one practical next step.',
    reviewCta: 'Request my free results review',
    estimateTitle: 'Estimate the visibility work next',
    estimateBody:
      'You already have evidence from this check. Get a preliminary estimate for search and AI visibility improvement.',
    estimateCta: 'Estimate visibility improvement',
    estimateSecondary: 'Or request a free results review',
    howItWorks: 'How this check works',
    howItWorksBody: '',
  },
  fr: {
    checkedJustNow: 'Vérifié à l’instant',
    findingLabel: 'Constat clé',
    nextMoveLabel: 'Prochaine étape recommandée',
    unlockCta: 'Déverrouiller mon plan d’action',
    talkCta: 'Discuter de ces résultats',
    recheck: 'Relancer une vérification',
    tabs: {
      overview: 'Aperçu',
      speed: 'Vitesse et confiance',
      ai: 'IA et recherche',
      reach: 'Portée',
      domain: 'Domaine',
    },
    unlockTitle: 'Obtenez votre plan d’action ROALLA',
    unlockBody:
      'Indiquez vos coordonnées pour recevoir un plan priorisé par courriel. Les scores à l’écran restent gratuits—ceci déverrouille le rapport portable et conserve le contexte pour une revue gratuite.',
    unlockName: 'Nom',
    unlockEmail: 'Courriel professionnel',
    unlockPhone: 'Téléphone (facultatif)',
    unlockSubmit: 'M’envoyer mon plan d’action',
    unlockWorking: 'Envoi…',
    unlockSuccess: 'Votre plan d’action est en route. Vous pouvez aussi enregistrer une copie PDF ci-dessous.',
    unlockError: 'Impossible d’envoyer le rapport pour le moment. Réessayez, ou écrivez à sales@roalla.com.',
    savePdf: 'Enregistrer en PDF',
    reviewTitle: 'Un spécialiste pour parcourir les résultats?',
    reviewBody: 'Une revue gratuite de 15 minutes couvre votre plus grande opportunité et une prochaine étape concrète.',
    reviewCta: 'Demander ma revue gratuite',
    estimateTitle: 'Estimer ensuite le travail de visibilité',
    estimateBody:
      'Vous avez déjà les preuves de cette vérification. Obtenez une estimation préliminaire pour l’amélioration de la visibilité recherche et IA.',
    estimateCta: 'Estimer l’amélioration de la visibilité',
    estimateSecondary: 'Ou demander une revue gratuite des résultats',
    howItWorks: 'Comment fonctionne cette vérification',
    howItWorksBody: '',
  },
} as const
