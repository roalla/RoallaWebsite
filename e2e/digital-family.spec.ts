import { expect, test } from '@playwright/test'

const productUrls = [
  'https://www.roaflow.com/',
  'https://www.pitchhotshot.com/',
  'https://www.hockeygaze.com/',
  'https://www.my360vision.com/en',
  'https://www.legemio.com/',
  'https://www.4theblueprint.com/',
  'https://www.grcstatus.com/',
]

test.describe('ROALLA Digital Family', () => {
  test('separates the owned product family from portfolio work and lists exactly seven products', async ({ page }) => {
    await page.goto('/en/digital-family')

    await expect(page.getByRole('heading', { level: 1, name: 'The ROALLA Digital Family' })).toBeVisible()
    await expect(page.getByRole('heading', { name: 'Digital Family', exact: true })).toBeVisible()
    await expect(page.getByRole('heading', { name: 'Digital Portfolio', exact: true })).toBeVisible()

    const cards = page.locator('#products article')
    await expect(cards).toHaveCount(7)

    for (const url of productUrls) {
      await expect(page.locator(`#products a[href="${url}"]`)).toHaveCount(1)
    }

    await expect(page.locator('footer').getByRole('link', { name: 'ROALLA Digital Family' })).toHaveAttribute('href', '/en/digital-family')
  })

  test('renders the French experience and localized metadata', async ({ page }) => {
    await page.goto('/fr/digital-family')

    await expect(page.getByRole('heading', { level: 1, name: 'La famille numérique ROALLA' })).toBeVisible()
    await expect(page.locator('#products article')).toHaveCount(7)
    await expect(page).toHaveTitle(/Famille numérique : produits développés par ROALLA/)
    await expect(page.locator('link[rel="canonical"]')).toHaveAttribute('href', 'https://www.roalla.com/fr/digital-family')
  })

  test('publishes a seven-item product list and remains usable on mobile', async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 })
    await page.goto('/en/digital-family')

    const itemListJson = await page.locator('script[type="application/ld+json"]').evaluateAll((scripts) =>
      scripts
        .map((script) => JSON.parse(script.textContent || '{}'))
        .flatMap((value) => (Array.isArray(value) ? value : [value]))
        .find((value) => value['@type'] === 'ItemList'),
    )

    expect(itemListJson.numberOfItems).toBe(7)
    expect(itemListJson.itemListElement).toHaveLength(7)
    const overflow = await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth)
    expect(overflow).toBeLessThanOrEqual(1)
  })
})
