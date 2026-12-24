import { ArrowRight, Cpu, Gauge, Target, Users, Waypoints } from 'lucide-react'
import Reveal from '@/components/motion/Reveal'
import { getCopy, type Lang } from '@/lib/site-2027'

const chainIcons = [Target, Users, Waypoints, Cpu, Target]

export default function Approach({ lang }: { lang: Lang }) {
  const t = getCopy(lang).approach
  return (
    <section id="approach" className="scroll-mt-20 bg-ink-900/[0.03] py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <Reveal className="max-w-2xl">
          <p className="text-sm font-semibold uppercase tracking-[0.18em] text-brand-700">{t.eyebrow}</p>
          <h2 className="mt-3 text-4xl font-bold sm:text-5xl">{t.title}</h2>
          <p className="mt-4 text-lg text-ink-900/70">{t.body}</p>
        </Reveal>

        <Reveal delayMs={80} className="mt-12">
          <ol className="flex flex-wrap items-center gap-2 text-sm font-semibold">
            {t.chain.map((label, i) => {
              const Icon = chainIcons[i]
              const accent = i === 0 || i === t.chain.length - 1
              return (
                <li key={label} className="flex items-center gap-2">
                  <span
                    className={`inline-flex items-center gap-2 rounded-full px-4 py-2 ${
                      accent ? 'bg-ink-900 text-white' : 'bg-white text-ink-900 ring-1 ring-ink-900/10'
                    }`}
                  >
                    <Icon className={`size-4 ${accent ? 'text-brand-300' : 'text-brand-700'}`} aria-hidden />
                    {label}
                  </span>
                  {i < t.chain.length - 1 && <ArrowRight aria-hidden className="size-4 text-ink-900/30" />}
                </li>
              )
            })}
          </ol>
        </Reveal>

        <div className="mt-8 grid gap-5 lg:grid-cols-[1fr_1.5fr_1fr]">
          <Reveal delayMs={120} className="rounded-3xl bg-white p-7 ring-1 ring-ink-900/5">
            <span className="flex size-11 items-center justify-center rounded-2xl bg-brand-50 text-brand-700">
              <Users className="size-5" aria-hidden />
            </span>
            <h3 className="mt-5 text-xl font-semibold">{t.peopleTitle}</h3>
            <p className="mt-2 leading-relaxed text-ink-900/70">{t.peopleBody}</p>
          </Reveal>

          <Reveal delayMs={200} className="rounded-3xl bg-white p-7 ring-1 ring-ink-900/5">
            <span className="flex size-11 items-center justify-center rounded-2xl bg-brand-50 text-brand-700">
              <Waypoints className="size-5" aria-hidden />
            </span>
            <h3 className="mt-5 text-xl font-semibold">{t.processTitle}</h3>
            <ol className="mt-4 space-y-4">
              {t.steps.map((s, i) => (
                <li key={s.title} className="flex gap-4">
                  <span className="font-display text-2xl font-bold leading-none text-brand-600" aria-hidden>{`0${i + 1}`}</span>
                  <span>
                    <span className="block font-semibold">{s.title}</span>
                    <span className="mt-1 block text-sm leading-relaxed text-ink-900/70">{s.body}</span>
                  </span>
                </li>
              ))}
            </ol>
          </Reveal>

          <Reveal delayMs={280} className="rounded-3xl bg-white p-7 ring-1 ring-ink-900/5">
            <span className="flex size-11 items-center justify-center rounded-2xl bg-brand-50 text-brand-700">
              <Cpu className="size-5" aria-hidden />
            </span>
            <h3 className="mt-5 text-xl font-semibold">{t.technologyTitle}</h3>
            <p className="mt-2 leading-relaxed text-ink-900/70">{t.technologyBody}</p>
            <ul className="mt-4 flex flex-wrap gap-2">
              {t.technologyItems.map((item) => (
                <li key={item} className="rounded-full bg-ink-900/[0.04] px-3 py-1 text-xs font-medium text-ink-900/75">
                  {item}
                </li>
              ))}
            </ul>
          </Reveal>
        </div>

        <Reveal delayMs={120} className="mt-5">
          <div className="bg-aurora relative isolate grid gap-8 overflow-hidden rounded-3xl p-8 text-white lg:grid-cols-[1fr_1.4fr] lg:items-center lg:p-10">
            <div aria-hidden className="bg-grid absolute inset-0 -z-10" />
            <div>
              <p className="inline-flex items-center gap-2 text-sm font-semibold uppercase tracking-[0.16em] text-gold-400">
                <Gauge className="size-4" aria-hidden /> {t.measureEyebrow}
              </p>
              <h3 className="mt-3 text-2xl font-semibold sm:text-3xl">{t.measureTitle}</h3>
              <p className="mt-3 text-white/75">{t.measureBody}</p>
            </div>
            <ul className="grid gap-3 sm:grid-cols-2">
              {t.measures.map((m) => (
                <li key={m.label} className="rounded-2xl bg-white/5 p-4 ring-1 ring-white/10">
                  <p className="text-xs font-medium text-white/65">{m.outcome}</p>
                  <p className="mt-1 font-display text-lg font-semibold">{m.label}</p>
                </li>
              ))}
            </ul>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
