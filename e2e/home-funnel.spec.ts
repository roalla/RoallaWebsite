import { test, expect, type Page } from '@playwright/test'

type CapturedEvent = { name: string; parameters: Record<string, string> }

async function captureAnalytics(page: Page) {
  const events: CapturedEvent[] = []
  await page.exposeFunction('captureHomeEvent', (name: string, parameters: Record<string, string>) => events.push({ name, parameters }))
  await page.addInitScript(() => {
    const analyticsWindow = window as typeof window & {
      gtag?: (command: string, name: string, parameters: Record<string, string>) => void
      captureHomeEvent: (name: string, parameters: Record<string, string>) => void
    }
    Object.defineProperty(analyticsWindow, 'gtag', {
      configurable: true,
      get: () => (command: string, name: string, parameters: Record<string, string>) => {
        if (command === 'event') analyticsWindow.captureHomeEvent(name, parameters)
      },
      set: () => undefined,
    })
  })
  return events
}

test.describe('Homepage funnel', () => {
  test('hero leads with the outcome and offers both next steps', async ({ page }) => {
    await page.goto('/en')
    await expect(page.getByRole('heading', { level: 1 })).toHaveAccessibleName('Start with the outcome. We’ll bring the process and technology.')
    const main = page.getByRole('main')
    await expect(main.getByRole('link', { name: 'Tell us your goal' }).first()).toHaveAttribute('href', '/en#contact')
    await expect(main.getByRole('link', { name: 'Not sure? Take the 5-minute assessment' })).toHaveAttribute('href', '/en/assessment')
    await expect(main.getByRole('link', { name: 'For technology providers', exact: true })).toHaveAttribute('href', '/en/outcomes/bring-your-technology-to-market')
  })

  test('sections follow the outcome, approach, insights, contact journey', async ({ page }) => {
    await page.goto('/en')
    const ids = ['outcomes', 'approach', 'insights', 'contact']
    const positions = await Promise.all(ids.map(async (id) => (await page.locator(`#${id}`).boundingBox())!.y))
    expect(positions).toEqual([...positions].sort((a, b) => a - b))
  })

  test('outcome cards link to their outcome pages', async ({ page }) => {
    await page.goto('/en')
    const outcomes = page.locator('#outcomes')
    await expect(outcomes.getByRole('heading', { level: 3 })).toHaveText([
      'Attract more customers',
      'Improve how work gets done',
      'Choose technology with confidence',
      'Protect your data and manage risk',
      'Bring your technology to market',
    ])
    for (const slug of ['attract-more-customers', 'improve-how-work-gets-done', 'choose-technology-with-confidence', 'protect-your-data', 'bring-your-technology-to-market']) {
      await expect(outcomes.locator(`a[href="/en/outcomes/${slug}"]`)).toHaveCount(1)
    }
  })

  test('audience chips highlight the relevant outcomes', async ({ page }) => {
    const events = await captureAnalytics(page)
    await page.goto('/en')
    const chips = page.locator('#outcomes').getByRole('group', { name: 'Who we help' }).getByRole('button')
    await expect(chips.first()).toHaveAttribute('aria-pressed', 'true')
    await chips.nth(1).click()
    await expect(chips.nth(1)).toHaveAttribute('aria-pressed', 'true')
    await expect(page.locator('#outcomes').getByRole('status')).not.toBeEmpty()
    await expect.poll(() => events.some(({ name, parameters }) => name === 'outcome_selection' && parameters.source === 'home_audience_chips')).toBe(true)
  })

  test('insight tabs switch with the keyboard', async ({ page }) => {
    await page.goto('/en')
    const tabs = page.locator('#insights').getByRole('tab')
    await tabs.first().focus()
    await page.keyboard.press('ArrowRight')
    await expect(tabs.nth(1)).toHaveAttribute('aria-selected', 'true')
    await expect(tabs.nth(1)).toBeFocused()
    await expect(page.locator('#insights-panel').locator('a[href^="/en/insights/"]').first()).toBeVisible()
  })

  test('goal form carries the goal and email into the contact form', async ({ page }) => {
    const events = await captureAnalytics(page)
    await page.goto('/en')
    const contact = page.locator('#contact')
    await contact.locator('#goal-select').selectOption('workflow')
    await contact.locator('#goal-email').fill('goal@example.com')
    await contact.getByRole('button', { name: 'Tell us your goal' }).click()

    await expect(page).toHaveURL(/\/en\/contact\?/)
    const params = new URL(page.url()).searchParams
    expect(params.get('quick')).toBe('outcome')
    expect(params.get('email')).toBe('goal@example.com')
    expect(params.get('goal')).toBe('Improve how work gets done')
    expect(params.get('conversion_source')).toBe('home_goal_form')
    await expect(page.locator('#field-email')).toHaveValue('goal@example.com')
    await expect.poll(() => events.some(({ name, parameters }) => name === 'goal_form_submit' && parameters.goal === 'workflow')).toBe(true)
  })

  test('newsletter signup requires consent and confirms success', async ({ page }) => {
    let body: Record<string, unknown> | null = null
    await page.route('**/api/newsletter', async (route) => {
      body = route.request().postDataJSON()
      await route.fulfill({ json: { success: true } })
    })
    await page.goto('/en')
    const email = page.locator('#insight-email')
    await email.fill('reader@example.com')
    await email.press('Enter')
    expect(body).toBeNull()
    await page.locator('#insights').getByRole('checkbox').check()
    await page.locator('#insights').getByRole('button', { name: /subscribe/i }).click()
    await expect(page.locator('#insights').getByRole('status').last()).toBeVisible()
    expect(body).toMatchObject({ email: 'reader@example.com', consent: true, locale: 'en' })
  })

  test('French homepage has parity', async ({ page }) => {
    await page.goto('/fr')
    await expect(page.locator('html')).toHaveAttribute('lang', 'fr')
    await expect(page.getByRole('heading', { level: 1 })).toHaveAccessibleName('Commencez par le résultat. Nous apportons la démarche et la technologie.')
    await expect(page.locator('#outcomes').getByRole('heading', { level: 3 })).toHaveText([
      'Attirer plus de clients',
      'Améliorer la façon de travailler',
      'Choisir la technologie en toute confiance',
      'Protéger vos données et gérer les risques',
      'Commercialiser votre technologie',
    ])
    await expect(page.locator('#outcomes a[href="/fr/outcomes/protect-your-data"]')).toHaveCount(1)
    await expect(page.locator('#contact').getByRole('button', { name: 'Parlez-nous de votre objectif' })).toBeVisible()
  })
})
