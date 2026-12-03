import { fireEvent, render, screen } from '@testing-library/react'
import { expect, it } from '@jest/globals'
import OutcomeGroupPanel from '@/components/solutions/OutcomeGroupPanel'
import { getOutcomeGroupPanelCopy } from '@/lib/outcome-group-panels'

declare const jest: typeof import('@jest/globals').jest

jest.mock('@/i18n/navigation', () => {
  const React: typeof import('react') = jest.requireActual('react')
  type AnchorProps = Omit<React.ComponentPropsWithoutRef<'a'>, 'href'> & {
    href: string | { pathname: string }
  }
  return {
    Link: React.forwardRef<HTMLAnchorElement, AnchorProps>(({ href, ...props }, ref) => (
      <a {...props} href={typeof href === 'string' ? href : href.pathname} ref={ref} />
    )),
    useRouter: () => ({}),
  }
})
jest.mock('@/lib/analytics', () => ({ trackAnalyticsEvent: jest.fn() }))
jest.mock('@/lib/conversion-attribution', () => ({
  readSolutionsResume: jest.fn(),
  writeSolutionsResume: jest.fn(),
}))

it.each(['en', 'fr'] as const)('prioritizes the selected quote and keeps the optional check in %s', (locale) => {
  const { situations } = getOutcomeGroupPanelCopy('growth-visibility', locale)
  render(<OutcomeGroupPanel groupId="growth-visibility" locale={locale} expandCommitment />)

  const launch = screen.getByRole('link', { name: situations[0].evidenceLabel })
  expect(launch).toHaveAttribute('href', '/website-estimate')
  expect(launch).toHaveClass('bg-brand-gold')

  for (const situation of situations.filter((item) => item.estimatePath)) {
    fireEvent.click(screen.getByRole('button', { name: (name) => name.includes(situation.label) }))
    const quote = screen.getByRole('link', { name: situation.estimateLabel })
    const check = screen.getByRole(situation.id === 'findability' ? 'button' : 'link', {
      name: situation.evidenceLabel,
    })
    expect(quote).toHaveAttribute('href', situation.estimatePath)
    expect(quote).toHaveClass('bg-brand-gold')
    expect(check).toHaveClass('border')
    expect(check).not.toHaveClass('bg-brand-gold')
    expect(quote.compareDocumentPosition(check) & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy()
    quote.scrollIntoView = jest.fn()
    fireEvent.click(screen.getByRole('button', { name: locale === 'fr' ? 'Aller à l’estimation' : 'Go to quote' }))
    expect(quote).toHaveFocus()
    expect(quote.scrollIntoView).toHaveBeenCalled()
  }
})
