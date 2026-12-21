import { expect, test } from '@playwright/test'

const copy = {
  en: { h1: 'Steven Robin and ROALLA', today: 'One accountable lead, backed by a specialist AI team', faq: 'Is ROALLA a one-person company?' },
  fr: { h1: 'Steven Robin et ROALLA', today: 'Un responsable unique, appuyé par une équipe d’IA spécialisée', faq: 'ROALLA est-elle une entreprise d’une seule personne?' },
}

for (const locale of ['en', 'fr'] as const) {
  test(`about page states who Steven is, how ROALLA works today and answers common questions in ${locale}`, async ({ page }) => {
    await page.setViewportSize({ width: 360, height: 800 })
    await page.emulateMedia({ reducedMotion: 'reduce' })
    await page.goto(`/${locale}/about`)

    await expect(page.locator('h1')).toHaveCount(1)
    await expect(page.getByRole('heading', { level: 1 })).toHaveText(copy[locale].h1)
    await expect(page.getByRole('heading', { name: copy[locale].today, level: 2 })).toBeVisible()
    await expect(page.locator('#today-heading').locator('xpath=ancestor::section').locator('a[href*="/services/ai-business-team"]')).toBeVisible()
    await expect(page.getByText(copy[locale].faq, { exact: true })).toBeVisible()

    const types = await page.locator('script[type="application/ld+json"]').evaluateAll((scripts) =>
      scripts.flatMap((s) => [JSON.parse(s.textContent ?? '{}')].flat().map((item) => item['@type'])),
    )
    expect(types).toEqual(expect.arrayContaining(['FAQPage', 'Person', 'AboutPage', 'BreadcrumbList']))
    expect(await page.locator('html').evaluate((html) => html.scrollWidth)).toBeLessThanOrEqual(360)
  })
}
