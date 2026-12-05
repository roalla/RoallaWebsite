import { test, expect } from '@playwright/test'

test.describe('Homepage funnel', () => {
  test('hero presents the corporate positioning and both journeys', async ({ page }) => {
    await page.goto('/en')
    await expect(page.getByRole('heading', { level: 1 })).toHaveAccessibleName('Choose the right technology. Make it work for your business.')
    await expect(page.getByText('ROALLA helps businesses compare technology options, modernize how they operate, and build or connect the systems they need.')).toBeVisible()
    await expect(page.getByRole('link', { name: 'Tell us what you want to improve.', exact: true })).toHaveAttribute('href', /\/en\/contact\?.*quick=outcome/)
    await expect(page.getByText('Enterprise experience. Independent perspective. Hands-on delivery.')).toBeVisible()
    await page.getByRole('link', { name: 'Explore our capabilities', exact: true }).click()
    await expect(page).toHaveURL(/#capabilities$/)
    await expect(page.locator('#capabilities article').getByRole('heading', { level: 3 })).toHaveText([
      'Choose the right technology.',
      'Bring technology to market.',
      'Build technology that works for you.',
    ])
    await page.getByRole('link', { name: 'For technology providers', exact: true }).click()
    await expect(page).toHaveURL(/#technology-providers$/)
    await expect(page.getByRole('heading', { name: 'Validate your solution and bring it to market.' })).toBeVisible()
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

  test('homepage follows the progressive customer journey', async ({ page }) => {
    await page.goto('/en')
    const sectionIds = ['lanes', 'capabilities', 'customer-example', 'starting-points']
    const positions = await Promise.all(sectionIds.map(async (id) => (await page.locator(`#${id}`).boundingBox())!.y))
    expect(positions).toEqual([...positions].sort((a, b) => a - b))
  })

  test('capabilities disclose one pillar at a time and retain every destination', async ({ page }) => {
    await page.goto('/en')
    const capabilities = page.locator('#capabilities')
    const capabilityCards = capabilities.locator('article')
    const toggles = capabilities.getByRole('button', { name: 'Explore this capability' })

    await expect(toggles).toHaveCount(3)
    await expect(capabilities.getByText('Enterprise technology strategy')).toBeHidden()

    await toggles.nth(0).focus()
    await page.keyboard.press('Enter')
    await expect(capabilities.getByText('Enterprise technology strategy')).toBeVisible()
    await expect(capabilities.getByRole('link', { name: 'Enterprise technology strategy' })).toHaveAttribute('href', '/en/services/technology-advisory')

    await capabilityCards.nth(1).getByRole('button').click()
    await expect(capabilities.getByText('Enterprise technology strategy')).toBeHidden()
    await expect(capabilities.getByText('Product strategy')).toBeVisible()
    await expect(capabilities.getByRole('link', { name: 'Technical validation' })).toHaveAttribute('href', '/en/partners/evaluation-standard')

    await capabilityCards.nth(2).getByRole('button').click()
    await expect(capabilities.getByText('Product strategy')).toBeHidden()
    await expect(capabilities.getByRole('link', { name: 'Custom applications' })).toHaveAttribute('href', '/en/services/digital-products')
    await expect(capabilities.getByRole('link', { name: 'SEO, AEO and GEO' })).toHaveAttribute('href', '/en/services/search-ai-visibility')
    await expect(capabilities.getByRole('link', { name: 'Tell us what you want to achieve.' })).toHaveAttribute('href', /\/en\/contact\?.*home_capabilities_unsure/)

    const retainedDestinations = [
      '/en/services/technology-advisory',
      '/en/services/unified-communications-contact-centres-ai-employees',
      '/en/services/security-risk-compliance',
      '/en/services/ai-agents',
      '/en/services/business-advisory',
      '/en/services/digital-products',
      '/en/partners/evaluation-standard',
      '/en/partners',
      '/en/services/automation',
      '/en/services/digital',
      '/en/services/search-ai-visibility',
    ]
    const capabilityHrefs = await capabilities.locator('a').evaluateAll((links) => links.map((link) => link.getAttribute('href')))
    for (const destination of retainedDestinations) expect(capabilityHrefs).toContain(destination)
  })

  test('capability details are present in prerendered HTML', async ({ request }) => {
    const response = await request.get('/en')
    const html = await response.text()
    expect(html).toContain('Enterprise technology strategy')
    expect(html).toContain('Proof-of-concept development')
    expect(html).toContain('SEO, AEO and GEO')
  })

  test('capability cards adapt across desktop, tablet and mobile', async ({ page }) => {
    const cardPositions = async () => page.locator('#capabilities article').evaluateAll((cards) =>
      cards.slice(0, 3).map((card) => {
        const rect = card.getBoundingClientRect()
        return { x: Math.round(rect.x), y: Math.round(rect.y) }
      }),
    )

    await page.setViewportSize({ width: 1280, height: 900 })
    await page.goto('/en')
    let positions = await cardPositions()
    expect(new Set(positions.map(({ x }) => x)).size).toBe(3)
    expect(new Set(positions.map(({ y }) => y)).size).toBe(1)

    await page.setViewportSize({ width: 768, height: 900 })
    positions = await cardPositions()
    expect(positions[0].y).toBe(positions[1].y)
    expect(positions[2].y).toBeGreaterThan(positions[0].y)

    await page.setViewportSize({ width: 390, height: 844 })
    positions = await cardPositions()
    expect(new Set(positions.map(({ x }) => x)).size).toBe(1)
    expect(positions[0].y).toBeLessThan(positions[1].y)
    expect(positions[1].y).toBeLessThan(positions[2].y)
  })

  test('capability interactions emit analytics events', async ({ page }) => {
    const events: { name: string; parameters: Record<string, string> }[] = []
    await page.exposeFunction('captureCapabilityEvent', (name: string, parameters: Record<string, string>) => events.push({ name, parameters }))
    await page.addInitScript(() => {
      const analyticsWindow = window as typeof window & {
        gtag?: (command: string, name: string, parameters: Record<string, string>) => void
        captureCapabilityEvent: (name: string, parameters: Record<string, string>) => void
      }
      analyticsWindow.gtag = (command, name, parameters) => {
        if (command === 'event') analyticsWindow.captureCapabilityEvent(name, parameters)
      }
    })

    await page.goto('/en')
    const capabilities = page.locator('#capabilities')
    await capabilities.getByRole('button', { name: 'Explore this capability' }).first().click()
    await capabilities.getByRole('link', { name: 'Enterprise technology strategy' }).click()

    await expect.poll(() => events.some(({ name, parameters }) => name === 'home_capability_pillar_expand' && parameters.pillar === 'advisory')).toBe(true)
    await expect.poll(() => events.some(({ name, parameters }) => name === 'home_capability_link_click' && parameters.capability === 'strategy')).toBe(true)

    await page.goto('/en')
    await page.locator('#capabilities').getByRole('link', { name: 'Tell us what you want to achieve.' }).click()
    await expect.poll(() => events.some(({ name, parameters }) => name === 'home_capability_cta_click' && parameters.location === 'home_capabilities')).toBe(true)
  })

  test('business outcomes and visibility positioning are present in English', async ({ page }) => {
    await page.goto('/en')

    await expect(page.getByRole('heading', { name: 'Attract more customers' })).toBeVisible()
    await expect(page.getByRole('heading', { name: 'Stabilize and run operations' })).toBeVisible()
    await expect(page.getByRole('heading', { name: 'Choose technology with confidence' })).toBeVisible()
    await expect(page.getByRole('heading', { name: 'Reduce security and compliance risk' })).toBeVisible()
    await expect(page.locator('#lanes').getByText(/replace our phone or contact centre system/)).toBeVisible()
    await expect(page.locator('#lanes').getByText(/customer portal that connects to the tools we already use/)).toBeVisible()
    await expect(page.locator('#lanes').getByRole('heading', { level: 3 })).toHaveCount(4)
  })

  test('new homepage positioning has French parity', async ({ page }) => {
    await page.goto('/fr')

    await expect(page.getByRole('heading', { level: 1 })).toHaveAccessibleName('Choisissez la bonne technologie. Mettez-la au service de votre entreprise.')
    await expect(page.getByRole('link', { name: 'Dites-nous ce que vous souhaitez améliorer.', exact: true })).toHaveAttribute('href', /\/fr\/contact\?.*quick=outcome/)
    await expect(page.getByRole('link', { name: 'Pour les fournisseurs de technologies', exact: true })).toHaveAttribute('href', '#technology-providers')
    await expect(page.locator('#lanes').getByText(/portail client qui s’intègre à nos outils actuels/)).toBeVisible()
    await expect(page.getByRole('link', { name: 'Explorer nos expertises' })).toBeVisible()
    await expect(page.getByText('Partenariats technologiques et commercialisation', { exact: true })).toBeVisible()
    await expect(page.getByRole('heading', { name: 'Commercialisez votre technologie.' })).toBeVisible()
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
    await page.getByRole('link', { name: 'Tell us what you want to improve.', exact: true }).click()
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
