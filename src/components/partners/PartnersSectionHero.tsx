import Image from 'next/image'
import { ArrowDown, ArrowRight } from 'lucide-react'
import { getTranslations } from 'next-intl/server'
import Reveal from '@/components/motion/Reveal'
import PartnersBrandLockup from '@/components/partners/PartnersBrandLockup'
import PartnersTrackLink from '@/components/partners/PartnersTrackLink'

export type PartnersHeroCta =
  | {
      label: string
      href:
        | '/services/technology-advisory'
        | '/services/digital'
        | '/tools/technology-decision-brief'
        | '/partners/evaluation-standard'
        | '/partners/compensation'
        | '/terms'
    }
  | {
      label: string
      href: {
        pathname: '/contact'
        query: { intent: 'consulting'; focus: 'technology' }
      }
    }

type Props = {
  eyebrow: string
  title: string
  description: string
  imageSrc: string
  imagePriority?: boolean
  tone?: 'dark' | 'slate'
  primaryCta: PartnersHeroCta
  secondaryCta?: PartnersHeroCta
  jumpLink?: { href: `#${string}`; label: string }
  pagePath: string
}

export default async function PartnersSectionHero({
  eyebrow,
  title,
  description,
  imageSrc,
  imagePriority = true,
  tone = 'dark',
  primaryCta,
  secondaryCta,
  jumpLink,
  pagePath,
}: Props) {
  const tCommon = await getTranslations('common')
  const t = await getTranslations('partnersPlatforms')
  const isSlate = tone === 'slate'

  return (
    <header
      data-header-tone="dark"
      className={
        isSlate
          ? 'relative isolate overflow-hidden bg-[#12151a] px-4 pb-8 pt-24 text-white sm:px-6 lg:px-8 lg:pb-14 lg:pt-32'
          : 'relative isolate overflow-hidden bg-[#090b0e] px-4 pb-8 pt-24 text-white sm:px-6 lg:px-8 lg:pb-14 lg:pt-32'
      }
    >
      <Image
        src={imageSrc}
        alt=""
        fill
        priority={imagePriority}
        fetchPriority={imagePriority ? 'high' : 'auto'}
        unoptimized
        sizes="100vw"
        className={
          isSlate
            ? 'partners-hero-media -z-30 object-cover object-right opacity-60'
            : 'partners-hero-media -z-30 object-cover object-right opacity-75'
        }
      />
      <div
        className={
          isSlate
            ? 'absolute inset-0 -z-20 bg-gradient-to-r from-[#0c1016] via-[#0c1016]/94 to-[#0c1016]/70'
            : 'absolute inset-0 -z-20 bg-gradient-to-r from-[#050608] via-[#050608]/92 to-[#050608]/55'
        }
        aria-hidden
      />
      <div className="absolute inset-0 -z-10 bg-gradient-to-b from-black/25 via-transparent to-black/70" aria-hidden />

      <div className="mx-auto max-w-7xl">
        <Reveal when="mount" className="max-w-3xl">
          <PartnersBrandLockup
            companyName={tCommon('companyName')}
            label={t('brandAdvisorLabel')}
            size="sm"
            tone="dark"
          />
          <p className="mt-4 text-xs font-bold uppercase tracking-[0.16em] text-primary-light">{eyebrow}</p>
          <h1 className="mt-2 font-serif text-3xl font-extrabold leading-tight text-white sm:text-5xl">
            {title}
          </h1>
          <p className="mt-3 max-w-xl text-base leading-7 text-slate-200 sm:text-lg">{description}</p>
          <div className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-1">
            <PartnersTrackLink
              href={primaryCta.href}
              event="partners_hero_cta"
              eventParams={{ path: pagePath, slot: 'primary' }}
              className="group inline-flex min-h-12 items-center justify-center gap-2 rounded-lg bg-brand-gold px-4 py-2 text-sm font-semibold text-slate-950 transition-colors hover:bg-brand-gold-light"
            >
              {primaryCta.label}
              <ArrowRight className="h-4 w-4 shrink-0 motion-safe:transition-transform motion-safe:group-hover:translate-x-1" aria-hidden />
            </PartnersTrackLink>
            {jumpLink && (
              <a href={jumpLink.href} className="inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-white underline underline-offset-4">
                {jumpLink.label}<ArrowDown className="h-4 w-4" aria-hidden />
              </a>
            )}
            {secondaryCta ? (
              <PartnersTrackLink
                href={secondaryCta.href}
                event="partners_hero_cta"
                eventParams={{ path: pagePath, slot: 'secondary' }}
                className="inline-flex min-h-12 items-center justify-center px-2 text-sm font-semibold text-white/90 underline-offset-4 hover:text-white hover:underline"
              >
                {secondaryCta.label}
              </PartnersTrackLink>
            ) : null}
          </div>
        </Reveal>
      </div>
    </header>
  )
}
