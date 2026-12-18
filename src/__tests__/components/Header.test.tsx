import React from 'react'
import { render, screen, fireEvent, within, act } from '@testing-library/react'
import Header from '@/components/Header'

const mockPathname = jest.fn(() => '/')

jest.mock('next/navigation', () => ({
  usePathname: () => mockPathname(),
}))

jest.mock('next-intl', () => ({
  useTranslations: () => (key: string) => key,
  useLocale: () => 'en',
}))

jest.mock('@/i18n/navigation', () => ({
  Link: ({
    children,
    href,
    ...props
  }: {
    children: React.ReactNode
    href:
      | string
      | {
          pathname: string
          hash?: string
          params?: Record<string, string>
          query?: Record<string, string>
        }
  }) => {
    const resolvedHref =
      typeof href === 'string'
        ? href
        : `${Object.entries(href.params ?? {}).reduce(
            (path, [key, value]) => path.replace(`[${key}]`, value),
            href.pathname,
          )}${
            href.query
              ? `?${new URLSearchParams(href.query).toString()}`
              : ''
          }${href.hash ? `#${href.hash}` : ''}`
    return (
      <a href={resolvedHref} {...props}>
        {children}
      </a>
    )
  },
  usePathname: () => mockPathname(),
}))

jest.mock('next/image', () => ({
  __esModule: true,
  default: ({ alt, src, width, height }: { alt: string; src: string; width: number; height: number }) => (
    <img alt={alt} src={src} width={width} height={height} />
  ),
}))

jest.mock('@/components/ScheduleButton', () => ({
  __esModule: true,
  default: () => <a href="/contact">scheduleConsultationDigital</a>,
}))

