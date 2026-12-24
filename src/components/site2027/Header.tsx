'use client'

import { useCallback, useEffect, useRef, useState, type ComponentProps } from 'react'
import { useLocale, useTranslations } from 'next-intl'
import {
  ArrowRight,
  BookOpen,
  Building2,
  ChevronDown,
  ClipboardList,
  Compass,
  Flag,
  Handshake,
  HelpCircle,
  Info,
  Layers,
  Lightbulb,
  LogIn,
  Mail,
  Menu,
  Rocket,
  Scale,
  ShieldCheck,
  TrendingUp,
  Workflow,
  X,
  type LucideIcon,
} from 'lucide-react'
import { Link, usePathname } from '@/i18n/navigation'
import { CLIENT_PORTAL_URL } from '@/lib/site'
import { LOCALE_SWITCH_EVENT } from '@/lib/customer-conversion'
import { trackAnalyticsEvent } from '@/lib/analytics'
import { headerStartsOverDark, observeHeaderTone } from '@/lib/header-tone'
import { rememberMenuChoice, type HeaderLocation } from '@/lib/menu-attribution'
import { BROWSE_SERVICE_GROUPS } from '@/components/BrowseServices'
import { OUTCOME_SLUGS, getCopy, getOutcome, langOf, type OutcomeKey } from '@/lib/site-2027'
import { cx } from './cx'

type Href = ComponentProps<typeof Link>['href']
type NavLink = { label: string; href: Href; description: string; icon: LucideIcon }
type ServiceGroup = { id: string; title: string; links: { label: string; href: Href; slug: string }[] }
type MenuItem = {
  id: string
  label: string
  links: NavLink[]
  groups?: ServiceGroup[]
  feature?: { eyebrow: string; title: string; body: string; href: Href; cta: string }
  footer?: { label: string; href: Href }
}
type NavItem = { id: string; label: string; href: Href; wideOnly?: boolean } | MenuItem

const PROMO_ROUTES = ['/website-design', '/services/digital-events', '/services/portfolio']

function trackServiceChoice(location: HeaderLocation, locale: string, group: string, slug: string, href: Href) {
  rememberMenuChoice(slug, location)
  trackAnalyticsEvent('solutions_service_click', { location, locale, group, header_choice: slug, destination: String(href) })
}

const OUTCOME_ICONS: Record<OutcomeKey, LucideIcon> = {
  customers: TrendingUp,
  workflow: Workflow,
  choose: Layers,
  risk: ShieldCheck,
  providers: Rocket,
}

export type ContentCounts = { insights: number; guides: number; useCases: number }

