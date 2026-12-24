import type { ComponentProps, ReactNode } from 'react'
import Image from 'next/image'
import { ChevronRight } from 'lucide-react'
import { Link } from '@/i18n/navigation'
import { cx } from './cx'

type Href = ComponentProps<typeof Link>['href']

export const heroPrimaryClass =
  'inline-flex min-h-12 items-center gap-2 rounded-full bg-brand-500 px-6 py-3.5 font-semibold text-ink-950 shadow-lg shadow-brand-500/30 transition hover:bg-brand-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-ink-950'
export const heroSecondaryClass =
  'inline-flex min-h-12 items-center gap-2 rounded-full border border-white/25 px-6 py-3.5 font-semibold text-white transition hover:bg-white/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white'

type Props = {
  eyebrow?: string
  title: ReactNode
  lead?: ReactNode
  breadcrumb?: { label: string; href?: Href }[]
  breadcrumbLabel?: string
  /** Buttons and links under the lead. */
  actions?: ReactNode
  /** Right-hand column on large screens (proof panel, illustration). */
  aside?: ReactNode
  /** Extra content under the actions (stats, notes). */
  children?: ReactNode
  backgroundImage?: string
  backgroundObjectClass?: string
  /** Custom background layer (animated visual); a left-to-right scrim is added over it. */
  background?: ReactNode
  /** Less vertical space, for pages where the content (a form) should start high. */
  compact?: boolean
  className?: string
  id?: string
}

/** Full-bleed dark hero used by the 2027 design on outcome, service and company pages. */
export default function PageHero({
  eyebrow,
  title,
  lead,
  breadcrumb,
  breadcrumbLabel = 'Breadcrumb',
  actions,
  aside,
  children,
  backgroundImage,
  backgroundObjectClass = 'object-center',
  background,
  compact = false,
  className,
  id,
}: Props) {
  return (
    <section id={id} data-header-tone="dark" className={cx('s27 bg-aurora relative isolate overflow-hidden text-white', className)}>
      {backgroundImage && (
        <>
          <Image
            src={backgroundImage}
            alt=""
            fill
            priority
            fetchPriority="high"
            unoptimized
            sizes="100vw"
            className={cx('pointer-events-none -z-20 object-cover opacity-30', backgroundObjectClass)}
            aria-hidden
          />
          <div aria-hidden className="pointer-events-none absolute inset-0 -z-10 bg-gradient-to-r from-ink-950 via-ink-950/85 to-ink-950/40" />
        </>
      )}
      {background && (
        <>
          <div className="pointer-events-none absolute inset-0 -z-20 opacity-60">{background}</div>
          <div aria-hidden className="pointer-events-none absolute inset-0 -z-10 bg-gradient-to-r from-ink-950 via-ink-950/85 to-ink-950/30" />
        </>
      )}
      <div aria-hidden className="bg-grid absolute inset-0 -z-10" />
      <div className={cx('mx-auto max-w-7xl px-5 lg:px-8', compact ? 'pb-12 pt-28 lg:pb-14 lg:pt-36' : 'pb-16 pt-32 lg:pb-20 lg:pt-40')}>
        {breadcrumb && breadcrumb.length > 0 && (
          <nav aria-label={breadcrumbLabel} className="mb-8">
            <ol className="flex flex-wrap items-center gap-1.5 text-sm text-white/70">
              {breadcrumb.map((item, i) => (
                <li key={item.label} className="flex items-center gap-1.5">
                  {i > 0 && <ChevronRight className="size-3.5 text-white/40" aria-hidden />}
                  {item.href ? (
                    <Link href={item.href} className="hover:text-white">
                      {item.label}
                    </Link>
                  ) : (
                    <span className="text-white" aria-current="page">
                      {item.label}
                    </span>
                  )}
                </li>
              ))}
            </ol>
          </nav>
        )}
        <div className={aside ? 'grid items-center gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:gap-14' : undefined}>
          <div>
            {eyebrow && <p className="text-sm font-semibold uppercase tracking-[0.18em] text-brand-300">{eyebrow}</p>}
            <h1 className="mt-3 max-w-3xl text-4xl font-bold leading-[1.05] sm:text-5xl lg:text-6xl">{title}</h1>
            {lead && <div className="mt-6 max-w-2xl text-lg leading-relaxed text-white/75">{lead}</div>}
            {actions && <div className="mt-9 flex flex-wrap items-center gap-3">{actions}</div>}
            {children}
          </div>
          {aside && <div>{aside}</div>}
        </div>
      </div>
    </section>
  )
}
