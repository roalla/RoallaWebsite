import Image from 'next/image'
import { ArrowRight, BookOpen } from 'lucide-react'
import { Link } from '@/i18n/navigation'
import type { InsightSlug } from '@/lib/insights'

export type InsightCardData = { slug: InsightSlug; title: string; summary: string; cover: string }

export default function InsightCard({ insight, guideLabel, readLabel }: { insight: InsightCardData; guideLabel: string; readLabel: string }) {
  return (
    <Link
      href={{ pathname: '/insights/[slug]', params: { slug: insight.slug } }}
      className="group flex h-full flex-col overflow-hidden rounded-3xl border border-ink-900/10 bg-white transition hover:-translate-y-1 hover:border-brand-400/60 hover:shadow-xl hover:shadow-brand-500/10"
    >
      <div className="relative aspect-[16/9] overflow-hidden bg-gradient-to-br from-brand-100 to-gold-300/40">
        <Image
          src={insight.cover}
          alt=""
          fill
          sizes="(min-width: 1024px) 380px, (min-width: 768px) 33vw, 100vw"
          className="object-cover transition duration-500 group-hover:scale-[1.03]"
        />
      </div>
      <div className="flex flex-1 flex-col p-6">
        <p className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wide text-brand-700">
          <BookOpen className="size-3.5" aria-hidden /> {guideLabel}
        </p>
        <h3 className="mt-2 text-lg font-semibold leading-snug transition group-hover:text-brand-700">{insight.title}</h3>
        <p className="mt-2 flex-1 text-sm leading-relaxed text-ink-900/70">{insight.summary}</p>
        <span className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-brand-700">
          {readLabel} <ArrowRight className="size-4 transition group-hover:translate-x-0.5" aria-hidden />
        </span>
      </div>
    </Link>
  )
}
