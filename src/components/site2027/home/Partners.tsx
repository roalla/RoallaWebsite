import { PARTNER_LOGOS, getCopy, type Lang } from '@/lib/site-2027'

export default function Partners({ lang }: { lang: Lang }) {
  const t = getCopy(lang).partners
  const row = [...PARTNER_LOGOS, ...PARTNER_LOGOS]
  return (
    <section className="py-20 lg:py-24">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <h2 className="text-center text-sm font-semibold uppercase tracking-[0.18em] text-ink-900/70">{t.title}</h2>
      </div>
      <div className="relative mt-8 overflow-hidden [mask-image:linear-gradient(90deg,transparent,black_12%,black_88%,transparent)]">
        <div className="animate-marquee flex w-max items-center gap-16 py-2">
          {row.map((p, i) => (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              key={`${p.key}-${i}`}
              src={`/images/partners/${p.key}-logo.png`}
              alt={i < PARTNER_LOGOS.length ? p.name : ''}
              aria-hidden={i >= PARTNER_LOGOS.length || undefined}
              width={p.width}
              height={p.height}
              loading="lazy"
              decoding="async"
              className="h-8 w-auto opacity-60 grayscale transition hover:opacity-100 hover:grayscale-0"
            />
          ))}
        </div>
      </div>
    </section>
  )
}