describe('Header', () => {
  beforeEach(() => {
    mockPathname.mockReturnValue('/')
  })

  it('renders skip link to main content', () => {
    render(<Header />)
    const skip = screen.getByText('skipToContent')
    expect(skip).toBeInTheDocument()
    expect(skip).toHaveAttribute('href', '#main-content')
  })

  it('renders mobile menu button with accessible label', () => {
    render(<Header />)
    const menuButton = screen.getByRole('button', { name: 'openMenu' })
    expect(menuButton).toBeInTheDocument()
  })

  it('renders schedule CTA link', () => {
    render(<Header />)
    expect(screen.getByRole('link', { name: /scheduleConsultationDigital/i })).toBeInTheDocument()
  })

  it('renders Client Portal link to portal.roalla.com', () => {
    render(<Header />)
    const portalLinks = screen.getAllByRole('link', { name: 'clientPortalAria' })
    expect(portalLinks.length).toBeGreaterThan(0)
    portalLinks.forEach((link) => {
      expect(link).toHaveAttribute('href', 'https://portal.roalla.com')
    })
    const desktopPortal = portalLinks.find((link) => link.getAttribute('title') === 'clientPortal')
    expect(desktopPortal).toBeTruthy()
    expect(desktopPortal).toHaveAttribute('title', 'clientPortal')
  })

  it('renders the five featured insights under digital enablement, advisory, and other', () => {
    render(<Header />)
    fireEvent.click(screen.getByRole('button', { name: 'resources' }))
    expect(screen.getByRole('menuitem', { name: /networking-roi-solopreneurs-small-business\.title/ })).toHaveAttribute(
      'href',
      '/insights/networking-roi-solopreneurs-small-business',
    )
    expect(screen.getByRole('menuitem', { name: /professional-email-avoid-spam-phishing\.title/ })).toHaveAttribute(
      'href',
      '/insights/professional-email-avoid-spam-phishing',
    )
    expect(screen.getByRole('menuitem', { name: /search-and-ai-visibility\.title/ })).toHaveAttribute(
      'href',
      '/insights/search-and-ai-visibility',
    )
    expect(screen.getByRole('menuitem', { name: /fractional-coo\.title/ })).toHaveAttribute(
      'href',
      '/insights/fractional-coo',
    )
    expect(screen.getByRole('menuitem', { name: /strategic-planning\.title/ })).toHaveAttribute(
      'href',
      '/insights/strategic-planning',
    )
    expect(screen.queryByRole('menuitem', { name: /smb-digitization-benefits\.title/ })).not.toBeInTheDocument()
    expect(screen.queryByRole('menuitem', { name: /process-optimization\.title/ })).not.toBeInTheDocument()
    expect(screen.getByRole('menuitem', { name: /resourcesUseCases/ })).toHaveAttribute('href', '/use-cases')
    expect(screen.getByRole('menuitem', { name: /resourcesAll/ })).toHaveAttribute('href', '/insights')
  })

  it('uses the insight slugs chosen in the hub', () => {
    render(
      <Header
        featuredInsightSlugs={[
          'process-optimization',
          'smb-digital-growth',
          'how-ai-systems-understand-websites',
          'structured-data-for-small-business',
          'professional-email-avoid-spam-phishing',
        ]}
      />,
    )
    fireEvent.click(screen.getByRole('button', { name: 'resources' }))
    expect(screen.getByRole('menuitem', { name: /process-optimization\.title/ })).toHaveAttribute(
      'href',
      '/insights/process-optimization',
    )
    expect(screen.queryByRole('menuitem', { name: /fractional-coo\.title/ })).not.toBeInTheDocument()
    expect(screen.getByRole('menuitem', { name: /resourcesUseCases/ })).toBeInTheDocument()
  })

  it('renders How We Help around the four homepage outcomes', () => {
    render(<Header />)
    const digitalButton = screen.getByRole('button', { name: 'digitalEnablement' })
    expect(digitalButton).toBeInTheDocument()
    fireEvent.click(digitalButton)
    expect(screen.getByRole('menuitem', { name: /helpGetFound/i })).toHaveAttribute('href', '/solutions/need/growth-visibility')
    expect(screen.getByRole('menuitem', { name: /helpUseAi/i })).toHaveAttribute('href', '/solutions/need/automation-ai')
    expect(screen.getByRole('menuitem', { name: /helpChooseTechnology/i })).toHaveAttribute('href', '/services/technology-advisory')
    expect(screen.getByRole('menuitem', { name: /helpReduceRisk/i })).toHaveAttribute('href', '/services/business-technology-risk')
    expect(screen.queryByRole('menuitem', { name: /helpBuildDigital/i })).not.toBeInTheDocument()
    expect(screen.queryByRole('menuitem', { name: /helpPlanExecution/i })).not.toBeInTheDocument()
  })

  it('renders one accessible Ecosystem dropdown with the approved destinations', () => {
    render(<Header />)
    const ecosystemButton = screen.getByRole('button', { name: 'ecosystem' })
    expect(ecosystemButton).toHaveAttribute('aria-haspopup', 'menu')
    fireEvent.click(ecosystemButton)

    const menu = screen.getByRole('menu', { name: 'ecosystem' })
    expect(within(menu).getAllByRole('menuitem')).toHaveLength(7)
    expect(within(menu).getByRole('menuitem', { name: /ecosystemOverview/i })).toHaveAttribute('href', '/partners')
    expect(within(menu).getByRole('menuitem', { name: /ecosystemCommercialization/i })).toHaveAttribute('href', '/partners/commercialization')
    expect(within(menu).getByRole('menuitem', { name: /ecosystemTechnologyProviders/i })).toHaveAttribute('href', '/partners/technology-providers')
    expect(within(menu).getByRole('menuitem', { name: /ecosystemDeliveryPlatforms/i })).toHaveAttribute('href', '/partners/delivery-platforms')
    expect(within(menu).getByRole('menuitem', { name: /ecosystemStrategicRelationships/i })).toHaveAttribute('href', '/partners/strategic-relationships')
    expect(within(menu).getByRole('menuitem', { name: /ecosystemEvaluation/i })).toHaveAttribute('href', '/partners/evaluation-standard')
    expect(within(menu).getByRole('menuitem', { name: /ecosystemTransparency/i })).toHaveAttribute('href', '/partners/compensation')
  })

  it('renders a top-level Industry dropdown with featured hubs only', () => {
    render(<Header />)
    const industryButton = screen.getByRole('button', { name: 'industry' })
    expect(industryButton).toHaveAttribute('aria-haspopup', 'menu')
    fireEvent.click(industryButton)

    const menu = screen.getByRole('menu', { name: 'industry' })
    expect(within(menu).getByText('industryMenuLabel')).toBeInTheDocument()
    expect(within(menu).getByRole('menuitem', { name: 'IT & Managed Services' })).toHaveAttribute(
      'href',
      '/industries/it-msp',
    )
    expect(within(menu).getByRole('menuitem', { name: 'Legal' })).toHaveAttribute(
      'href',
      '/industries/legal',
      '/industries/retail',
    )
    expect(within(menu).queryByRole('menuitem', { name: 'Warehouses' })).not.toBeInTheDocument()
    expect(within(menu).getByRole('menuitem', { name: 'industryBrowseAll' })).toHaveAttribute(
      'href',
      '/industries',
    )
    expect(within(menu).getAllByRole('menuitem')).toHaveLength(10)
  })

  it('exposes featured Industry destinations in the mobile navigation', () => {
    render(<Header />)
    fireEvent.click(screen.getByRole('button', { name: 'openMenu' }))
    const mobileToggle = screen.getAllByRole('button', { name: 'industry' }).find((button) =>
      button.getAttribute('aria-controls')?.includes('mobile'),
    )
    expect(mobileToggle).toBeTruthy()
    fireEvent.click(mobileToggle!)
    expect(screen.getByRole('link', { name: 'IT & Managed Services' })).toHaveAttribute(
      'href',
      '/industries/it-msp',
    )
    expect(screen.queryByRole('link', { name: 'Warehouses' })).not.toBeInTheDocument()
    expect(screen.getByRole('link', { name: 'industryBrowseAll' })).toHaveAttribute(
      'href',
      '/industries',
    )
  })

  it('keeps business outcomes and supporting service paths clearly exposed', () => {
    render(<Header />)
    expect(screen.queryByRole('button', { name: 'Solutions by Need' })).not.toBeInTheDocument()
    fireEvent.click(screen.getByRole('button', { name: 'digitalEnablement' }))

    const menu = screen.getByRole('menu', { name: 'digitalEnablement' })
    expect(within(menu).getByText('helpNeedsHeading')).toBeInTheDocument()
    expect(within(menu).getByText('browseOutcomes')).toBeInTheDocument()
    expect(within(menu).getByRole('menuitem', { name: /browseOutcomesCta/i })).toHaveAttribute(
      'href',
      '/solutions',
    )
    expect(within(menu).getByRole('menuitem', { name: /browseApps/i })).toHaveAttribute(
      'href',
      '/services/digital-products',
    )
    expect(within(menu).getByRole('menuitem', { name: /browsePrivacy/i })).toHaveAttribute(
      'href',
      '/services/security-risk-compliance',
    )
    expect(within(menu).getByRole('menuitem', { name: /resourcesAssessment/i })).toHaveAttribute(
      'href',
      '/assessment',
    )
    expect(within(menu).getByRole('menuitem', { name: 'browseSales' })).toHaveAttribute('href', '/services/customer-conversion-systems')
  })

  it('groups explore capabilities under the four homepage outcomes', () => {
    render(<Header />)
    fireEvent.click(screen.getByRole('button', { name: 'digitalEnablement' }))

    const menu = screen.getByRole('menu', { name: 'digitalEnablement' })
    const capabilities = within(menu).getByRole('group', { name: 'helpMorePathsHeading' })
    ;[
      'helpGetFound',
      'helpUseAi',
      'helpChooseTechnology',
      'helpReduceRisk',
    ].forEach((heading) => {
      expect(within(capabilities).getByText(heading)).toBeInTheDocument()
    })
    expect(within(capabilities).queryByText('helpGroupExperience')).not.toBeInTheDocument()
    expect(within(capabilities).queryByText('helpGroupOngoing')).not.toBeInTheDocument()

    capabilities.querySelectorAll('summary').forEach(summary => fireEvent.click(summary))
    const expectedLinks: [RegExp, string][] = [
      [/browseSearch/i, '/services/search-ai-visibility'],
      [/browsePhones/i, '/services/unified-communications-contact-centres-ai-employees'],
      [/browseSales/i, '/services/customer-conversion-systems'],
      [/digitalWebsites/i, '/website-design'],
      [/browseApps/i, '/services/digital-products'],
      [/browseEvents/i, '/services/digital-events'],
      [/browseFrontline/i, '/ai-employee'],
      [/browseAgents/i, '/services/ai-agents'],
      [/browseAiBusinessTeam/i, '/services/ai-business-team'],
      [/browseAutomation/i, '/services/automation'],
      [/browsePlanning/i, '/services/business-advisory'],
      [/teamWorkshops/i, '/programs/workshops'],
      [/browseRenewal/i, '/services/critical-technology-supplier-review'],
      [/browseSelection/i, '/services/technology-advisory'],
      [/helpSmallBusinessCheckup/i, '/services/small-business-security-privacy-checkup'],
      [/browsePrivacy/i, '/services/security-risk-compliance'],
      [/helpDigitalSovereignty/i, '/services/canadian-digital-sovereignty'],
      [/helpPostQuantumReadiness/i, '/services/post-quantum-readiness'],
      [/helpCriticalSupplierReview/i, '/services/critical-technology-supplier-review'],
    ]
    expectedLinks.forEach(([name, href]) => {
      expect(within(capabilities).getByRole('menuitem', { name })).toHaveAttribute('href', href)
    })
    expect(within(capabilities).getAllByRole('menuitem')).toHaveLength(expectedLinks.length)
    expect(within(menu).queryByRole('menuitem', { name: /helpDevelopTeam/i })).not.toBeInTheDocument()
    expect(within(menu).getByRole('menuitem', { name: /browseOutcomesCta/i })).toHaveAttribute('href', '/solutions')
    expect(within(menu).getByRole('menuitem', { name: /resourcesAssessment/i })).toHaveAttribute('href', '/assessment')
    expect(within(menu).getByRole('menuitem', { name: 'browseAiBusinessTeamEstimate' })).toHaveAttribute('href', '/ai-business-team-estimate')
  })

  it('exposes the same customer needs and outcomes in the mobile navigation', () => {
    render(<Header />)
    fireEvent.click(screen.getByRole('button', { name: 'openMenu' }))
    const mobileToggle = screen
      .getAllByRole('button', { name: 'digitalEnablement' })
      .find((button) => button.getAttribute('aria-controls') === 'how-we-help-mobile-panel')
    expect(mobileToggle).toBeDefined()
    fireEvent.click(mobileToggle!)

    const panel = document.getElementById('how-we-help-mobile-panel')
    expect(panel).toBeInTheDocument()
    expect(within(panel!).getByRole('link', { name: 'browseAiBusinessTeamEstimate' })).toHaveAttribute('href', '/ai-business-team-estimate')
    expect(within(panel!).getByRole('link', { name: /helpGetFound/i })).toHaveAttribute('href', '/solutions/need/growth-visibility')
    expect(within(panel!).getByRole('link', { name: /helpUseAi/i })).toHaveAttribute('href', '/solutions/need/automation-ai')
    expect(within(panel!).getByRole('link', { name: /helpChooseTechnology/i })).toHaveAttribute('href', '/services/technology-advisory')
    expect(within(panel!).getByRole('link', { name: /helpReduceRisk/i })).toHaveAttribute('href', '/services/business-technology-risk')
    expect(within(panel!).getByRole('link', { name: 'helpDigitalSovereignty' })).toHaveAttribute(
      'href',
      '/services/canadian-digital-sovereignty',
    )
    expect(within(panel!).getByRole('link', { name: 'helpPostQuantumReadiness' })).toHaveAttribute(
      'href',
      '/services/post-quantum-readiness',
    )
    expect(within(panel!).getByRole('link', { name: 'helpCriticalSupplierReview' })).toHaveAttribute(
      'href',
      '/services/critical-technology-supplier-review',
    )
    expect(within(panel!).getByRole('link', { name: /browseOutcomes/i })).toHaveAttribute('href', '/solutions')
    expect(within(within(panel!).getByRole('group', { name: 'helpMorePathsHeading' })).getByText('helpUseAi')).toBeInTheDocument()
    expect(within(panel!).getByRole('link', { name: /browsePlanning/i })).toHaveAttribute(
      'href',
      '/services/business-advisory',
    )
    expect(within(panel!).getByRole('link', { name: /teamWorkshops/i })).toHaveAttribute(
      'href',
      '/programs/workshops',
    )
    expect(within(panel!).queryByRole('link', { name: /focusCircle/i })).not.toBeInTheDocument()
  })

  it('exposes the Ecosystem destinations in mobile navigation', () => {
    render(<Header />)
    fireEvent.click(screen.getByRole('button', { name: 'openMenu' }))
    const ecosystemToggle = screen
      .getAllByRole('button', { name: 'ecosystem' })
      .find((button) => button.getAttribute('aria-controls') === 'ecosystem-mobile-panel')
    expect(ecosystemToggle).toBeDefined()
    fireEvent.click(ecosystemToggle!)

    const panel = document.getElementById('ecosystem-mobile-panel')
    expect(within(panel!).getAllByRole('link')).toHaveLength(7)
    expect(within(panel!).getByRole('link', { name: /ecosystemTransparency/i })).toHaveAttribute('href', '/partners/compensation')
  })

  it('marks only the matching dropdown item for the current page', () => {
    mockPathname.mockReturnValue('/website-design')
    render(<Header />)
    fireEvent.click(screen.getByRole('button', { name: 'digitalEnablement' }))

    const current = screen.getAllByRole('menuitem').filter(
      (item) => item.getAttribute('aria-current') === 'page',
    )
    expect(current).toHaveLength(1)
    expect(current[0]).toHaveAttribute('href', '/website-design')
  })

  it.each([
    '/',
    '/website-design',
    '/services/digital',
    '/services/digital-products',
    '/services/portfolio',
    '/services/automation',
    '/programs/workshops',
  ])('hides digital portfolio on %s', (path) => {
    mockPathname.mockReturnValue(path)
    render(<Header />)
    expect(screen.queryByRole('link', { name: 'digitalPortfolio' })).not.toBeInTheDocument()
  })

  it('nests advisory and workshop engagements under How We Help execution', () => {
    render(<Header />)
    expect(screen.queryByRole('button', { name: 'businessAdvisoryWorkshops' })).not.toBeInTheDocument()
    fireEvent.click(screen.getByRole('button', { name: 'digitalEnablement' }))
    const menu = screen.getByRole('menu', { name: 'digitalEnablement' })
    fireEvent.click(within(menu).getByText('businessAdvisoryWorkshops'))
    expect(within(menu).getByRole('menuitem', { name: /browsePlanning/i })).toHaveAttribute(
      'href',
      '/services/business-advisory',
    )
    expect(within(menu).getByRole('menuitem', { name: /teamWorkshops/i })).toHaveAttribute(
      'href',
      '/programs/workshops',
    )
    expect(within(menu).queryByRole('menuitem', { name: /focusCircle/i })).not.toBeInTheDocument()
    expect(within(menu).queryByRole('menuitem', { name: /businessOutcomeDirection/i })).not.toBeInTheDocument()
    expect(within(menu).queryByRole('menuitem', { name: /workloadConversation/i })).not.toBeInTheDocument()
    expect(within(menu).queryByRole('menuitem', { name: /digitalCalm/i })).not.toBeInTheDocument()
    expect(within(menu).queryByRole('menuitem', { name: /decisionHour/i })).not.toBeInTheDocument()
    expect(within(menu).queryByRole('menuitem', { name: /offerPage/i })).not.toBeInTheDocument()
    expect(within(menu).queryByRole('menuitem', { name: /theShortlist/i })).not.toBeInTheDocument()
    expect(within(menu).queryByRole('menuitem', { name: /firstOffer/i })).not.toBeInTheDocument()
  })

  it('marks team workshops when that page is selected', () => {
    mockPathname.mockReturnValue('/programs/workshops')
    render(<Header />)
    fireEvent.click(screen.getByRole('button', { name: 'digitalEnablement' }))
    expect(screen.getByRole('menuitem', { name: /teamWorkshops/i })).toHaveAttribute(
      'aria-current',
      'page',
    )
  })

  it.each(['/services/business-advisory', '/programs/workshops', '/ai-business-team-estimate'])(
    'opens How We Help on mobile for service and estimate routes %s',
    (path) => {
      mockPathname.mockReturnValue(path)
      render(<Header />)
      fireEvent.click(screen.getByRole('button', { name: 'openMenu' }))

      const howWeHelpToggle = screen
        .getAllByRole('button', { name: 'digitalEnablement' })
        .find((button) => button.getAttribute('aria-controls') === 'how-we-help-mobile-panel')

      expect(howWeHelpToggle).toHaveAttribute('aria-expanded', 'true')
      expect(screen.queryByRole('button', { name: 'businessAdvisoryWorkshops' })).not.toBeInTheDocument()
    },
  )

  it('opens How We Help on mobile for a general service need', () => {
    mockPathname.mockReturnValue('/services/ai-agents')
    render(<Header />)
    fireEvent.click(screen.getByRole('button', { name: 'openMenu' }))

    const howWeHelpToggle = screen
      .getAllByRole('button', { name: 'digitalEnablement' })
      .find((button) => button.getAttribute('aria-controls') === 'how-we-help-mobile-panel')

    expect(howWeHelpToggle).toHaveAttribute('aria-expanded', 'true')
  })

  it('exposes four top-level navigation menus', () => {
    render(<Header />)
    expect(screen.getByRole('button', { name: 'digitalEnablement' })).toBeInTheDocument()
    expect(screen.getByRole('button', { name: 'industry' })).toBeInTheDocument()
    expect(screen.getByRole('button', { name: 'ecosystem' })).toBeInTheDocument()
    expect(screen.getByRole('button', { name: 'resources' })).toBeInTheDocument()
    expect(screen.queryByRole('button', { name: 'businessAdvisoryWorkshops' })).not.toBeInTheDocument()
  })

  it('hides founding client promo on the homepage', () => {
    render(<Header />)
    expect(screen.queryByRole('link', { name: 'foundingPromoLabel' })).not.toBeInTheDocument()
  })

  it('hides founding client promo on the digital enablement page', () => {
    mockPathname.mockReturnValue('/services/digital')
    render(<Header />)
    expect(screen.queryByRole('link', { name: 'foundingPromoLabel' })).not.toBeInTheDocument()
  })

  it('renders founding client promo on website-design', () => {
    mockPathname.mockReturnValue('/website-design')
    render(<Header />)
    const promoLinks = screen.getAllByRole('link', { name: 'foundingPromoLabel' })
    expect(promoLinks.length).toBeGreaterThan(0)
    promoLinks.forEach((link) => {
      expect(link).toHaveAttribute('href', '/website-package')
    })
  })

  it('shows a Canadian company mark that follows the header tone', async () => {
    mockPathname.mockReturnValue('/')
    const { unmount } = render(<Header />)
    screen.getAllByRole('img', { name: 'canadianCompany' }).forEach((mark) => {
      expect(mark).toHaveAttribute('data-maple-tone', 'dark')
    })
    unmount()

    mockPathname.mockReturnValue('/contact')
    render(<Header />)
    await act(async () => {
      await new Promise((resolve) => requestAnimationFrame(() => resolve(null)))
    })
    screen.getAllByRole('img', { name: 'canadianCompany' }).forEach((mark) => {
      expect(mark).toHaveAttribute('data-maple-tone', 'light')
    })
  })

  it('keeps the header over dark on solutions need pages when no dark-tone targets exist', async () => {
    mockPathname.mockReturnValue('/solutions/need/growth-visibility')
    render(<Header />)
    const header = screen.getByRole('banner')
    expect(header).toHaveAttribute('data-header-over-dark', 'true')
    await act(async () => {
      await new Promise((resolve) => requestAnimationFrame(() => resolve(null)))
    })
    expect(header).toHaveAttribute('data-header-over-dark', 'true')
  })

  it('starts over dark on the business technology risk page', () => {
    mockPathname.mockReturnValue('/services/business-technology-risk')
    render(<Header />)
    expect(screen.getByRole('banner')).toHaveAttribute('data-header-over-dark', 'true')
  })

  it('does not start over dark on light routes when no dark-tone targets exist', async () => {
    mockPathname.mockReturnValue('/contact')
    render(<Header />)
    const header = screen.getByRole('banner')
    await act(async () => {
      await new Promise((resolve) => requestAnimationFrame(() => resolve(null)))
    })
    expect(header).toHaveAttribute('data-header-over-dark', 'false')
  })

  it('hides founding client promo on the founding client page', () => {
    mockPathname.mockReturnValue('/website-package')
    render(<Header />)
    expect(screen.queryByRole('link', { name: 'foundingPromoLabel' })).not.toBeInTheDocument()
  })
})
