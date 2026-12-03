import { fireEvent, render, screen, waitFor } from '@testing-library/react'
import { expect, it } from '@jest/globals'
import TechnologyAdvisory from '@/components/TechnologyAdvisory'
import BriefPage from '@/app/[locale]/(site)/tools/technology-decision-brief/page'
import { getTechnologyAdvisoryCopy } from '@/lib/technology-advisory-content'

declare const jest: typeof import('@jest/globals').jest

let mockLocale = 'en'
jest.mock('next-intl', () => ({
  useLocale: () => mockLocale,
  useTranslations: () => (key: string) => key,
}))
jest.mock('@/i18n/navigation', () => ({
  Link: ({ href, children }: { href: string | { pathname: string; query?: Record<string, string> }; children: React.ReactNode }) => (
    <a href={typeof href === 'string' ? href : `${href.pathname}?${new URLSearchParams(href.query)}`}>{children}</a>
  ),
}))
jest.mock('@/components/motion/Reveal', () => ({ children }: { children: React.ReactNode }) => children)
jest.mock('@/components/motion/OperationalMotion', () => ({ TechnologyDecisionMotion: () => null }))
jest.mock('@/components/hero/RoallaHeroVisuals', () => ({ DigitalCommandCentreVisual: () => null }))
jest.mock('@/components/services/ServiceMiniFAQ', () => () => null)
jest.mock('@/lib/analytics', () => ({ trackAnalyticsEvent: jest.fn() }))
jest.mock('next-intl/server', () => ({ getTranslations: jest.fn() }))
jest.mock('@/lib/page-metadata', () => ({ buildPageMetadata: jest.fn() }))

it.each(['en', 'fr'])('carries only the active journey through desktop and sticky links in %s', async (locale) => {
  mockLocale = locale
  const copy = getTechnologyAdvisoryCopy(locale)
  window.history.replaceState({}, '', '?utm_source=newsletter&entry_page=%2Fsolutions')
  Object.defineProperty(window, 'scrollY', { configurable: true, value: 600 })
  render(<TechnologyAdvisory />)
  const reviews = () => screen.getAllByRole('link', { name: new RegExp(copy.finalCta.primary) })
  await waitFor(() => expect(reviews()).toHaveLength(3))
  const briefLinks = screen.getAllByRole('link', { name: copy.finalCta.secondary })
  expect(briefLinks).toHaveLength(2)
  expect(screen.queryByRole('link', { name: copy.journeys.communicationsLink })).not.toBeInTheDocument()
  const communications = copy.journeys.categories.find((category) => category.id === 'communications-contact-centre')!
  for (const choice of [communications, copy.journeys.advisorNeeds[1]]) {
    fireEvent.click(screen.getByRole('button', { name: choice.label }))
    expect(screen.getAllByRole('button', { pressed: true })).toHaveLength(1)
    expect(!!screen.queryByRole('link', { name: copy.journeys.communicationsLink })).toBe(choice === communications)
    for (const link of [...reviews(), ...briefLinks]) {
      const { pathname, searchParams } = new URL((link as HTMLAnchorElement).href)
      expect(searchParams.get('utm_source')).toBe('newsletter')
      expect(searchParams.get('entry_page')).toBe('/solutions')
      expect(searchParams.get('campaign')).toBe('technology-advisory')
      expect(searchParams.get('selected_problem')).toBe(choice.id)
      if (briefLinks.includes(link)) {
        expect(pathname).toBe('/tools/technology-decision-brief')
        expect(searchParams.get('from')).toBe('technology-advisory')
      } else {
        expect(pathname).toBe('/contact')
        expect(searchParams.get('need')).toBe(choice.id)
      }
    }
  }
})

it.each(['en', 'fr'])('loads the selected domain into the brief and its contact summary in %s', async (locale) => {
  const choice = getTechnologyAdvisoryCopy(locale).journeys.categories[2]
  render(await BriefPage({
    params: Promise.resolve({ locale }),
    searchParams: Promise.resolve({ from: 'technology-advisory', selected_problem: choice.id }),
  }))
  expect(screen.getByText((text) => text.endsWith(`: ${choice.label}`))).toBeInTheDocument()
  const href = screen.getByRole('link', { name: /replacement shortlist|liste restreinte de remplacement/ }).getAttribute('href')!
  expect(new URL(href, window.location.origin).searchParams.get('goal')).toContain(choice.label)
})
