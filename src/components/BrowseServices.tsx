import { useLocale, useTranslations } from 'next-intl'
import { Link, usePathname } from '@/i18n/navigation'
import { trackAnalyticsEvent } from '@/lib/analytics'
import { rememberMenuChoice, type HeaderLocation } from '@/lib/menu-attribution'

export const BROWSE_SERVICE_GROUPS = [
  {
    title: 'helpGetFound',
    featured: [
      ['digitalWebsites', '/website-design'],
      ['browseSearch', '/services/search-ai-visibility'],
      ['browseSales', '/services/customer-conversion-systems'],
    ],
    more: [['browseEvents', '/services/digital-events']],
  },
  {
    title: 'helpUseAi',
    featured: [
      ['browseAiBusinessTeam', '/services/ai-business-team'],
      ['browseAutomation', '/services/automation'],
      ['browseApps', '/services/digital-products'],
      ['browsePhones', '/services/unified-communications-contact-centres-ai-employees'],
    ],
    more: [
      ['browseFrontline', '/ai-employee'],
      ['browseAgents', '/services/ai-agents'],
    ],
  },
  {
    title: 'helpChooseTechnology',
    featured: [
      ['browseSelection', '/services/technology-advisory'],
      ['browseRenewal', '/services/critical-technology-supplier-review'],
    ],
    more: [['browsePlanning', '/services/business-advisory'], ['teamWorkshops', '/programs/workshops']],
  },
  {
    title: 'helpReduceRisk',
    featured: [
      ['helpSmallBusinessCheckup', '/services/small-business-security-privacy-checkup'],
      ['browsePrivacy', '/services/security-risk-compliance'],
      ['helpDigitalSovereignty', '/services/canadian-digital-sovereignty'],
    ],
    more: [
      ['helpCriticalSupplierReview', '/services/critical-technology-supplier-review'],
      ['helpPostQuantumReadiness', '/services/post-quantum-readiness'],
    ],
  },
] as const
const groups = BROWSE_SERVICE_GROUPS

type Group = (typeof groups)[number]
type Service = Group['featured' | 'more'][number]

export default function BrowseServices({ location, onNavigate }: { location: HeaderLocation; onNavigate: () => void }) {
  const t = useTranslations('nav')
  const locale = useLocale()
  const pathname = usePathname()
  const desktop = location === 'desktop_header'
  const sectionId = `browse-services-${location}`

  function serviceLink([label, href]: Service, group: Group) {
    return (
      <Link key={href} href={href} role={desktop ? 'menuitem' : undefined}
        aria-current={pathname === href ? 'page' : undefined}
        className={`flex items-center rounded-md px-2 font-semibold text-slate-300 hover:bg-white/5 hover:text-primary focus-visible:ring-2 focus-visible:ring-primary aria-[current=page]:text-primary ${desktop ? 'py-1.5 text-xs' : 'min-h-11 py-2 text-sm'}`}
        onClick={() => {
          const service = href.slice(href.lastIndexOf('/') + 1)
          rememberMenuChoice(service, location)
          trackAnalyticsEvent('solutions_service_click', { location, locale, group: group.title, header_choice: service, destination: href })
          onNavigate()
        }}>
        {t(label)}
      </Link>
    )
  }

  return (
    <section role="group" aria-labelledby={sectionId} className="border-t border-white/10 px-3 py-4 sm:px-5">
      <p id={sectionId} className="px-2 text-xs font-bold uppercase tracking-wider text-slate-400">{t('helpMorePathsHeading')}</p>
      <div className={desktop ? 'mt-3 grid grid-cols-4 gap-4' : 'mt-3 space-y-4'}>
        {groups.map(group => (
          <div key={group.title}>
            <p className="px-2 pb-1 text-xs font-bold text-primary">{t(group.title)}</p>
            {group.featured.map(item => serviceLink(item, group))}
            <details>
              <summary className={`cursor-pointer rounded-md px-2 font-semibold text-slate-300 underline-offset-4 hover:underline focus-visible:ring-2 focus-visible:ring-primary ${desktop ? 'py-2 text-xs' : 'min-h-11 py-3 text-sm'}`}>
                {group.title === 'helpChooseTechnology' ? t('businessAdvisoryWorkshops') : t('browseMore')}<span className="sr-only"> — {t(group.title)}</span>
              </summary>
              {group.more.map(item => serviceLink(item, group))}
            </details>
          </div>
        ))}
      </div>
    </section>
  )
}
