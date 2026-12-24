'use client'

import { useState, type KeyboardEvent } from 'react'
import Image from 'next/image'
import { ArrowRight, BookOpen } from 'lucide-react'
import { Link } from '@/i18n/navigation'
import Reveal from '@/components/motion/Reveal'
import { getCopy, type Lang, type OutcomeKey } from '@/lib/site-2027'
import InsightCard, { type InsightCardData } from '../InsightCard'
import NewsletterSignup from '../NewsletterSignup'
import { cx } from '../cx'

export type InsightGroup = { key: OutcomeKey; label: string; items: InsightCardData[] }

export default function Insights({
  lang,
  groups,
  insightCount,
  guideCount,
}: {
  lang: Lang
  groups: InsightGroup[]
  insightCount: number
  guideCount: number
}) {
  const t = getCopy(lang).insights
  const [active, setActive] = useState(0)
  const group = groups[active]

  const onTabKey = (e: KeyboardEvent<HTMLDivElement>) => {
    const last = groups.length - 1
    const next =
      e.key === 'ArrowRight'
        ? active === last
          ? 0
          : active + 1
        : e.key === 'ArrowLeft'
          ? active === 0
            ? last
            : active - 1
          : e.key === 'Home'
            ? 0
            : e.key === 'End'
              ? last
              : null
    if (next === null) return
    e.preventDefault()
    setActive(next)
    document.getElementById(`insights-tab-${groups[next].key}`)?.focus()
  }

  return (
    <section id="insights" className="scroll-mt-20 bg-ink-900/[0.03] py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <Reveal className="flex flex-wrap items-end justify-between gap-6">
          <div className="max-w-2xl">
            <p className="text-sm font-semibold uppercase tracking-[0.18em] text-brand-700">{t.eyebrow}</p>
            <h2 className="mt-3 text-4xl font-bold sm:text-5xl">{t.title}</h2>
            <p className="mt-4 text-lg text-ink-900/70">{t.body}</p>
          </div>
          <Link href="/insights" className="inline-flex items-center gap-1.5 font-semibold text-brand-700 hover:text-brand-800">
            {t.exploreAll(insightCount)} <ArrowRight className="size-4" aria-hidden />
          </Link>
        </Reveal>

        <div role="tablist" aria-label={t.tabsLabel} onKeyDown={onTabKey} className="mt-10 flex gap-2 overflow-x-auto pb-1">
          {groups.map((g, i) => (
            <button
              key={g.key}
              type="button"
              role="tab"
              id={`insights-tab-${g.key}`}
              aria-selected={i === active}
              aria-controls="insights-panel"
              tabIndex={i === active ? 0 : -1}
              onClick={() => setActive(i)}
              className={cx(
                'shrink-0 rounded-full px-4 py-2 text-sm font-semibold transition',
                i === active ? 'bg-ink-900 text-white' : 'bg-white text-ink-800 ring-1 ring-ink-900/10 hover:bg-ink-900/5',
              )}
            >
              {g.label}
            </button>
          ))}
        </div>

        <div id="insights-panel" role="tabpanel" aria-labelledby={`insights-tab-${group.key}`} className="mt-8">
          <ul key={group.key} className="animate-panel-in grid gap-5 md:grid-cols-3">
            {group.items.map((item) => (
              <li key={item.slug}>
                <InsightCard insight={item} guideLabel={t.guide} readLabel={t.read} />
              </li>
            ))}
          </ul>
        </div>

        <Reveal className="mt-8">
          <NewsletterSignup lang={lang} />
        </Reveal>

        <Reveal className="mt-8">
          <div className="grid overflow-hidden rounded-3xl bg-ink-950 text-white lg:grid-cols-[1.1fr_0.9fr]">
            <div className="p-8 lg:p-10">
              <p className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.2em] text-brand-300">
                <BookOpen className="size-4" aria-hidden /> {t.execEyebrow}
              </p>
              <h3 className="mt-4 text-2xl font-semibold sm:text-3xl">{t.execTitle}</h3>
              <p className="mt-3 text-white/75">{t.execBody}</p>
              <ul className="mt-5 flex flex-wrap gap-2">
                {t.execTopics.map((topic) => (
                  <li key={topic} className="rounded-full border border-white/15 bg-white/[0.04] px-3 py-1.5 text-xs text-white/75">
                    {topic}
                  </li>
                ))}
              </ul>
              <div className="mt-7 flex flex-wrap items-center gap-4">
                <Link
                  href="/executive-insights"
                  className="inline-flex items-center gap-2 rounded-full bg-brand-500 px-6 py-3 text-sm font-semibold text-ink-950 transition hover:bg-brand-400"
                >
                  {t.execCta} <ArrowRight className="size-4" aria-hidden />
                </Link>
                <span className="text-sm text-white/65">{t.execCount(guideCount)}</span>
              </div>
            </div>
            <div className="relative min-h-56">
              <Image
                src="/images/executive-insights/hero.avif"
                alt=""
                fill
                sizes="(min-width: 1024px) 560px, 100vw"
                className="object-cover opacity-80"
              />
              <div aria-hidden className="absolute inset-0 bg-gradient-to-r from-ink-950 via-ink-950/30 to-transparent" />
              <p className="absolute bottom-6 left-6 right-6 border-l-2 border-brand-400 bg-black/50 px-4 py-3 font-display text-lg leading-snug backdrop-blur-sm">
                {t.execQuote}
              </p>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
