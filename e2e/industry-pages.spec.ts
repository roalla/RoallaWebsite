import { expect, test } from '@playwright/test'

for (const locale of ['en', 'fr']) {
  test(`all industry pages show three compact outcomes in ${locale}`, async ({ page }) => {
    await page.setViewportSize({ width: 360, height: 800 })
    await page.emulateMedia({ reducedMotion: 'reduce' })
    await page.goto(`/${locale}/industries`)
    const routes = await page.locator(`main a[href^="/${locale}/industries/"]`).evaluateAll((links) =>
      links.map((link) => link.getAttribute('href')!),
    )
    expect(new Set(routes).size).toBe(16)

    for (const route of routes) {
      expect((await page.goto(route))?.ok()).toBe(true)
      await expect(page.getByRole('heading', { level: 1 })).toBeVisible()
      const outcomes = page.locator('#industry-outcomes')
      const tiles = outcomes.locator('details[name="service-outcomes"]')
      await expect(tiles).toHaveCount(3)
      await expect(outcomes.locator('details[open]')).toHaveCount(0)
      expect((await outcomes.boundingBox())?.y).toBeLessThan(800)
      expect(await page.locator('html').evaluate((html) => html.scrollWidth)).toBeLessThanOrEqual(360)
    }
  })
}

test('the directory filters and an outcome opens the attributed service path', async ({ page }) => {
  await page.goto('/en/industries')
  const search = page.getByRole('searchbox', { name: 'Search industries' })
  await search.fill('logistics')
  await page.getByRole('combobox', { name: 'Industry group' }).selectOption('operations')
  await expect(page.getByRole('status').filter({ hasText: '1 result' })).toBeVisible()
  await page.getByRole('link', { name: /Transportation & Logistics/i }).click()
  const first = page.locator('#industry-outcomes details').first()
  await first.locator('summary').press('Enter')
  await first.getByRole('button', { name: 'See how it works' }).click()
  await expect(page).toHaveURL(/#path=ucaas$/)
  const detail = page.getByRole('region', { name: 'Selected service' })
  await expect(detail.getByRole('link')).toHaveAttribute('href', /industry=transportation-logistics/)
})
