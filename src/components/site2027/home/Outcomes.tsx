'use client'

import { useState } from 'react'
import { ArrowRight, Check, Layers, Rocket, ShieldCheck, TrendingUp, Users, Workflow, type LucideIcon } from 'lucide-react'
import { Link } from '@/i18n/navigation'
import Reveal from '@/components/motion/Reveal'
import { trackAnalyticsEvent } from '@/lib/analytics'
import { OUTCOME_SLUGS, getAudiences, getCopy, getOutcome, type Lang, type OutcomeKey } from '@/lib/site-2027'
import { cx } from '../cx'

type Visuals = ReturnType<typeof getCopy>['outcomesSection']['visuals']

function Uses({ label, items }: { label: string; items: readonly string[] }) {
  return (
    <p className="mt-5 flex flex-wrap items-center gap-1.5">
      <span className="text-[11px] font-semibold uppercase tracking-wide text-ink-900/60">{label}</span>
      {items.map((t) => (
        <span key={t} className="rounded-full border border-ink-900/10 px-2 py-0.5 text-[11px] font-medium text-ink-900/70">
          {t}
        </span>
      ))}
    </p>
  )
}

function InquiriesVisual({ v }: { v: Visuals }) {
  const bars = [28, 34, 30, 44, 52, 66, 82]
  return (
    <div className="flex h-full flex-col justify-end">
      <div className="flex items-center justify-between text-[11px] font-medium text-ink-900/65">
        <span>{v.inquiries}</span>
        <span className="inline-flex items-center gap-1 text-emerald-700">
          <TrendingUp className="size-3" /> {v.growing}
        </span>
      </div>
      <div className="mt-3 flex h-20 items-end gap-1.5">
        {bars.map((h, i) => (
          <span
            key={i}
            style={{ height: `${h}%` }}
            className={`flex-1 rounded-t-md ${i >= bars.length - 3 ? 'bg-brand-500' : 'bg-brand-100'}`}
          />
        ))}
      </div>
    </div>
  )
}

function WorkflowVisual({ v }: { v: Visuals }) {
  return (
    <div className="flex h-full flex-col justify-center">
      <div className="flex items-center">
        {v.nodes.map((n, i) => (
          <div key={n} className="flex flex-1 items-center last:flex-none">
            <span className="rounded-lg bg-white px-2.5 py-1.5 text-[11px] font-semibold text-ink-900 shadow-sm ring-1 ring-ink-900/10">
              {n}
            </span>
            {i < v.nodes.length - 1 && <span className="mx-1 h-px flex-1 border-t-2 border-dashed border-brand-400" />}
          </div>
        ))}
      </div>
      <p className="mt-4 inline-flex items-center gap-1.5 self-start rounded-full bg-emerald-50 px-2.5 py-1 text-[11px] font-medium text-emerald-800">
        <Check className="size-3" strokeWidth={3} /> {v.sent}
      </p>
    </div>
  )
}

function CompareVisual({ v }: { v: Visuals }) {
  const widths = ['55%', '88%', '64%']
  return (
    <ul className="flex h-full flex-col justify-center gap-2">
      {v.options.map((name, i) => {
        const pick = i === 1
        return (
          <li key={name} className="flex items-center gap-2 text-[11px]">
            <span className={`w-14 shrink-0 ${pick ? 'font-semibold text-ink-900' : 'text-ink-900/65'}`}>{name}</span>
            <span className="h-2 flex-1 rounded-full bg-ink-900/5">
              <span style={{ width: widths[i] }} className={`block h-full rounded-full ${pick ? 'bg-gold-500' : 'bg-ink-900/15'}`} />
            </span>
            <span className="w-[5.5rem] shrink-0 text-right font-semibold text-gold-700">{pick && v.recommended}</span>
          </li>
        )
      })}
    </ul>
  )
}

function ProtectVisual({ v }: { v: Visuals }) {
  return (
    <ul className="flex h-full flex-col justify-center gap-2">
      {v.protect.map((t) => (
        <li key={t} className="flex items-center gap-2 text-[11px] font-medium text-ink-900/75">
          <span className="flex size-4 items-center justify-center rounded-full bg-emerald-600 text-white">
            <Check className="size-2.5" strokeWidth={3.5} />
          </span>
          {t}
        </li>
      ))}
    </ul>
  )
}

