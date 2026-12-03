import { fireEvent, render, screen, waitFor } from '@testing-library/react'
import { afterEach, expect, it, jest } from '@jest/globals'
import type { ReactNode } from 'react'
import { conversionReviewScope } from '@/lib/conversion-review-estimate'

jest.mock('next-intl', () => ({ useLocale: () => 'en' }))
jest.mock('@/i18n/navigation', () => ({
  Link: ({ href, children }: { href: { pathname: string; query: Record<string, string> }; children: ReactNode }) =>
    <a href={`${href.pathname}?${new URLSearchParams(href.query)}`}>{children}</a>,
}))

const originalFetch = global.fetch
afterEach(() => {
  global.fetch = originalFetch
  window.history.replaceState({}, '', '/')
})

it('keeps the contact goal and summary in sync with selections and a validated referral', async () => {
  const { default: ConversionReviewEstimateBuilder } = await import('@/components/ConversionReviewEstimateBuilder')
  window.history.replaceState({}, '', '/en/conversion-review-estimate?offer=upstream&campaign=journey')
  const referral = jest.fn<typeof fetch>().mockResolvedValue({ ok: true, json: async () => ({ valid: true }) } as Response)
  global.fetch = referral
  render(<ConversionReviewEstimateBuilder />)
  function query() {
    return new URL((screen.getAllByRole('link', { name: 'Request scope confirmation' })[0] as HTMLAnchorElement).href).searchParams
  }
  for (const field of ['goal', 'estimate_summary']) {
    const text = query().get(field)
    for (const item of conversionReviewScope.en.included) expect(text).toContain(item.title)
    expect(text).not.toContain('CRM foundation')
    expect(text).not.toContain(' · Campaign pilot')
  }
  expect(query().get('offer')).toBe('estimate')
  expect(query().get('campaign')).toBe('journey')
  const crm = screen.getByRole('checkbox', { name: /CRM foundation/ })
  fireEvent.click(crm)
  expect(query().get('goal')).toContain('CRM foundation')
  expect(query().get('estimate_summary')).toContain('CRM foundation')
  fireEvent.click(crm)
  fireEvent.change(screen.getByRole('textbox', { name: 'Referral code' }), { target: { value: ' community30 ' } })
  fireEvent.click(screen.getByRole('button', { name: 'Apply code' }))
  await waitFor(() => expect(query().get('estimate_referral_code')).toBe('COMMUNITY30'))
  expect(referral).toHaveBeenCalledWith('/api/website-estimate/referral', expect.objectContaining({ method: 'POST', body: '{"code":"COMMUNITY30"}' }))
  expect(query().get('estimate_total')).toBe('$1,186.50')
  fireEvent.click(screen.getByRole('button', { name: 'Remove discount' }))
  expect(query().get('estimate_referral_code')).toBeNull()
  expect(query().get('estimate_total')).toBe('$1,695.00')
})
