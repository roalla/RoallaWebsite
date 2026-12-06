import { expect, test } from '@playwright/test'

test.describe('Outcome-led service pages', () => {
  test.use({ viewport: { width: 360, height: 800 }, reducedMotion: 'reduce' })

  for (const locale of ['en', 'fr']) {
    test(`digital services start with three expandable outcomes in ${locale}`, async ({ page }) => {
      const destinations = {
        digital: 'contact',
        automation: 'automation-opportunity-review',
        'ai-agents': 'ai-agent-readiness-review',
        'managed-optimization': 'digital-asset-health-review',
        'security-risk-compliance': 'contact',
      }
      for (const [service, destination] of Object.entries(destinations)) {
        await page.goto(`/${locale}/services/${service}`)
        const tiles = page.locator('details[name="service-outcomes"]')
        await expect(tiles).toHaveCount(3)
        await expect(page.locator('details[name="service-outcomes"][open]')).toHaveCount(0)
        const hero = page.locator('header').filter({ has: page.locator('h1') })
        await expect(hero.getByRole('link')).toHaveCount(1)
        await expect(hero.getByRole('link')).toHaveAttribute('href', new RegExp(`^/${locale}/${destination}(?:\\?|$)`))
        const tile = tiles.first()
        await tile.locator('summary').press('Enter')
        await expect(tile).toHaveAttribute('open', '')
        expect(await page.locator('html').evaluate((html) => html.scrollWidth)).toBeLessThanOrEqual(360)
      }
    })
  }

  test('event technology connects objectives, measurement, and inquiry', async ({ page }) => {
    await page.goto('/en/services/digital-events')
    await expect(page.getByRole('heading', { level: 1, name: 'Make every event work harder for your business.' })).toBeVisible()
    await expect(page.getByRole('heading', { name: 'Technology that improves every interaction' })).toBeVisible()
    await expect(page.getByText('Illustrative data only.')).toBeHidden()
    await page.getByText('See sample metrics and estimate ROI', { exact: true }).click()
    await expect(page.getByText('Illustrative data only.')).toBeVisible()
    await page.getByRole('link', { name: 'Choose my objectives' }).click()
    await page.getByRole('button', { name: 'Take orders or payments' }).click()
    const inquiry = page.getByRole('link', { name: 'Discuss this event plan' })
    await expect(inquiry).toHaveAttribute('href', /intent=digital-events/)
    await expect(inquiry).toHaveAttribute('href', /objectives=/)
  })

  test('French event technology keeps equivalent outcome sections', async ({ page }) => {
    await page.goto('/fr/services/digital-events')
    await expect(page.getByRole('heading', { level: 1, name: 'Faites travailler chaque événement davantage pour votre entreprise.' })).toBeVisible()
    await expect(page.getByRole('heading', { name: 'Une technologie qui améliore chaque interaction' })).toBeVisible()
  })

  test('visibility page connects discovery to demand and improvement', async ({ page }) => {
    await page.goto('/en/services/search-ai-visibility')
    await expect(page.getByRole('heading', { name: 'From discovery to qualified demand' })).toBeVisible()
    const tile = page.locator('summary').filter({ hasText: 'Help customers find you' })
    await expect(tile.locator('img')).toBeVisible()
    await expect(page.getByText('Be discovered', { exact: true })).toBeHidden()
    await tile.focus()
    await tile.press('Enter')
    await expect(page.getByText('Be discovered', { exact: true })).toBeVisible()
    await page.getByText('How the work is done and measured', { exact: true }).click()
    await expect(page.getByRole('heading', { name: 'Connect discovery to the decision—not just to a visit' })).toBeVisible()
  })

  test('communications page covers access, resolution, continuity, cost, and measurement', async ({ page }) => {
    await page.goto('/en/services/unified-communications-contact-centres-ai-employees')
    await expect(page.getByRole('heading', { name: 'Make every customer contact count' })).toBeVisible()
    await page.getByRole('combobox', { name: 'Business challenge selector' }).selectOption('legacy')
    await expect(page.getByRole('link', { name: 'Bring this challenge to ROALLA' })).toHaveAttribute('href', /selected_problem=legacy/)
    await page.getByText('Measure the change in business terms', { exact: true }).first().click()
    await expect(page.getByRole('heading', { name: 'Measure the change in business terms' })).toBeVisible()
    await page.locator('summary').filter({ hasText: 'Keep service reliable' }).click()
    await expect(page.getByText('Cost clarity', { exact: true })).toBeVisible()
  })

  test('service aliases redirect to localized canonical routes', async ({ page }) => {
    await page.goto('/en/services/event-technology-enablement')
    await expect(page).toHaveURL(/\/en\/services\/digital-events$/)
    await page.goto('/fr/services/search-visibility')
    await expect(page).toHaveURL(/\/fr\/services\/search-ai-visibility$/)
    await page.goto('/en/services/communications')
    await expect(page).toHaveURL(/\/en\/services\/unified-communications-contact-centres-ai-employees$/)
  })
})