const CARDS: { key: Exclude<OutcomeKey, 'providers'>; icon: LucideIcon; Visual: (p: { v: Visuals }) => JSX.Element; tint: string }[] = [
  { key: 'customers', icon: TrendingUp, Visual: InquiriesVisual, tint: 'from-brand-50 to-white' },
  { key: 'workflow', icon: Workflow, Visual: WorkflowVisual, tint: 'from-sky-50 to-white' },
  { key: 'choose', icon: Layers, Visual: CompareVisual, tint: 'from-amber-50 to-white' },
  { key: 'risk', icon: ShieldCheck, Visual: ProtectVisual, tint: 'from-emerald-50 to-white' },
]

export default function Outcomes({ lang }: { lang: Lang }) {
  const t = getCopy(lang).outcomesSection
  const audiences = getAudiences(lang)
  const [audience, setAudience] = useState<string | null>(null)
  const current = audiences.find((a) => a.key === audience)
  const highlighted = current?.outcomes
  const dimmed = (key: OutcomeKey) => highlighted !== undefined && !highlighted.includes(key)
  const provider = getOutcome(lang, 'providers')
  const pickAudience = (key: string | null) => {
    setAudience(key)
    if (key) trackAnalyticsEvent('outcome_selection', { audience: key, source: 'home_audience_chips' })
  }

  return (
    <section id="outcomes" className="scroll-mt-20 py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <Reveal className="max-w-2xl">
          <p className="text-sm font-semibold uppercase tracking-[0.18em] text-brand-700">{t.eyebrow}</p>
          <h2 className="mt-3 text-4xl font-bold sm:text-5xl">{t.title}</h2>
          <p className="mt-4 text-lg text-ink-900/70">{t.body}</p>
        </Reveal>

        <div className="mt-10">
          <div className="flex flex-wrap items-center gap-2" role="group" aria-label={t.whoWeHelp}>
            <span className="mr-1 inline-flex items-center gap-1.5 text-sm font-semibold text-ink-900/70">
              <Users className="size-4" aria-hidden /> {t.whoWeHelp}
            </span>
            {[{ key: null as string | null, label: t.everyone }, ...audiences].map((a) => (
              <button
                key={a.label}
                type="button"
                aria-pressed={audience === a.key}
                onClick={() => pickAudience(a.key)}
                className={cx(
                  'rounded-full px-3.5 py-1.5 text-sm font-medium transition',
                  audience === a.key ? 'bg-ink-900 text-white' : 'bg-white text-ink-800 ring-1 ring-ink-900/10 hover:bg-ink-900/5',
                )}
              >
                {a.label}
              </button>
            ))}
          </div>
          <p role="status" className={cx('max-w-3xl text-sm text-ink-900/80', current && 'animate-panel-in mt-4 rounded-2xl bg-brand-50 px-4 py-3')}>
            {current?.note}
          </p>
        </div>

        <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {CARDS.map(({ key, icon: Icon, Visual, tint }, i) => {
            const o = getOutcome(lang, key)
            return (
              <Reveal key={key} delayMs={i * 80}>
                <Link
                  href={{ pathname: '/outcomes/[slug]', params: { slug: OUTCOME_SLUGS[key] } }}
                  onClick={() => trackAnalyticsEvent('outcome_cta_click', { outcome: key, source: 'home_outcomes' })}
                  className={cx(
                    'group flex h-full flex-col overflow-hidden rounded-3xl border bg-white transition duration-300 hover:-translate-y-1 hover:border-brand-400/60 hover:shadow-xl hover:shadow-brand-500/10',
                    dimmed(key) ? 'border-ink-900/5 opacity-35 saturate-50' : 'border-ink-900/10',
                    highlighted && !dimmed(key) && 'border-brand-400/70 shadow-lg shadow-brand-500/10',
                  )}
                >
                  <div className={`h-36 bg-gradient-to-b p-5 ${tint}`} aria-hidden>
                    <Visual v={t.visuals} />
                  </div>
                  <div className="flex flex-1 flex-col p-6 pt-5">
                    <div className="flex items-center gap-3">
                      <span className="flex size-9 shrink-0 items-center justify-center rounded-xl bg-brand-50 text-brand-700 transition group-hover:bg-brand-500 group-hover:text-ink-950">
                        <Icon className="size-[18px]" aria-hidden />
                      </span>
                      <h3 className="text-lg font-semibold leading-snug">{o.title}</h3>
                    </div>
                    <p className="mt-4 rounded-2xl rounded-tl-sm bg-ink-900/[0.04] px-3.5 py-2.5 text-sm italic text-ink-900/70">{o.quote}</p>
                    <p className="mt-4 flex-1 text-sm leading-relaxed text-ink-900/80">{o.fix}</p>
                    <Uses label={t.uses} items={o.uses} />
                    <span className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-brand-700">
                      {t.seePath} <ArrowRight className="size-4 transition group-hover:translate-x-1" aria-hidden />
                    </span>
                  </div>
                </Link>
              </Reveal>
            )
          })}
        </div>

        <Reveal delayMs={320} className="mt-5">
          <Link
            id="technology-providers"
            href={{ pathname: '/outcomes/[slug]', params: { slug: OUTCOME_SLUGS.providers } }}
            onClick={() => trackAnalyticsEvent('outcome_cta_click', { outcome: 'providers', source: 'home_outcomes' })}
            className={cx(
              'group grid scroll-mt-24 overflow-hidden rounded-3xl border bg-white transition duration-300 hover:-translate-y-1 hover:border-brand-400/60 hover:shadow-xl hover:shadow-brand-500/10 md:grid-cols-[1fr_1.1fr]',
              dimmed('providers') ? 'border-ink-900/5 opacity-35 saturate-50' : 'border-ink-900/10',
              highlighted && !dimmed('providers') && 'border-gold-500/70 shadow-lg shadow-gold-500/10',
            )}
          >
            <div className="flex flex-col p-7">
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-gold-700">{t.providersEyebrow}</p>
              <div className="mt-3 flex items-center gap-3">
                <span className="flex size-9 shrink-0 items-center justify-center rounded-xl bg-gold-500/15 text-gold-700 transition group-hover:bg-gold-500 group-hover:text-ink-950">
                  <Rocket className="size-[18px]" aria-hidden />
                </span>
                <h3 className="text-xl font-semibold">{provider.title}</h3>
              </div>
              <p className="mt-4 rounded-2xl rounded-tl-sm bg-ink-900/[0.04] px-3.5 py-2.5 text-sm italic text-ink-900/70">{provider.quote}</p>
              <p className="mt-4 text-sm leading-relaxed text-ink-900/80">{provider.fix}</p>
              <Uses label={t.uses} items={provider.uses} />
              <span className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-brand-700">
                {t.seePath} <ArrowRight className="size-4 transition group-hover:translate-x-1" aria-hidden />
              </span>
            </div>
            <div className="flex flex-col justify-center bg-gradient-to-br from-amber-50 to-white p-7" aria-hidden>
              <p className="text-[11px] font-medium text-ink-900/65">{t.gtmTitle}</p>
              <ol className="mt-3 space-y-2.5">
                {t.gtmSteps.map((step, i) => {
                  const done = i < t.gtmSteps.length - 1
                  return (
                    <li key={step} className="flex items-center gap-2.5 text-sm">
                      <span
                        className={`flex size-5 items-center justify-center rounded-full ${done ? 'bg-gold-500 text-ink-950' : 'bg-white ring-1 ring-ink-900/15'}`}
                      >
                        {done && <Check className="size-3" strokeWidth={3} />}
                      </span>
                      <span className={done ? 'text-ink-900/85' : 'text-ink-900/65'}>{step}</span>
                    </li>
                  )
                })}
              </ol>
            </div>
          </Link>
        </Reveal>
      </div>
    </section>
  )
}
