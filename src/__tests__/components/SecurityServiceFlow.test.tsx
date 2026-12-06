import { fireEvent, render, screen, within } from '@testing-library/react'
import { describe, expect, it } from '@jest/globals'
declare const jest: typeof import('@jest/globals').jest
import type { ReactNode } from 'react'
import OutcomeServiceLanding from '@/components/services/OutcomeServiceLanding'
import CampaignReviewCtas from '@/components/campaigns/CampaignReviewCtas'
import { securityServiceContent } from '@/lib/security-service-content'
import { serviceActionBands } from '@/lib/service-action-tiles'
import { campaignReviewContent } from '@/lib/campaign-review-content'

jest.mock('@/i18n/navigation', () => ({
  Link: ({ href, children }: { href: string | { pathname: string; query?: Record<string, string> }; children: ReactNode }) =>
    <a href={typeof href === 'string' ? href : `${href.pathname}?${new URLSearchParams(href.query)}`}>{children}</a>,
}))
jest.mock('@/components/motion/Reveal', () => ({ children }: { children: ReactNode }) => <>{children}</>)
jest.mock('@/components/hero/RouteCinematicHero', () => () => null)

describe.each(['en', 'fr'] as const)('Security service journey (%s)', locale => {
  it('presents one named hero offer and four pressure-specific reviews', () => {
    const copy = securityServiceContent[locale]
    const { container } = render(<OutcomeServiceLanding locale={locale} content={copy} service="security" />)
    const heroLinks = within(container.querySelector('header')!).getAllByRole('link')
    expect(heroLinks).toHaveLength(1)
    expect(new URL((heroLinks[0] as HTMLAnchorElement).href).searchParams.get('offer')).toBe(copy.starter.name)
    fireEvent.click(screen.getByText(locale === 'fr' ? 'Choisir la revue et le service adaptés' : 'Find the right review and service'))
    expect(within(screen.getByTestId('service-evidence-band')).getByRole('heading').textContent).toBe(copy.starter.name)
    const tiles = within(screen.getByTestId('service-action-tiles'))
    for (const tile of serviceActionBands.security.tiles) {
      fireEvent.click(tiles.getByRole('button', { name: new RegExp(tile.label[locale]) }))
      const link = tiles.getByRole('link', { name: tile.cta[locale] }) as HTMLAnchorElement
      expect(new URL(link.href).pathname).toBe(tile.href)
    }
    fireEvent.click(screen.getByText(locale === 'fr' ? 'Options de départ, forfaits et exemples' : 'Starting options, packages and examples'))
    for (const item of copy.packages) {
      const link = screen.getByRole('link', { name: item.action!.label }) as HTMLAnchorElement
      expect(new URL(link.href).searchParams.get('goal')).toBe(item.name)
    }
    expect(screen.getByRole('link', { name: copy.proof.label }).getAttribute('href')).toBe(`/${locale}/services/portfolio/grcstatus`)
  })

  it('offers the PCI review inquiry first and the estimate second', () => {
    const id = 'pci-dss-readiness-review'
    const page = campaignReviewContent[id][locale]
    render(<CampaignReviewCtas locale={locale} campaign={id} offer={page.eyebrow} audience={page.fitTitle} primaryHref={page.toolPath} primaryLabel={page.primaryCta} inquiryHref="/contact" inquiryLabel={page.inquiryCta} />)
    expect(screen.getAllByRole('link').map(a => new URL((a as HTMLAnchorElement).href).pathname)).toEqual(['/contact', '/pci-dss-readiness-estimate'])
  })
})
