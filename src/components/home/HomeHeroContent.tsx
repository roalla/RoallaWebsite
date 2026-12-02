'use client'

import React, { type ComponentProps } from 'react'
import { ArrowRight } from 'lucide-react'
import { useTranslations } from 'next-intl'
import { Link } from '@/i18n/navigation'

export type HomeHeroCtaOverrides = {
  primaryLabel: string
  primaryHref: ComponentProps<typeof Link>['href']
  secondaryLabel: string
  secondaryHref: string
  eyebrow?: string
  titleLine?: string
  titleHighlight?: string
  subtitle?: string
  proofLine?: string
  tertiaryLabel?: string
  tertiaryHref?: ComponentProps<typeof Link>['href']
}

type HomeHeroContentProps = {
  ctaOverrides?: HomeHeroCtaOverrides
}

export default function HomeHeroContent({ ctaOverrides }: HomeHeroContentProps = {}) {
  const t = useTranslations('home.hero')
  const tCommon = useTranslations('common')

  return (
    <div className="container relative z-10 mx-auto px-4 pb-14 sm:px-6 sm:pb-16 lg:px-8 lg:pb-20">
      <div className="max-w-2xl lg:max-w-[39rem]">
        <p className="mb-4 text-xs font-bold uppercase tracking-[0.2em] text-cyan-200 sm:text-sm">
          {ctaOverrides?.eyebrow ?? tCommon('companyName')}
        </p>
        <h1 className="font-serif text-[2rem] font-extrabold leading-[1.06] tracking-[-0.02em] text-white sm:text-4xl lg:text-5xl xl:text-[3.5rem]">
          <span className="hero-title-line block origin-left">
            {ctaOverrides?.titleLine ?? t('titleLine')}
          </span>
          <span className="hero-soar mt-1 block origin-left text-brand-gold">
            {ctaOverrides?.titleHighlight ?? t('titleHighlight')}
          </span>
        </h1>

        <div
          className="hero-rule mt-4 h-px w-16 bg-gradient-to-r from-brand-gold via-brand-gold/80 to-transparent sm:mt-5 sm:w-20"
          aria-hidden
        />

        <p className="mt-4 max-w-2xl text-base leading-relaxed text-white/90 sm:mt-5 sm:text-lg">
          {ctaOverrides?.subtitle ?? t('subtitle')}
        </p>

        {ctaOverrides ? (
          <div className="mt-7 flex flex-col gap-3.5 sm:mt-8 sm:flex-row sm:items-center sm:gap-4">
            <Link
              href={ctaOverrides.primaryHref}
              className="inline-flex min-h-[48px] w-full items-center justify-center gap-2.5 rounded-lg bg-primary px-6 py-3.5 text-sm font-bold text-slate-950 shadow-md shadow-black/25 transition-colors hover:bg-cyan-300 sm:w-auto sm:px-7 sm:text-base"
            >
              {ctaOverrides.primaryLabel}
              <ArrowRight className="h-4 w-4" aria-hidden />
            </Link>
            <a
              href={ctaOverrides.secondaryHref}
              className="inline-flex min-h-[48px] w-full items-center justify-center gap-2.5 rounded-lg border border-white/60 bg-white/[0.04] px-6 py-3.5 text-sm font-semibold text-white transition-colors hover:border-white hover:bg-white/10 sm:w-auto sm:px-7 sm:text-base"
            >
              {ctaOverrides.secondaryLabel}
              <ArrowRight className="h-4 w-4" aria-hidden />
            </a>
          </div>
        ) : (
          <div className="mt-7 flex flex-col gap-4 sm:mt-8 sm:flex-row sm:items-center sm:gap-6">
            <Link
              href="/contact"
              className="inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-lg bg-brand-gold px-6 py-3.5 text-sm font-semibold text-slate-950 shadow-md shadow-black/25 transition-colors hover:bg-brand-gold-light sm:w-auto sm:px-8 sm:text-base"
            >
              {t('primaryCta')}
            </Link>
            <a
              href="#choose-your-situation"
              className="inline-flex items-center justify-center text-sm font-semibold text-white/85 underline-offset-4 transition-colors hover:text-white hover:underline sm:justify-start"
            >
              {t('secondaryCta')}
            </a>
          </div>
        )}

        <p className="mt-5 text-xs font-medium tracking-wide text-white/75 sm:text-sm">{ctaOverrides?.proofLine ?? t('proofLine')}</p>
        {ctaOverrides?.tertiaryLabel && ctaOverrides.tertiaryHref && (
          <p className="mt-3 text-sm text-white/75">
            <Link href={ctaOverrides.tertiaryHref} className="font-semibold text-cyan-200 underline decoration-cyan-200/50 underline-offset-4 transition hover:text-white">
              {ctaOverrides.tertiaryLabel}
            </Link>
          </p>
        )}
      </div>
    </div>
  )
}