function useNavItems(counts: ContentCounts): NavItem[] {
  const lang = langOf(useLocale())
  const t = getCopy(lang).nav
  const tn = useTranslations('nav')
  const serviceGroups: ServiceGroup[] = BROWSE_SERVICE_GROUPS.map((group) => ({
    id: group.title,
    title: tn(group.title),
    links: [...group.featured, ...group.more].map(([key, href]) => ({
      label: tn(key),
      href,
      slug: href.slice(href.lastIndexOf('/') + 1),
    })),
  }))
  const outcomeLinks: NavLink[] = (Object.keys(OUTCOME_SLUGS) as OutcomeKey[]).map((key) => ({
    label: getOutcome(lang, key).title,
    description: getOutcome(lang, key).navDescription,
    href: { pathname: '/outcomes/[slug]', params: { slug: OUTCOME_SLUGS[key] } },
    icon: OUTCOME_ICONS[key],
  }))
  const guides = counts.guides
  return [
    {
      id: 'outcomes',
      label: t.outcomes,
      links: [...outcomeLinks, { label: t.solutionsLink, description: t.solutionsDesc, href: '/solutions', icon: Compass }],
      feature: { eyebrow: t.featuredService, title: t.aiTeamTitle, body: t.aiTeamBody, href: '/services/ai-business-team', cta: t.explore },
      footer: { label: t.assessmentFooter, href: '/assessment' },
    },
    {
      id: 'services',
      label: tn('services'),
      links: [],
      groups: serviceGroups,
      footer: { label: t.allServices, href: '/services' },
    },
    { id: 'approach', label: t.approach, href: { pathname: '/', hash: 'approach' }, wideOnly: true },
    {
      id: 'insights',
      label: t.insights,
      links: [
        { label: t.allInsights, description: t.allInsightsDesc(counts.insights), href: '/insights', icon: BookOpen },
        { label: t.useCases, description: t.useCasesDesc(counts.useCases), href: '/use-cases', icon: Lightbulb },
        { label: t.assessment, description: t.assessmentDesc, href: '/assessment', icon: ClipboardList },
        { label: t.faq, description: t.faqDesc, href: '/faq', icon: HelpCircle },
      ],
      feature: { eyebrow: t.execEyebrow, title: t.execTitle, body: t.execBody(guides), href: '/executive-insights', cta: t.execCta(guides) },
      footer: {
        label: t.popularGuide,
        href: { pathname: '/insights/[slug]', params: { slug: 'build-buy-or-integrate-technology' } },
      },
    },
    {
      id: 'partners',
      label: t.partners,
      links: [
        { label: t.partnersLink, description: t.partnersDesc, href: '/partners', icon: Handshake },
        { label: t.independenceLink, description: t.independenceDesc, href: '/partners/evaluation-standard', icon: Scale },
        { label: t.providersLink, description: t.providersDesc, href: '/providers', icon: Rocket },
      ],
    },
    {
      id: 'about',
      label: t.about,
      links: [
        { label: t.aboutLink, description: t.aboutDesc, href: '/about', icon: Info },
        { label: t.industriesLink, description: t.industriesDesc, href: '/industries', icon: Building2 },
        { label: t.contactLink, description: t.contactDesc, href: '/contact', icon: Mail },
      ],
    },
  ]
}

