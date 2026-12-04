import { test, expect } from '@playwright/test'

test.describe('Homepage funnel', () => {
  test('hero presents the corporate positioning and both journeys', async ({ page }) => {
    await page.goto('/en')
    await expect(page.getByRole('heading', { level: 1 })).toHaveAccessibleName('Connecting business strategy, technology and execution.')
    await expect(page.getByText('Enterprise experience. Independent perspective. Hands-on delivery.')).toBeVisible()
    await page.getByRole('link', { name: 'Explore Our Capabilities' }).click()
    await expect(page).toHaveURL(/#capabilities$/)
    await expect(page.locator('#capabilities').getByRole('heading', { level: 3 })).toHaveText([
      'Technology Advisory & Transformation',
      'Technology Partnerships & Commercialization',
      'Digital Engineering & Enablement',
    ])
    await page.getByRole('link', { name: 'Partner with ROALLA', exact: true }).click()
    await expect(page).toHaveURL(/#technology-providers$/)
    await expect(page.getByRole('link', { name: 'Discuss a partnership' })).toHaveAttribute('href', /\/en\/contact\?.*focus=technology/)
    await expect(page.getByRole('link', { name: 'Explore business solutions' })).toHaveAttribute('href', '#lanes')
    await expect(page.getByRole('link', { name: /Tell us what needs to improve/i }).first()).toHaveAttribute('href', /quick=outcome/)
  })

  test('business outcomes appear before the customer example', async ({ page }) => {
    await page.goto('/en')
    const outcomesBox = await page.locator('#lanes').boundingBox()
    const exampleBox = await page.locator('#customer-example').boundingBox()
    expect(outcomesBox).not.toBeNull()
    expect(exampleBox).not.toBeNull()
    expect(outcomesBox!.y).toBeLessThan(exampleBox!.y)
  })

  test('business outcomes and visibility positioning are present in English', async ({ page }) => {
    await page.goto('/en')

    await expect(page.getByRole('heading', { name: 'Attract more customers' })).toBeVisible()
    await expect(page.getByRole('heading', { name: 'Stabilize and run operations' })).toBeVisible()
    await expect(page.getByRole('heading', { name: 'Choose technology with confidence' })).toBeVisible()
    await expect(page.getByRole('heading', { name: 'Reduce security and compliance risk' })).toBeVisible()
    await expect(page.locator('#lanes').getByRole('heading', { level: 3 })).toHaveCount(4)
  })

  test('new homepage positioning has French parity', async ({ page }) => {
    await page.goto('/fr')

    await expect(page.getByRole('link', { name: 'Explorer nos expertises' })).toBeVisible()
    await expect(page.getByRole('heading', { name: 'Partenariats technologiques et commercialisation' })).toBeVisible()
    await expect(page.getByRole('link', { name: 'Explorer les relations stratégiques' })).toHaveAttribute('href', '/fr/partners/strategic-relationships')
    await expect(page.getByRole('heading', { name: 'Attirer plus de clients' })).toBeVisible()
    await expect(page.getByRole('heading', { name: 'Stabiliser et faire tourner les opérations' })).toBeVisible()
    await expect(page.getByRole('heading', { name: 'Choisir la technologie en confiance' })).toBeVisible()
    await expect(page.getByRole('heading', { name: 'Réduire les risques de sécurité et conformité' })).toBeVisible()
    await expect(page.locator('#lanes').getByRole('heading', { level: 3 })).toHaveCount(4)
  })

  test('outcome choices and the outcome-only inquiry emit measurable journey events', async ({ page }) => {
    const events: { name: string; parameters: Record<string, string> }[] = []
    await page.exposeFunction('captureOutcomeEvent', (name, parameters) => events.push({ name, parameters }))
    await page.addInitScript(() => {
      const analyticsWindow = window as typeof window & {
        gtag?: (command: string, name: string, parameters: Record<string, string>) => void
        captureOutcomeEvent: (name: string, parameters: Record<string, string>) => void
      }
      Object.defineProperty(analyticsWindow, 'gtag', {
        configurable: true,
        get: () => (command: string, name: string, parameters: Record<string, string>) => {
          if (command === 'event') analyticsWindow.captureOutcomeEvent(name, parameters)
        },
        set: () => undefined,
      })
    })

    await page.goto('/en')
    await page
      .locator('#lanes')
      .getByRole('link')
      .filter({ has: page.getByRole('heading', { name: 'Attract more customers' }) })
      .click()
    await expect(page).toHaveURL(/\/en\/solutions\/need\/growth-visibility$/)
    await expect.poll(() => events).toContainEqual({
      name: 'outcome_selection',
      parameters: { location: 'home_outcome_lanes', outcome: 'customers', locale: 'en' },
    })

    await page.goto('/en')
    await page.getByRole('link', { name: 'Tell us what needs to improve' }).first().click()
    await expect(page).toHaveURL(/quick=outcome/)

    await page.route('**/api/consultation-request', (route) => route.fulfill({ json: { success: true } }))
    await page.locator('#field-goal').fill('We need fewer manual handoffs and a clearer customer response.')
    await page.locator('#field-name').fill('Outcome Visitor')
    await page.locator('#field-email').fill('outcome@example.com')
    await page.locator('#field-timeline').selectOption('exploring')
    await page.getByRole('button', { name: 'Send my request' }).click()

    await expect.poll(() => events.some(({ name, parameters }) =>
      name === 'consultation_request_started' &&
      parameters.locale === 'en' &&
      parameters.journey === 'outcome_only'
    )).toBe(true)
    await expect.poll(() => events.some(({ name, parameters }) =>
      name === 'consultation_request_submitted' &&
      parameters.intent === 'unsure' &&
      parameters.locale === 'en' &&
      parameters.journey === 'outcome_only'
    )).toBe(true)
  })
})
