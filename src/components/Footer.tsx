'use client'

import React from 'react'
import Image from 'next/image'
import { ArrowRight, ArrowUpRight, Linkedin, Youtube } from 'lucide-react'
import { useLocale, useTranslations } from 'next-intl'
import { Link } from '@/i18n/navigation'
import { CLIENT_PORTAL_URL, SOCIAL_LINKS, SSO_HOME_URL } from '@/lib/site'
import { OUTCOME_KEYS, OUTCOME_SLUGS, getCopy, getOutcome, langOf } from '@/lib/site-2027'

const companyLinks = [
  { nameKey: 'about' as const, href: '/about' as const },
  { nameKey: 'digitalFamily' as const, href: '/digital-family' as const },
  { nameKey: 'insights' as const, href: '/insights' as const },
  { nameKey: 'partners' as const, href: '/partners' as const },
  { nameKey: 'contact' as const, href: '/contact' as const },
]

const exploreLinks = [
  { nameKey: 'websites' as const, href: '/website-design' as const },
  { nameKey: 'digitalVisibility' as const, href: '/services/search-ai-visibility' as const },
  { nameKey: 'aiAutomation' as const, href: '/services/ai-agents' as const },
  { nameKey: 'aiBusinessTeam' as const, href: '/services/ai-business-team' as const },
  { nameKey: 'security' as const, href: '/services/security-risk-compliance' as const },
  { nameKey: 'industries' as const, href: '/industries' as const },
  { nameKey: 'digitalEnablement' as const, href: '/services/digital' as const },
  { nameKey: 'solutions' as const, href: '/solutions' as const },
  { nameKey: 'workshops' as const, href: '/programs/workshops' as const },
  { nameKey: 'programs' as const, href: '/services/business-advisory' as const },
  { nameKey: 'ourWork' as const, href: '/services/portfolio' as const },
]

const socialLinks = [
  {
    href: SOCIAL_LINKS.linkedin,
    labelKey: 'linkedinAria' as const,
    Icon: Linkedin,
  },
  {
    href: SOCIAL_LINKS.youtube,
    labelKey: 'youtubeAria' as const,
    Icon: Youtube,
  },
] as const

const columnLabel = 'mb-5 text-[11px] font-semibold uppercase tracking-[0.16em] text-white/60'
const columnLink = 'w-fit text-sm text-white/75 transition-colors hover:text-brand-300'
const legalLink = 'inline-flex w-fit items-center gap-1 text-xs text-white/60 transition-colors hover:text-brand-300'

const Footer = () => {
  const currentYear = new Date().getFullYear()
  const t = useTranslations('footer')
  const tCommon = useTranslations('common')
  const lang = langOf(useLocale())
  const siteCopy = getCopy(lang)
  const outcomesLabel = siteCopy.footer.outcomesLabel

  return (
    <footer data-header-tone="dark" className="s27 relative isolate overflow-hidden bg-ink-950 text-white/75">
      <div className="bg-grid pointer-events-none absolute inset-0 -z-10 opacity-40" aria-hidden />

      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <div className="grid grid-cols-1 gap-12 py-14 lg:grid-cols-12 lg:gap-10 lg:py-16">
          <div className="lg:col-span-3">
            <Link href="/" className="group inline-flex items-center gap-3">
              <Image src="/roalla-logo-2027.svg" alt="" width={40} height={36} className="h-9 w-10" />
              <span className="font-display text-xl font-bold tracking-[0.12em] text-white">
                {tCommon('companyName').toUpperCase()}
              </span>
            </Link>
            <p className="mt-5 max-w-sm text-sm leading-relaxed text-white/75">{tCommon('tagline')}</p>
            <p className="mt-4 text-[11px] font-semibold uppercase tracking-[0.18em] text-gold-400">{t('subtitle')}</p>

            <div className="mt-6 flex items-center gap-3">
              {socialLinks.map(({ href, labelKey, Icon }) => (
                <a
                  key={href}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={t(labelKey)}
                  className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-white/5 text-white/75 ring-1 ring-white/10 transition hover:bg-brand-500 hover:text-ink-950"
                >
                  <Icon className="h-5 w-5" aria-hidden />
                </a>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:col-span-9 lg:grid-cols-4 lg:gap-8">
            <div>
              <p className={columnLabel}>{outcomesLabel}</p>
              <nav className="flex flex-col gap-3" aria-label={outcomesLabel}>
                {OUTCOME_KEYS.map((key) => (
                  <Link
                    key={key}
                    href={{ pathname: '/outcomes/[slug]', params: { slug: OUTCOME_SLUGS[key] } }}
                    className={columnLink}
                  >
                    {getOutcome(lang, key).title}
                  </Link>
                ))}
              </nav>
            </div>

            <div>
              <p className={columnLabel}>{t('exploreLabel')}</p>
              <nav className="flex flex-col gap-3" aria-label={t('exploreLabel')}>
                {exploreLinks.map((link) => (
                  <Link key={link.href} href={link.href} className={columnLink}>
                    {t(link.nameKey)}
                  </Link>
                ))}
              </nav>
            </div>

            <div>
              <p className={columnLabel}>{t('companyLabel')}</p>
              <nav className="flex flex-col gap-3" aria-label={t('companyLabel')}>
                {companyLinks.map((link) => (
                  <Link key={link.href} href={link.href} className={columnLink}>
                    {t(link.nameKey)}
                  </Link>
                ))}
              </nav>
            </div>

            <div>
              <p className={columnLabel}>{t('contactLabel')}</p>
              <p className="font-display text-lg font-semibold leading-snug text-white">{siteCopy.mobileBar.prompt}</p>
              <Link
                href={{ pathname: '/contact', query: { intent: 'unsure', quick: 'outcome', conversion_source: 'footer' } }}
                className="group mt-5 inline-flex min-h-12 items-center gap-2 rounded-full bg-brand-500 px-5 py-3 text-sm font-semibold text-ink-950 transition hover:bg-brand-400"
              >
                {siteCopy.cta.button}
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" aria-hidden />
              </Link>
              <p className="mt-3 text-xs leading-relaxed text-white/60">{tCommon('ctaSubtext')}</p>
            </div>
          </div>
        </div>

        <div className="flex flex-col gap-4 border-t border-white/10 py-6 sm:flex-row sm:items-center sm:justify-between sm:gap-6">
          <p className="text-xs tracking-wide text-white/60" suppressHydrationWarning>
            {t('copyright', { year: currentYear })}
          </p>
          <div className="flex flex-wrap items-center gap-x-5 gap-y-2.5">
            <Link href="/terms" className={legalLink}>
              {t('terms')}
            </Link>
            <Link href="/privacy" className={legalLink}>
              {t('privacy')}
            </Link>
            <Link href="/ai-policy" className={legalLink}>
              {t('aiPolicy')}
            </Link>
            <a href={CLIENT_PORTAL_URL} className={legalLink} aria-label={t('clientPortalAria')}>
              {t('clientPortal')}
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden />
            </a>
            <a href={SSO_HOME_URL} className={legalLink}>
              {t('teamSignIn')}
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden />
            </a>
          </div>
        </div>
      </div>
    </footer>
  )
}

export default Footer
