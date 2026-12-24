import { ArrowRight, Check, Cpu, Handshake, ShieldCheck, Target, Users, Waypoints } from 'lucide-react'
import { Link } from '@/i18n/navigation'
import { OUTCOME_SLUGS, getCopy, type Lang } from '@/lib/site-2027'

const layerIcons = [Target, Waypoints, Cpu]
const floatingIcons = [Handshake, Users, ShieldCheck]
const floatingPositions = [
  '-left-8 -top-10 lg:-left-16',
  '-bottom-14 -right-4 [animation-delay:1.5s] lg:-right-10',
  '-bottom-8 -left-4 [animation-delay:3s] lg:-left-12',
]

export default function Hero({ lang }: { lang: Lang }) {
  const t = getCopy(lang).hero
  return (
    <section data-header-tone="dark" className="bg-aurora relative isolate overflow-hidden text-white">
      <div aria-hidden className="bg-grid absolute inset-0 -z-10" />
      <div className="mx-auto grid max-w-7xl items-center gap-16 px-5 pb-24 pt-32 lg:grid-cols-[1.05fr_1fr] lg:px-8 lg:pb-32 lg:pt-44">
        <div className="min-w-0">
          <p className="inline-flex items-center gap-2 rounded-full border border-brand-400/40 bg-brand-500/10 px-4 py-1.5 text-sm text-brand-100">
            <span className="size-1.5 shrink-0 rounded-full bg-brand-400" />
            {t.eyebrow}
          </p>
          <h1 className="mt-6 text-5xl font-bold leading-[1.05] sm:text-6xl lg:text-[4rem]">
            {t.titleStart}
            <span className="text-gradient">{t.titleHighlight}</span>
            {t.titleEnd}
          </h1>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-white/75">{t.body}</p>
          <div className="mt-9 flex flex-wrap gap-3">
            <Link
              href={{ pathname: '/', hash: 'contact' }}
              className="inline-flex items-center gap-2 rounded-full bg-brand-500 px-6 py-3.5 font-semibold text-ink-950 shadow-lg shadow-brand-500/30 transition hover:bg-brand-400"
            >
              {t.primary} <ArrowRight className="size-4" aria-hidden />
            </Link>
            <Link
              href="/assessment"
              className="inline-flex items-center rounded-full border border-white/25 px-6 py-3.5 font-semibold text-white transition hover:bg-white/10"
            >
              {t.secondary}
            </Link>
          </div>
          <p className="mt-6 text-sm text-white/65">
            {t.reply}{' '}
            <Link
              href={{ pathname: '/outcomes/[slug]', params: { slug: OUTCOME_SLUGS.providers } }}
              className="underline decoration-white/30 underline-offset-4 hover:text-white"
            >
              {t.providers}
            </Link>
          </p>
        </div>

        <div className="relative mx-auto w-full min-w-0 max-w-xl" aria-hidden>
          <div className="rounded-3xl bg-ink-900/80 p-5 shadow-2xl shadow-black/40 ring-1 ring-white/10 backdrop-blur">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <ol className="flex flex-wrap items-center gap-1.5 text-xs font-medium text-white/75">
                {t.layers.map((name, i) => {
                  const Icon = layerIcons[i]
                  return (
                    <li key={name} className="flex items-center gap-1.5">
                      <span className="inline-flex items-center gap-1.5 rounded-full bg-white/5 px-2.5 py-1 ring-1 ring-white/10">
                        <Icon className="size-3.5 text-brand-300" />
                        {name}
                      </span>
                      {i < t.layers.length - 1 && <ArrowRight className="size-3 text-white/30" />}
                    </li>
                  )
                })}
              </ol>
              <span className="rounded-md bg-white/5 px-2 py-1 text-xs text-white/60">{t.example}</span>
            </div>

            <div className="mt-4 flex items-center gap-4 rounded-2xl bg-gradient-to-r from-brand-500/20 to-gold-500/10 p-4 ring-1 ring-brand-400/30">
              <span className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-brand-500 text-ink-950">
                <Target className="size-5" />
              </span>
              <span className="flex-1">
                <span className="block text-xs font-semibold uppercase tracking-[0.14em] text-brand-100">{t.goal}</span>
                <span className="mt-0.5 block font-display text-lg font-semibold leading-snug">{t.goalText}</span>
              </span>
              <span className="hidden rounded-full bg-emerald-500/15 px-2.5 py-1 text-xs font-medium text-emerald-300 sm:inline">
                {t.onTrack}
              </span>
            </div>

            <ol className="mt-4 rounded-xl bg-white/[0.03] p-4 ring-1 ring-white/10">
              {t.journey.map((j, i) => (
                <li key={j.step} className="relative flex items-center gap-3 pb-3 last:pb-0">
                  {i < t.journey.length - 1 && (
                    <span
                      className={`absolute left-[9px] top-5 h-[calc(100%-12px)] w-px ${j.done ? 'bg-brand-400/60' : 'bg-white/10'}`}
                    />
                  )}
                  <span
                    className={`relative flex size-[19px] shrink-0 items-center justify-center rounded-full ${
                      j.done ? 'bg-brand-500 text-ink-950' : 'bg-white/10 ring-1 ring-white/20'
                    }`}
                  >
                    {j.done && <Check className="size-3" strokeWidth={3} />}
                  </span>
                  <span className={`flex-1 text-sm ${j.done ? 'text-white/85' : 'text-white/60'}`}>{j.step}</span>
                  <span className="rounded-full bg-white/5 px-2 py-0.5 text-[11px] text-white/60">{j.tag}</span>
                </li>
              ))}
            </ol>
          </div>

          {t.floating.map((f, i) => {
            const Icon = floatingIcons[i]
            return (
              <div
                key={f.title}
                className={`glass animate-float absolute hidden items-center gap-3 rounded-2xl px-4 py-3 shadow-xl shadow-black/30 sm:flex ${floatingPositions[i]}`}
              >
                <span className="animate-pulse-ring flex size-9 items-center justify-center rounded-full bg-brand-500/20 text-brand-300">
                  <Icon className="size-4" />
                </span>
                <span>
                  <span className="block text-sm font-semibold">{f.title}</span>
                  <span className="block text-xs text-white/65">{f.sub}</span>
                </span>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