function MegaPanel({ item, onNavigate }: { item: MenuItem; onNavigate: () => void }) {
  const locale = useLocale()
  return (
    <div
      className={cx(
        'animate-panel-in overflow-hidden rounded-3xl bg-white text-ink-900 shadow-2xl shadow-ink-900/20 ring-1 ring-ink-900/5',
        item.groups ? 'pointer-events-auto w-full max-w-[60rem]' : item.feature ? 'pointer-events-auto w-full max-w-[52rem]' : 'w-[34rem]',
      )}
    >
      {item.groups && (
        <div className="grid grid-cols-4 gap-6 p-7">
          {item.groups.map((group) => (
            <div key={group.id} role="group" aria-labelledby={`s27-services-${group.id}`}>
              <p id={`s27-services-${group.id}`} className="text-xs font-semibold uppercase tracking-[0.14em] text-brand-700">
                {group.title}
              </p>
              <ul className="mt-3 space-y-0.5">
                {group.links.map((link) => (
                  <li key={link.slug}>
                    <Link
                      href={link.href}
                      onClick={() => {
                        trackServiceChoice('desktop_header', locale, group.id, link.slug, link.href)
                        onNavigate()
                      }}
                      className="-mx-2 block rounded-lg px-2 py-1.5 text-sm text-ink-800 transition hover:bg-brand-50 hover:text-ink-950 focus-visible:bg-brand-50 focus-visible:outline-none"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      )}
      {item.links.length > 0 && (
      <div className={cx('grid', item.feature && 'grid-cols-[1fr_15rem]')}>
        <ul className={cx('grid gap-1 p-4', item.feature && 'grid-cols-2')}>
          {item.links.map((link) => (
            <li key={link.label}>
              <Link
                href={link.href}
                onClick={onNavigate}
                className="group flex gap-3 rounded-2xl p-3 transition hover:bg-brand-50 focus-visible:bg-brand-50 focus-visible:outline-none"
              >
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-brand-50 text-brand-700 transition group-hover:bg-brand-500 group-hover:text-ink-950">
                  <link.icon className="h-5 w-5" aria-hidden />
                </span>
                <span>
                  <span className="block text-sm font-semibold">{link.label}</span>
                  <span className="mt-0.5 block text-xs leading-relaxed text-ink-900/65">{link.description}</span>
                </span>
              </Link>
            </li>
          ))}
        </ul>
        {item.feature && (
          <Link
            href={item.feature.href}
            onClick={onNavigate}
            className="bg-aurora group m-3 flex flex-col justify-between rounded-2xl p-5 text-white"
          >
            <span>
              <span className="text-xs font-semibold uppercase tracking-[0.16em] text-gold-400">{item.feature.eyebrow}</span>
              <span className="mt-2 block font-display text-xl font-semibold">{item.feature.title}</span>
              <span className="mt-2 block text-sm leading-relaxed text-white/75">{item.feature.body}</span>
            </span>
            <span className="mt-6 inline-flex items-center gap-1.5 text-sm font-semibold text-brand-300">
              {item.feature.cta} <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" aria-hidden />
            </span>
          </Link>
        )}
      </div>
      )}
      {item.footer && (
        <Link
          href={item.footer.href}
          onClick={onNavigate}
          className="flex items-center justify-between border-t border-ink-900/5 bg-ink-900/[0.02] px-7 py-4 text-sm font-semibold text-brand-700 hover:bg-brand-50"
        >
          {item.footer.label} <ArrowRight className="h-4 w-4" aria-hidden />
        </Link>
      )}
    </div>
  )
}

function LanguageToggle({ light, onSelect }: { light: boolean; onSelect: (locale: 'en' | 'fr') => void }) {
  const locale = useLocale()
  const t = getCopy(langOf(locale)).nav
  const options = [
    { code: 'en' as const, short: 'EN', label: 'English' },
    { code: 'fr' as const, short: 'FR', label: 'Français' },
  ]
  return (
    <div
      role="group"
      aria-label={t.language}
      className={cx(
        'inline-flex items-center rounded-full p-0.5 text-xs font-semibold ring-1',
        light ? 'ring-white/25' : 'ring-ink-900/10',
      )}
    >
      {options.map((option) => {
        const active = locale === option.code
        return (
          <button
            key={option.code}
            type="button"
            lang={option.code}
            aria-label={`${option.short}, ${option.label}`}
            aria-pressed={active}
            onClick={() => !active && onSelect(option.code)}
            className={cx(
              'rounded-full px-2.5 py-1.5 transition-colors',
              active
                ? light
                  ? 'bg-white text-ink-950'
                  : 'bg-ink-900 text-white'
                : light
                  ? 'text-white/85 hover:text-white'
                  : 'text-ink-800 hover:bg-ink-900/5',
            )}
          >
            {option.short}
          </button>
        )
      })}
    </div>
  )
}

export default function Header({ counts }: { counts: ContentCounts }) {
  const pathname = usePathname() ?? '/'
  const locale = useLocale()
  const t = getCopy(langOf(locale)).nav
  const navItems = useNavItems(counts)
  const [scrolled, setScrolled] = useState(false)
  const [overDark, setOverDark] = useState(() => headerStartsOverDark(pathname))
  const [mobileOpen, setMobileOpen] = useState(false)
  const [openMenu, setOpenMenu] = useState<string | null>(null)
  const [mobileSection, setMobileSection] = useState<string | null>(null)
  const closeTimer = useRef<ReturnType<typeof setTimeout> | null>(null)
  const navRef = useRef<HTMLElement>(null)
  const menuButtonRef = useRef<HTMLButtonElement>(null)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [pathname])

  useEffect(() => observeHeaderTone(setOverDark, pathname), [pathname])

  useEffect(() => {
    setOpenMenu(null)
    setMobileOpen(false)
  }, [pathname])

  useEffect(() => {
    if (!openMenu) return
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpenMenu(null)
    const onClick = (e: MouseEvent) => {
      if (navRef.current && !navRef.current.contains(e.target as Node)) setOpenMenu(null)
    }
    document.addEventListener('keydown', onKey)
    document.addEventListener('mousedown', onClick)
    return () => {
      document.removeEventListener('keydown', onKey)
      document.removeEventListener('mousedown', onClick)
    }
  }, [openMenu])

  useEffect(() => {
    if (!mobileOpen) return
    document.body.style.overflow = 'hidden'
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== 'Escape') return
      setMobileOpen(false)
      menuButtonRef.current?.focus()
    }
    document.addEventListener('keydown', onKey)
    return () => {
      document.body.style.overflow = ''
      document.removeEventListener('keydown', onKey)
    }
  }, [mobileOpen])

  const handleLocaleSelect = useCallback(
    (newLocale: 'en' | 'fr') => {
      const segment = pathname === '/' ? '' : pathname.startsWith('/') ? pathname : `/${pathname}`
      const { search, hash } = window.location
      const destination = `/${newLocale}${segment}${search}${hash}`
      if (newLocale !== locale) {
        window.dispatchEvent(new CustomEvent(LOCALE_SWITCH_EVENT, { detail: destination }))
      }
      window.location.href = destination
    },
    [locale, pathname],
  )

  const open = (id: string) => {
    if (closeTimer.current) clearTimeout(closeTimer.current)
    setOpenMenu((current) => {
      if (current !== id) trackAnalyticsEvent('nav_menu_open', { menu: id })
      return id
    })
  }
  const scheduleClose = () => {
    closeTimer.current = setTimeout(() => setOpenMenu(null), 150)
  }

  const solid = !overDark || mobileOpen || openMenu !== null
  const light = !solid
  const shell = solid
    ? 'bg-white/95 shadow-sm backdrop-blur border-ink-900/5'
    : scrolled
      ? 'bg-ink-950/80 backdrop-blur border-white/10'
      : 'bg-transparent border-transparent'
  const linkIdle = light ? 'text-white/85 hover:bg-white/10 hover:text-white' : 'text-ink-800 hover:bg-ink-900/5'
  const ctaHref: Href = pathname === '/' ? { pathname: '/', hash: 'contact' } : '/contact'
  const showPromo = PROMO_ROUTES.includes(pathname)

  return (
    <header
      role="banner"
      data-header-over-dark={light ? 'true' : 'false'}
      className={cx(
        's27 fixed inset-x-0 top-0 z-40 border-b pt-[env(safe-area-inset-top)] transition-[background-color,box-shadow,border-color] duration-300',
        shell,
      )}
    >
      <a href="#main-content" className="skip-link">
        {t.skip}
      </a>
      <div className="relative mx-auto flex h-16 max-w-7xl items-center justify-between gap-3 px-5 lg:px-8 xl:h-20">
        <Link href="/" className="flex shrink-0 items-center gap-2.5" aria-label={t.home}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/roalla-logo-2027.svg" alt="" width={36} height={32} className="h-8 w-9" />
          <span className={cx('font-display text-lg font-bold tracking-[0.12em]', light ? 'text-white' : 'text-ink-900')}>
            ROALLA
          </span>
        </Link>

        <nav ref={navRef} aria-label={t.mainNav} className="hidden items-center gap-0.5 lg:flex">
          {navItems.map((item) =>
            'links' in item ? (
              <div
                key={item.id}
                className={cx(!item.feature && !item.groups && 'relative')}
                onMouseEnter={() => open(item.id)}
                onMouseLeave={scheduleClose}
                onBlur={(e) => {
                  if (!e.currentTarget.contains(e.relatedTarget as Node | null)) setOpenMenu(null)
                }}
              >
                <button
                  type="button"
                  aria-expanded={openMenu === item.id}
                  onClick={() => (openMenu === item.id ? setOpenMenu(null) : open(item.id))}
                  className={cx(
                    'inline-flex items-center gap-1 whitespace-nowrap rounded-full px-3 py-2 text-sm font-medium transition-colors xl:px-4',
                    linkIdle,
                    openMenu === item.id && (light ? 'bg-white/10' : 'bg-ink-900/5'),
                  )}
                >
                  {item.label}
                  <ChevronDown
                    className={cx('h-4 w-4 transition-transform', openMenu === item.id && 'rotate-180')}
                    aria-hidden
                  />
                </button>
                {openMenu === item.id && (
                  <div
                    className={cx(
                      'absolute top-full pt-3',
                      item.feature || item.groups ? 'pointer-events-none inset-x-5 flex justify-center lg:inset-x-8' : 'left-0',
                    )}
                  >
                    <MegaPanel item={item} onNavigate={() => setOpenMenu(null)} />
                  </div>
                )}
              </div>
            ) : (
              <Link
                key={item.id}
                href={item.href}
                className={cx(
                  'whitespace-nowrap rounded-full px-3 py-2 text-sm font-medium transition-colors xl:px-4',
                  item.wideOnly && 'hidden xl:inline-block',
                  linkIdle,
                )}
              >
                {item.label}
              </Link>
            ),
          )}
        </nav>

        <div className="flex items-center gap-2">
          {showPromo && (
            <Link
              href="/website-package"
              className={cx(
                'hidden items-center gap-1.5 rounded-full px-3 py-2 text-sm font-semibold ring-1 transition-colors xl:inline-flex',
                light ? 'text-brand-300 ring-brand-300/40 hover:bg-white/10' : 'text-brand-700 ring-brand-500/40 hover:bg-brand-50',
              )}
            >
              <Flag className="h-4 w-4" aria-hidden />
              {t.websitePackages}
            </Link>
          )}
          <a
            href={CLIENT_PORTAL_URL}
            className={cx(
              'hidden items-center gap-1.5 rounded-full px-3 py-2 text-sm font-medium transition-colors xl:inline-flex',
              linkIdle,
            )}
          >
            <LogIn className="h-4 w-4" aria-hidden />
            {t.clientPortal}
          </a>
          <LanguageToggle light={light} onSelect={handleLocaleSelect} />
          <Link
            href={ctaHref}
            className={cx(
              'hidden whitespace-nowrap rounded-full px-5 py-2.5 text-sm font-semibold transition sm:inline-flex',
              solid ? 'bg-brand-500 text-ink-950 hover:bg-brand-400' : 'bg-white text-ink-950 hover:bg-brand-50',
            )}
          >
            {t.cta}
          </Link>
          <button
            ref={menuButtonRef}
            type="button"
            onClick={() => setMobileOpen((v) => !v)}
            aria-expanded={mobileOpen}
            aria-controls="s27-mobile-nav"
            aria-label={mobileOpen ? t.closeMenu : t.openMenu}
            className={cx(
              'inline-flex h-11 w-11 items-center justify-center rounded-full lg:hidden',
              light ? 'text-white hover:bg-white/10' : 'text-ink-900 hover:bg-ink-900/5',
            )}
          >
            {mobileOpen ? <X className="h-5 w-5" aria-hidden /> : <Menu className="h-5 w-5" aria-hidden />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <nav
          id="s27-mobile-nav"
          aria-label={t.mobileNav}
          className="animate-panel-in max-h-[calc(100dvh-4rem)] overflow-y-auto border-t border-ink-900/5 bg-white px-5 pb-6 pt-2 lg:hidden"
        >
          {navItems.map((item) =>
            'links' in item ? (
              <div key={item.id} className="border-b border-ink-900/5">
                <button
                  type="button"
                  aria-expanded={mobileSection === item.id}
                  onClick={() => setMobileSection(mobileSection === item.id ? null : item.id)}
                  className="flex w-full items-center justify-between py-4 text-base font-medium text-ink-900"
                >
                  {item.label}
                  <ChevronDown
                    className={cx('h-5 w-5 transition-transform', mobileSection === item.id && 'rotate-180')}
                    aria-hidden
                  />
                </button>
                {mobileSection === item.id && item.groups && (
                  <div className="space-y-4 pb-4">
                    {item.groups.map((group) => (
                      <div key={group.id} role="group" aria-labelledby={`s27-m-services-${group.id}`}>
                        <p id={`s27-m-services-${group.id}`} className="px-2 text-xs font-semibold uppercase tracking-[0.14em] text-brand-700">
                          {group.title}
                        </p>
                        <ul className="mt-1">
                          {group.links.map((link) => (
                            <li key={link.slug}>
                              <Link
                                href={link.href}
                                onClick={() => {
                                  trackServiceChoice('mobile_header', locale, group.id, link.slug, link.href)
                                  setMobileOpen(false)
                                }}
                                className="block rounded-xl px-2 py-2.5 text-sm text-ink-800 hover:bg-brand-50"
                              >
                                {link.label}
                              </Link>
                            </li>
                          ))}
                        </ul>
                      </div>
                    ))}
                    {item.footer && (
                      <Link
                        href={item.footer.href}
                        onClick={() => setMobileOpen(false)}
                        className="flex items-center justify-between rounded-xl bg-ink-900 px-4 py-3 text-sm font-semibold text-white"
                      >
                        {item.footer.label} <ArrowRight className="h-4 w-4" aria-hidden />
                      </Link>
                    )}
                  </div>
                )}
                {mobileSection === item.id && !item.groups && (
                  <ul className="pb-3">
                    {item.links.map((link) => (
                      <li key={link.label}>
                        <Link
                          href={link.href}
                          onClick={() => setMobileOpen(false)}
                          className="flex items-center gap-3 rounded-xl px-2 py-2.5 text-sm text-ink-800 hover:bg-brand-50"
                        >
                          <link.icon className="h-5 w-5 text-brand-700" aria-hidden />
                          {link.label}
                        </Link>
                      </li>
                    ))}
                    {item.feature && (
                      <li>
                        <Link
                          href={item.feature.href}
                          onClick={() => setMobileOpen(false)}
                          className="mt-2 flex items-center justify-between rounded-xl bg-ink-900 px-4 py-3 text-sm font-semibold text-white"
                        >
                          {item.feature.title} <ArrowRight className="h-4 w-4" aria-hidden />
                        </Link>
                      </li>
                    )}
                  </ul>
                )}
              </div>
            ) : (
              <Link
                key={item.id}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className="block border-b border-ink-900/5 py-4 text-base font-medium text-ink-900"
              >
                {item.label}
              </Link>
            ),
          )}
          {showPromo && (
            <Link
              href="/website-package"
              onClick={() => setMobileOpen(false)}
              className="flex items-center gap-2 border-b border-ink-900/5 py-4 text-base font-medium text-brand-700"
            >
              <Flag className="h-5 w-5" aria-hidden />
              {t.websitePackages}
            </Link>
          )}
          <a
            href={CLIENT_PORTAL_URL}
            className="flex items-center gap-2 border-b border-ink-900/5 py-4 text-base font-medium text-ink-900"
          >
            <LogIn className="h-5 w-5 text-brand-700" aria-hidden />
            {t.clientPortal}
          </a>
          <Link
            href={ctaHref}
            onClick={() => setMobileOpen(false)}
            className="mt-5 flex justify-center rounded-full bg-brand-500 py-3 font-semibold text-ink-950"
          >
            {t.cta}
          </Link>
        </nav>
      )}
    </header>
  )
}
