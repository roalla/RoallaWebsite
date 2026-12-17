/**
 * @jest-environment node
 */
import { POST } from '@/app/api/digital-presence-report/route'
import { NextRequest } from 'next/server'

jest.mock('@/lib/roalla-auth/hub-mail', () => ({
  hubMailConfigured: () => false,
  sendHubMail: jest.fn(),
}))

function request(body: Record<string, unknown>) {
  return new NextRequest('http://localhost/api/digital-presence-report', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(body),
  })
}

describe('digital presence report API', () => {
  it('rejects incomplete unlock payloads', async () => {
    const response = await POST(request({ name: 'Alex', email: 'not-an-email', website: 'https://example.com' }))
    expect(response.status).toBe(400)
  })

  it('accepts a valid unlock and succeeds when mail is disabled', async () => {
    const response = await POST(
      request({
        name: 'Alex Owner',
        email: 'alex@example.com',
        website: 'https://example.com',
        locale: 'en',
        lead: 'Improve search readiness first.',
        recommendationTitle: 'Fix search readiness',
        recommendationBody: 'Clarify titles and structured data.',
        actions: [{ priority: 'fixNow', title: 'Fix title tags', why: 'Search snippets are unclear.' }],
        tiles: [{ title: 'Search', detail: 'Needs attention · 42/100', tone: 'attention' }],
      }),
    )
    expect(response.status).toBe(200)
    const payload = await response.json()
    expect(payload.success).toBe(true)
    expect(payload.emailSent).toBe(false)
  })

  it('silently accepts honeypot submissions', async () => {
    const response = await POST(
      request({
        name: 'Bot',
        email: 'bot@example.com',
        website: 'https://example.com',
        websiteHoney: 'http://spam.test',
      }),
    )
    expect(response.status).toBe(200)
    const payload = await response.json()
    expect(payload.success).toBe(true)
  })
})
