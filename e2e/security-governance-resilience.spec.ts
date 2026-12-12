import { expect, test } from '@playwright/test'

const routes = [
  '/services/business-technology-risk',
  '/insights/saas-ai-business-technology-risk',
  '/partners/evaluation-standard',
  '/services/technology-advisory',
] as const

for (const locale of ['en', 'fr'] as const) {
  test.describe(`security, governance and resilience (${locale})`, () => {
    for (const route of routes) {
      test(`${route} renders with a usable semantic structure`, async ({ page }) => {
        const response = await page.goto(`/${locale}${route}`)
        expect(response?.ok()).toBeTruthy()
        await expect(page.locator('html')).toHaveAttribute('lang', locale)
        await expect(page.getByRole('heading', { level: 1 })).toHaveCount(1)
        await expect(page.locator('main')).toHaveCount(1)
        await expect(page.locator('a[href=""], a[href="#"]')).toHaveCount(0)
      })
    }

    test('sovereignty hero has a readable title and an adaptive header', async ({ page }) => {
      await page.goto(`/${locale}/services/canadian-digital-sovereignty`)
      const title = page.getByRole('heading', { level: 1 })
      const header = page.getByRole('banner')
      await expect(title).toHaveCSS('color', 'rgb(255, 255, 255)')
      await expect(header).toHaveAttribute('data-header-over-dark', 'true')

      await title.locator('xpath=ancestor::section').evaluate((hero) => {
        window.scrollTo({ top: hero.getBoundingClientRect().bottom + window.scrollY + 8, behavior: 'instant' })
      })
      await expect(header).toHaveAttribute('data-header-over-dark', 'false')
      await page.evaluate(() => window.scrollTo({ top: 0, behavior: 'instant' }))
      await expect(header).toHaveAttribute('data-header-over-dark', 'true')
    })

    test('assessment routes into the security inquiry with context', async ({ page }) => {
      await page.goto(`/${locale}/services/business-technology-risk`)
      await expect(page.locator('main section').first()).toHaveAttribute('data-header-tone', 'dark')
      await expect(page.getByRole('banner')).toHaveAttribute('data-header-over-dark', 'true')
      const inquiry = page.locator('a[href*="/contact"][href*="intent=security"]').first()
      await expect(inquiry).toBeVisible()
      await inquiry.click()
      await expect(page).toHaveURL(/\/contact\?.*intent=security/)
      await expect(page.getByRole('heading', { level: 1, name: locale === 'fr' ? /décrivez le résultat recherché/i : /describe the outcome you need/i })).toBeVisible()
    })

    test('framework and research links resolve', async ({ page }) => {
      await page.goto(`/${locale}/services/technology-advisory`)
      const framework = page.getByRole('heading', { name: locale === 'fr' ? /sécurité, gouvernance et résilience/i : /security, governance and resilience/i })
      await expect(framework).toBeVisible()
      const links = page.locator('a[href*="business-technology-risk"], a[href*="saas-ai-business-technology-risk"]')
      await expect(links).toHaveCount(2)
      for (const href of await links.evaluateAll((anchors) => anchors.map((anchor) => (anchor as HTMLAnchorElement).href))) {
        const response = await page.request.get(href)
        expect(response.ok(), href).toBeTruthy()
      }
    })
  })
}
