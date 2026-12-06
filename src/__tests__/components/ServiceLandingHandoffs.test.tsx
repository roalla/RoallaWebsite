import { fireEvent, render, screen, within } from '@testing-library/react'
import { describe, expect, it } from '@jest/globals'
import UnifiedCommunicationsLanding from '@/components/UnifiedCommunicationsLanding'
import OutcomeServiceLanding from '@/components/services/OutcomeServiceLanding'
import { serviceLandingContent } from '@/lib/service-landing-content'

declare const jest: typeof import('@jest/globals').jest

jest.mock('@/i18n/navigation', () => ({
  Link: ({ href, ...props }: Omit<React.ComponentProps<'a'>, 'href'> & {
    href: string | { pathname: string; query?: Record<string, string> }
  }) => <a {...props} href={typeof href === 'string' ? href : `${href.pathname}?${new URLSearchParams(href.query)}`} />,
}))
jest.mock('@/lib/analytics', () => ({ trackAnalyticsEvent: jest.fn() }))
jest.mock('@/components/motion/Reveal', () => ({ children }: React.PropsWithChildren) => <div>{children}</div>)
jest.mock('@/components/services/ServiceActionTiles', () => () => null)
jest.mock('@/components/services/ServiceTrends2027', () => () => null)
jest.mock('@/components/hero/RouteCinematicHero', () => () => null)

describe.each(['en', 'fr'] as const)('service handoffs in %s', (locale) => {
  it('updates both links and scrolls the recommendation on mobile selection', () => {
    const media = window.matchMedia
    const match = jest.spyOn(window, 'matchMedia').mockImplementation((query) => ({ ...media(query), matches: true }))
    const frame = jest.spyOn(window, 'requestAnimationFrame').mockImplementation((fn) => { fn(0); return 1 })
    try {
      const { container } = render(<UnifiedCommunicationsLanding locale={locale} />)
      const recommendation = container.querySelector<HTMLElement>('[aria-live="polite"]')!
      recommendation.scrollIntoView = jest.fn()
      const options = screen.getAllByRole('option')
      ;['missed', 'fragmented', 'legacy', 'capacity', 'ai'].forEach((id, index) => {
        fireEvent.click(options[index])
        const [contact, brief] = within(recommendation).getAllByRole<HTMLAnchorElement>('link')
        expect(contact.classList.contains('bg-brand-gold')).toBe(true)
        expect(contact.pathname).toBe('/contact')
        expect(brief.pathname).toBe('/tools/communications-value-brief')
        for (const link of [contact, brief]) {
          expect(new URL(link.href).searchParams.get('selected_problem')).toBe(id)
          expect(new URL(link.href).searchParams.get('campaign')).toBe('unified-communications-contact-centres-ai-employees')
        }
        expect(['current-cloud-unsure', 'pots-legacy', 'fragmented', 'renewal']).toContain(new URL(brief.href).searchParams.get('situation'))
      })
      expect(recommendation.scrollIntoView).toHaveBeenCalledTimes(5)
      expect(container.querySelector('form, #value-brief, #advisor-form')).toBeNull()
    } finally {
      match.mockRestore()
      frame.mockRestore()
    }
  })

  it('routes specialist needs from the managed optimization fit block', () => {
    const content = serviceLandingContent[locale]['managed-optimization']
    render(<OutcomeServiceLanding locale={locale} service="managed-optimization" content={content} />)
    fireEvent.click(screen.getByText(locale === 'fr' ? 'Choisir la revue et le service adaptés' : 'Find the right review and service'))
    const fit = screen.getByRole('region', { name: locale === 'en' ? /use this when/i : /choisissez ce service/i })
    expect(within(fit).getAllByRole<HTMLAnchorElement>('link').map((link) => link.pathname)).toEqual([
      '/services/search-ai-visibility', '/services/digital-products', '/services/automation', '/services/security-risk-compliance',
    ])
    fireEvent.click(screen.getByText(locale === 'fr' ? 'Options de départ, forfaits et exemples' : 'Starting options, packages and examples'))
    for (const tier of content.packages) expect(screen.getByRole('heading', { name: tier.name })).toBeTruthy()
  })
})
