import Image from 'next/image'
import { Quote } from 'lucide-react'
import Reveal from '@/components/motion/Reveal'
import { getCopy, type Lang } from '@/lib/site-2027'

export default function Proof({ lang }: { lang: Lang }) {
  const t = getCopy(lang).proof
  return (
    <section data-header-tone="dark" className="bg-aurora relative isolate overflow-hidden py-24 text-white lg:py-32">
      <div aria-hidden className="bg-grid absolute inset-0 -z-10 opacity-60" />
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-[auto_1fr]">
          <Reveal className="mx-auto lg:mx-0">
            <Image
              src="/images/team/steven-robin-home.webp"
              alt={t.photoAlt}
              width={224}
              height={224}
              sizes="(min-width: 1024px) 224px, 176px"
              className="size-44 rounded-full object-cover ring-4 ring-brand-500/40 lg:size-56"
            />
          </Reveal>
          <Reveal delayMs={80}>
            <p className="text-sm font-semibold uppercase tracking-[0.18em] text-brand-300">{t.eyebrow}</p>
            <h2 className="mt-3 text-4xl font-bold sm:text-5xl">{t.title}</h2>
            <p className="mt-4 max-w-2xl text-lg text-white/75">{t.body}</p>
          </Reveal>
        </div>

        <div className="mt-14 grid grid-cols-2 gap-4 lg:grid-cols-4">
          {t.stats.map((p, i) => (
            <Reveal key={p.label} delayMs={i * 70} className="glass rounded-2xl p-6">
              <p className="font-display text-3xl font-bold text-gold-400 sm:text-4xl">{p.value}</p>
              <p className="mt-2 text-sm text-white/75">{p.label}</p>
            </Reveal>
          ))}
        </div>

        <div className="mt-6 grid gap-4 md:grid-cols-2">
          {t.quotes.map((q, i) => (
            <Reveal key={q.name} as="figure" delayMs={i * 90} className="rounded-2xl bg-white p-7 text-ink-900">
              <Quote className="size-7 text-brand-600" aria-hidden />
              <blockquote className="mt-4 text-lg leading-relaxed">{q.quote}</blockquote>
              <figcaption className="mt-5 font-semibold">
                {q.name} <span className="font-normal text-ink-900/65">· {q.role}</span>
              </figcaption>
            </Reveal>
          ))}
        </div>
        <p className="mt-4 text-xs text-white/65">{t.source}</p>
      </div>
    </section>
  )
}
