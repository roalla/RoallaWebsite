import React from 'react'
import { render, screen, act, within } from '@testing-library/react'
import IndustryHubPage from '@/components/industries/IndustryHubPage'
import IndustryIndexPage from '@/components/industries/IndustryIndexPage'
import { aiEmployeeContent } from '@/lib/ai-employee-content'
import { getIndustryHub, getIndustryHubIndex } from '@/lib/industry-hub-content'

jest.mock('next/image', () => ({
  __esModule: true,
  default: ({ alt, src }: { alt: string; src: string }) => (
    // eslint-disable-next-line @next/next/no-img-element
    <img alt={alt} src={src} />
  ),
}))

jest.mock('@/i18n/navigation', () => ({
  Link: ({
    children,
    href,
    ...props
  }: {
    children: React.ReactNode
    href: string | { pathname: string; query?: Record<string, string>; params?: Record<string, string> }
  }) => {
    const resolved =
      typeof href === 'string'
        ? href
        : href.params
          ? `${href.pathname.replace('[slug]', href.params.slug ?? '')}`
          : `${href.pathname}${href.query ? `?${new URLSearchParams(href.query).toString()}` : ''}`
    return (
      <a href={resolved} {...props}>
        {children}
      </a>
    )
  },
}))

jest.mock('@/components/motion/Reveal', () => ({
  __esModule: true,
  default: ({ children }: { children: React.ReactNode }) => <>{children}</>,
}))

jest.mock('@/lib/analytics', () => ({
  trackAnalyticsEvent: jest.fn(),
}))

jest.mock('@/hooks/usePrefersReducedMotion', () => ({
  usePrefersReducedMotion: () => true,
}))

async function flushAnimationFrame() {
  await act(async () => {
    await new Promise<void>((resolve) => {
      window.requestAnimationFrame(() => resolve())
    })
  })
}

function openServiceTools() {
  screen.getByText('More services and tools', { exact: true }).closest('details')!.open = true
}

function chooseService(name: string) {
  openServiceTools()
  screen.getByRole('button', { name, exact: true }).click()
}

