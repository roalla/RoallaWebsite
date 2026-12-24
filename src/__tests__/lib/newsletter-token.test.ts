/**
 * @jest-environment node
 */
jest.mock('server-only', () => ({}), { virtual: true })

import { createNewsletterUnsubscribeUrl, verifyNewsletterToken } from '@/lib/newsletter-token.server'

describe('newsletter unsubscribe tokens', () => {
  const original = process.env.NEWSLETTER_SECRET

  beforeAll(() => {
    process.env.NEWSLETTER_SECRET = 'test-secret'
  })

  afterAll(() => {
    process.env.NEWSLETTER_SECRET = original
  })

  it('builds a localized link whose token verifies for the same address', () => {
    const url = new URL(createNewsletterUnsubscribeUrl(' Person@Example.com ', 'fr', 'https://www.roalla.com'))
    expect(url.pathname).toBe('/fr/newsletter/unsubscribe')
    expect(url.searchParams.get('email')).toBe('person@example.com')
    expect(verifyNewsletterToken('person@example.com', url.searchParams.get('token') ?? '')).toBe(true)
  })

  it('rejects tokens for another address or malformed tokens', () => {
    const token = new URL(createNewsletterUnsubscribeUrl('a@example.com', 'en', 'https://www.roalla.com')).searchParams.get('token') ?? ''
    expect(verifyNewsletterToken('b@example.com', token)).toBe(false)
    expect(verifyNewsletterToken('a@example.com', 'not-a-token')).toBe(false)
    expect(verifyNewsletterToken('a@example.com', '0'.repeat(64))).toBe(false)
  })
})
