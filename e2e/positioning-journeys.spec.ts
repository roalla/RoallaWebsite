import { expect, test } from '@playwright/test'

for (const locale of ['en', 'fr'] as const) {
  test(`homepage connects buyers and providers to distinct paths (${locale})`, async ({ page }) => {
    await page.goto(`/${locale}`)
    const main = page.locator('#main-content')
    await expect(main.locator('#lanes a[href$="/services/business-technology-risk"]')).toBeVisible()
    await expect(main.locator('#home-evidence-title')).toBeVisible()
    await main.locator('a[href$="/partners/commercialization"]').click()
    await expect(page).toHaveURL(`/${locale}/partners/commercialization`)
    await main.locator('#start a').click()
    await expect(page.locator('#requested-offer')).toContainText(locale === 'fr' ? 'Commercialisation de technologies' : 'Technology Commercialization')
    await expect(page.locator('#field-goal')).toBeVisible()

    await page.route('**/api/consultation-request', async (route) => {
      await route.fulfill({ json: { success: true } })
    })
    await page.locator('#field-name').fill('Test Contact')
    await page.locator('#field-email').fill('contact@example.com')
    await page.locator('#field-company').fill('Example Business')
    await page.locator('#field-timeline').selectOption('exploring')
    const request = page.waitForRequest((candidate) => candidate.url().endsWith('/api/consultation-request') && candidate.method() === 'POST')
    await main.locator('button[type="submit"]').click()
    const payload = (await request).postDataJSON()
    expect(payload).toMatchObject({ intent: 'consulting', consultingFocus: 'technology', company: 'Example Business' })
    expect(payload.lightMode).toBeUndefined()
    expect(payload.sourcePage).toContain('offer=technology-commercialization')
  })
}

test('the French sovereignty action is usable on a narrow screen', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 })
  await page.goto('/fr/services/canadian-digital-sovereignty')
  const action = page.getByRole('link', { name: 'Discuter d’une revue de souveraineté', exact: true })
  await action.click({ trial: true })
  await action.click()
  await expect(page.locator('#requested-offer')).toContainText('Revue de souveraineté numérique canadienne')
})