describe('Industry hub contrast and imagery', () => {
  beforeEach(() => {
    window.history.pushState({}, '', '/en/industries/legal')
    window.scrollTo = jest.fn()
    Element.prototype.scrollIntoView = jest.fn()
  })

  it('scrolls to the top when an industry hub loads', () => {
    const scrollTo = jest.fn()
    window.scrollTo = scrollTo
    const hub = getIndustryHub('en', 'it-msp')!
    const { rerender } = render(<IndustryHubPage locale="en" hub={hub} />)
    expect(scrollTo).toHaveBeenCalledWith({ top: 0, left: 0, behavior: 'auto' })

    scrollTo.mockClear()
    const next = getIndustryHub('en', 'legal')!
    rerender(<IndustryHubPage locale="en" hub={next} />)
    expect(scrollTo).toHaveBeenCalledWith({ top: 0, left: 0, behavior: 'auto' })
  })

  it('uses full-bleed industry hero photo with readable scrim and white closer heading', () => {
    const hub = getIndustryHub('en', 'it-msp')!
    const { container } = render(<IndustryHubPage locale="en" hub={hub} />)

    const hero = container.querySelector('section[data-header-tone="dark"]')
    expect(hero).toBeTruthy()
    const heroImg = hero?.querySelector('img')
    expect(heroImg?.getAttribute('src') || '').toContain('/images/industries/it-msp')
    expect(hero?.innerHTML).toContain('from-slate-950')

    const closerTitle = screen.getByRole('heading', { level: 2, name: hub.closer.title })
    expect(closerTitle.className).toContain('text-white')
  })

  it.each(['legal', 'manufacturing'] as const)(
    'adds a route-specific animated visual to the %s hero',
    (industry) => {
      const hub = getIndustryHub('en', industry)!
      const { container } = render(<IndustryHubPage locale="en" hub={hub} />)

      const visual = container.querySelector(`[data-industry-hero-motion="${industry}"]`)
      expect(visual).toBeInTheDocument()
      expect(visual?.querySelector('svg')).toBeInTheDocument()
    },
  )

  it('does not add an industry animation to unrelated hero routes', () => {
    const hub = getIndustryHub('en', 'it-msp')!
    const { container } = render(<IndustryHubPage locale="en" hub={hub} />)

    expect(container.querySelector('[data-industry-hero-motion]')).not.toBeInTheDocument()
  })

  it.each([
    ['it-msp', 'One service desk, five connected technology outcomes'],
    ['legal', 'One legal practice, five connected technology outcomes'],
    ['manufacturing', 'One manufacturing operation, five connected technology outcomes'],
    ['recruiting-staffing', 'One recruiting operation, five connected technology outcomes'],
    ['retail', 'One retail experience, five connected technology outcomes'],
    ['trades-field', 'One field service operation, five connected technology outcomes'],
    ['warehouses', 'One warehouse operation, five connected technology outcomes'],
  ] as const)(
    'renders explicit %s technology categories with animated, reduced-motion, fallback, and mobile treatments',
    (industry, heading) => {
      const hub = getIndustryHub('en', industry)!
      const { container } = render(<IndustryHubPage locale="en" hub={hub} />)

      screen.getByText('Industry context and technology overview').closest('details')!.open = true
      const title = screen.getByRole('heading', { name: heading })
      const section = title.closest('section')!
      const sources = Array.from(section.querySelectorAll('picture source'))
      expect(section).toHaveAttribute('data-industry-category-visual', industry)
      expect(sources).toHaveLength(2)
      expect(sources[0]).toHaveAttribute('media', '(prefers-reduced-motion: reduce)')
      expect(sources[0]).toHaveAttribute('srcset', expect.stringContaining(`${industry}-technology-categories.webp`))
      expect(sources[1]).toHaveAttribute('srcset', expect.stringContaining(`${industry}-technology-categories.svg`))
      expect(section.querySelectorAll('ul h3')).toHaveLength(5)
    },
  )

  it('does not render a category diagram on an unrelated industry route', () => {
    const hub = getIndustryHub('en', 'care-practices')!
    const { container } = render(<IndustryHubPage locale="en" hub={hub} />)
    expect(container.querySelector('[data-industry-category-visual]')).not.toBeInTheDocument()
  })

  it('shows three compact outcome tiles and keeps tools available on demand', () => {
    const hub = getIndustryHub('en', 'it-msp')!
    const { container } = render(<IndustryHubPage locale="en" hub={hub} />)
    const tiles = [...container.querySelectorAll<HTMLDetailsElement>('details[name="service-outcomes"]')]
    expect(tiles).toHaveLength(3)
    expect(tiles.every((tile) => !tile.open)).toBe(true)
    expect(tiles.every((tile) => tile.querySelector('img')?.getAttribute('src')?.endsWith('.opt.webp'))).toBe(true)
    expect(screen.getByText('Get tickets to the right technician')).toBeInTheDocument()
    expect(screen.getByRole('heading', { name: hub.proof.label })).toBeInTheDocument()
    expect(screen.getByText('More services and tools', { exact: true }).closest('details')?.open).toBe(false)

    openServiceTools()
    expect(screen.getByRole('link', { name: hub.startHere.ctaLabel })).toHaveAttribute('href', expect.stringContaining('/tools/ai-employee-fit-brief'))
  })

  it('keeps the manufacturing security starting point available', () => {
    const hub = getIndustryHub('en', 'manufacturing')!
    render(<IndustryHubPage locale="en" hub={hub} />)
    expect(screen.getByText('Protect production uptime')).toBeInTheDocument()
    openServiceTools()
    expect(screen.getByRole('link', { name: hub.startHere.ctaLabel })).toHaveAttribute('href', '/services/security-risk-compliance')
  })

  it('hides path detail until a visitor selects a service', () => {
    const hub = getIndustryHub('en', 'legal')!
    const aiIndustry = aiEmployeeContent.en.industries.find((item) => item.id === 'legal')!
    render(<IndustryHubPage locale="en" hub={hub} />)
    expect(screen.queryByText(aiIndustry.positioning)).not.toBeInTheDocument()
    expect(screen.queryByRole('heading', { name: /Strongest place to begin/i })).not.toBeInTheDocument()
  })

  it('shows landing-style AI detail and Fit Brief conversion after selecting AI Employee', async () => {
    const hub = getIndustryHub('en', 'legal')!
    const aiIndustry = aiEmployeeContent.en.industries.find((item) => item.id === 'legal')!
    const defaultAudience = aiIndustry.audiences[0]
    const otherAudience = aiIndustry.audiences[1]
    render(<IndustryHubPage locale="en" hub={hub} />)

    await act(async () => {
      chooseService(hub.services.aiEmployee.eyebrow)
    })
    await flushAnimationFrame()

    expect(screen.getByText(aiIndustry.positioning)).toBeInTheDocument()
    expect(screen.getByRole('heading', { name: aiIndustry.promise })).toBeInTheDocument()
    expect(screen.getByRole('img', { name: aiIndustry.image.alt })).toBeInTheDocument()
    expect(screen.getByRole('option', { name: new RegExp(defaultAudience.label, 'i') })).toHaveAttribute(
      'aria-selected',
      'true',
    )
    expect(screen.getByRole('heading', { name: defaultAudience.uses[0].title })).toBeInTheDocument()
    expect(screen.queryByRole('heading', { name: otherAudience.uses[0].title })).not.toBeInTheDocument()

    await act(async () => {
      screen.getByRole('option', { name: new RegExp(otherAudience.label, 'i') }).click()
    })
    expect(screen.getByRole('heading', { name: otherAudience.uses[0].title })).toBeInTheDocument()
    expect(screen.queryByRole('heading', { name: defaultAudience.uses[0].title })).not.toBeInTheDocument()

    expect(screen.getByRole('heading', { name: /Strongest place to begin/i })).toBeInTheDocument()
    expect(screen.getByRole('heading', { name: /Clear limits build trust/i })).toBeInTheDocument()

    const fit = screen
      .getAllByRole('link', { name: aiEmployeeContent.en.primaryCta })
      .find((link) => (link.getAttribute('href') || '').includes('conversion_source=industry_hub_path_detail'))
    expect(fit).toBeTruthy()
    expect(fit!.getAttribute('href')).toContain('/tools/ai-employee-fit-brief')
    expect(fit!.getAttribute('href')).toContain('campaign=industry-hub')
    expect(fit!.getAttribute('href')).not.toContain('/ai-employee?')

    const ucBridge = screen.getByRole('link', {
      name: /See how this fits with calling and the contact centre/i,
    })
    expect(ucBridge.getAttribute('href')).toContain(
      '/services/unified-communications-contact-centres-ai-employees',
    )
    expect(ucBridge.getAttribute('href')).toContain('industry=legal')
    expect(ucBridge.getAttribute('href')).toContain('signal=ai-employee')
  })

  it('routes UCaaS and CCaaS CTAs to the unified communications pathway', async () => {
    const hub = getIndustryHub('en', 'veterinary')!
    render(<IndustryHubPage locale="en" hub={hub} />)

    await act(async () => {
      chooseService(hub.services.ucaas.eyebrow)
    })
    await flushAnimationFrame()

    const ucaasCta = within(screen.getByRole('region', { name: 'Selected service' })).getByRole('link', { name: hub.services.ucaas.ctaLabel })
    expect(ucaasCta.getAttribute('href')).toContain(
      '/services/unified-communications-contact-centres-ai-employees',
    )
    expect(ucaasCta.getAttribute('href')).toContain('industry=veterinary')
    expect(ucaasCta.getAttribute('href')).toContain('focus=ucaas')
    expect(ucaasCta.getAttribute('href')).toContain('signal=unified-communications')

    await act(async () => { chooseService(hub.services.ccaas.eyebrow) })
    const ccaasRelated = screen.getByRole('link', { name: hub.services.ccaas.ctaLabel })
    expect(ccaasRelated.getAttribute('href')).toContain(
      '/services/unified-communications-contact-centres-ai-employees',
    )
    expect(ccaasRelated.getAttribute('href')).toContain('focus=ccaas')
    expect(ccaasRelated.getAttribute('href')).toContain('industry=veterinary')
  })

  it('uses communications path for transportation hubs', async () => {
    const hub = getIndustryHub('en', 'transportation-logistics')!
    render(<IndustryHubPage locale="en" hub={hub} />)

    expect(hub.startHere.target).toBe('communications')
    expect(hub.services.ucaas.eyebrow).toMatch(/Unified communications/i)

    await act(async () => {
      chooseService(hub.services.ucaas.eyebrow)
    })
    await flushAnimationFrame()

    const cta = within(screen.getByRole('region', { name: 'Selected service' })).getByRole('link', { name: hub.services.ucaas.ctaLabel })
    expect(cta.getAttribute('href')).toContain(
      '/services/unified-communications-contact-centres-ai-employees',
    )
    expect(cta.getAttribute('href')).toContain('industry=transportation-logistics')
  })

  it('shows only the selected non-AI path detail', async () => {
    const hub = getIndustryHub('en', 'legal')!
    const aiIndustry = aiEmployeeContent.en.industries.find((item) => item.id === 'legal')!
    const otherKey = hub.leadServices.find((key) => key !== 'aiEmployee')!
    render(<IndustryHubPage locale="en" hub={hub} />)

    await act(async () => {
      chooseService(hub.services[otherKey].eyebrow)
    })
    await flushAnimationFrame()

    expect(screen.getByRole('heading', { level: 2, name: hub.services[otherKey].title })).toBeInTheDocument()
    expect(screen.queryByText(aiIndustry.positioning)).not.toBeInTheDocument()
  })

  it('preserves direct service hashes, including services outside the featured outcomes', async () => {
    window.history.replaceState({}, '', '/en/industries/trades-field#path=aiEmployee')
    const hub = getIndustryHub('en', 'trades-field')!
    const aiIndustry = aiEmployeeContent.en.industries.find((item) => item.id === 'trades-field')!
    render(<IndustryHubPage locale="en" hub={hub} />)
    await flushAnimationFrame()
    expect(screen.getByText(aiIndustry.positioning)).toBeInTheDocument()
    expect(window.location.hash).toBe('#path=aiEmployee')
  })

  it('keeps industries index hero heading white and uses opt tiles', () => {
    const copy = getIndustryHubIndex('en')
    const { container } = render(<IndustryIndexPage locale="en" copy={copy} />)

    const title = screen.getByRole('heading', { level: 1, name: copy.title })
    expect(title.className).toContain('text-white')

    const imgs = Array.from(container.querySelectorAll('img'))
    expect(imgs.length).toBe(16)
    expect(imgs.every((img) => (img.getAttribute('src') || '').endsWith('.opt.webp'))).toBe(true)
  })
})
