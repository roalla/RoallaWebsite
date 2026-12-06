import { expect, test } from '@playwright/test'

test.describe('Outcome-led service pages', () => {
  test('event technology connects objectives, measurement, and inquiry', async ({ page }) => {
    await page.goto('/en/services/digital-events')
    await expect(page.getByRole('heading', { level: 1, name: 'Make every event work harder for your business.' })).toBeVisible()
    await expect(page.getByRole('heading', { name: 'Technology that improves every interaction' })).toBeVisible()
    await expect(page.getByText('Illustrative data only.')).toBeVisible()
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
    await expect(page.getByRole('heading', { name: 'Visibility should create a better path to qualified demand' })).toBeVisible()
    await expect(page.getByRole('heading', { name: 'Connect discovery to the decision—not just to a visit' })).toBeVisible()
  })

  test('communications page covers access, resolution, continuity, cost, and measurement', async ({ page }) => {
    await page.goto('/en/services/unified-communications-contact-centres-ai-employees')
    await expect(page.getByRole('heading', { name: 'Improve access, service and productivity—not just the phone system' })).toBeVisible()
    await expect(page.getByRole('heading', { name: 'Measure the change in business terms' })).toBeVisible()
    await expect(page.getByText('Continuity', { exact: true }).first()).toBeVisible()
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
