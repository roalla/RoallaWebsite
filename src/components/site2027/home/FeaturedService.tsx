import { ArrowRight, Bot } from 'lucide-react'
import { Link } from '@/i18n/navigation'
import Reveal from '@/components/motion/Reveal'
import { getCopy, type Lang } from '@/lib/site-2027'

export default function FeaturedService({ lang }: { lang: Lang }) {
  const t = getCopy(lang).featured
  return (
    <section className="mx-auto max-w-7xl px-5 py-24 lg:px-8 lg:py-32">
      <Reveal className="flex flex-col items-start gap-6 rounded-3xl border border-ink-900/10 bg-white p-8 sm:flex-row sm:items-center sm:p-10">
        <span className="flex size-14 shrink-0 items-center justify-center rounded-2xl bg-gold-500/15 text-gold-700">
          <Bot className="size-7" aria-hidden />
        </span>
        <div className="flex-1">
          <p className="text-sm font-semibold uppercase tracking-[0.18em] text-gold-700">{t.eyebrow}</p>
          <h2 className="mt-1 text-2xl font-bold sm:text-3xl">{t.title}</h2>
          <p className="mt-2 text-ink-900/70">{t.body}</p>
        </div>
        <Link
          href="/services/ai-business-team"
          className="inline-flex items-center gap-2 rounded-full bg-ink-900 px-6 py-3.5 font-semibold text-white hover:bg-ink-800"
        >
          {t.cta} <ArrowRight className="size-4" aria-hidden />
        </Link>
      </Reveal>
    </section>
  )
}
