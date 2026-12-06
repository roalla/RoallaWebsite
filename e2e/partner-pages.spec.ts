import { expect, test } from '@playwright/test'

const pages = ['evaluation-standard', 'compensation', 'strategic-relationships', 'delivery-platforms', 'technology-providers']

for (const locale of ['en', 'fr']) {
  test(`partner pages offer a compact, keyboard-accessible overview in ${locale}`, async ({ page }) => {
    await page.setViewportSize({ width: 360, height: 800 })
    await page.emulateMedia({ reducedMotion: 'reduce' })

    for (const slug of pages) {
      await page.goto(`/${locale}/partners/${slug}`)
      const hero = page.locator('header').filter({ has: page.locator('h1') })
      await expect(hero.getByRole('heading', { level: 1 })).toBeVisible()
      await expect(hero.locator('a[href*="/contact"]')).toHaveCount(1)
      await expect(hero.locator('.partners-hero-media')).toHaveCSS('animation-name', 'none')
      const tiles = page.locator('details[name="service-outcomes"]')
      await expect(tiles).toHaveCount(3)
      await expect(page.locator('details[name="service-outcomes"][open]')).toHaveCount(0)
      await tiles.first().locator('summary').press('Enter')
      await expect(tiles.first()).toHaveAttribute('open', '')
      await tiles.nth(1).locator('summary').press('Enter')
      await expect(tiles.first()).not.toHaveAttribute('open', '')
      expect(await page.locator('html').evaluate((html) => html.scrollWidth)).toBeLessThanOrEqual(360)
    }
  })
}

test('partner directory jump, search and listing details remain usable', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'no-preference' })
  await page.goto('/en/partners/technology-providers')
  await expect(page.locator('.partners-hero-media')).toHaveCSS('animation-name', 'partner-hero-settle')
  await page.getByRole('link', { name: 'Browse the directory' }).click()
  await expect(page).toHaveURL(/#partner-directory$/)
  await page.getByRole('searchbox', { name: 'Search partners' }).fill('Dialpad')
  const listing = page.locator('#dialpad')
  await expect(listing.getByRole('heading', { name: 'Dialpad' })).toBeVisible()
  await listing.locator('summary').filter({ hasText: 'For procurement' }).click()
  await expect(listing.getByRole('link', { name: /compare/i })).toBeVisible()
})

test('evaluation print tools and the Alliance Network deep link remain reachable', async ({ page }) => {
  await page.goto('/en/partners/evaluation-standard')
  await page.getByText('Method, checklist and printable tools', { exact: true }).click()
  await expect(page.getByRole('button', { name: 'Print sample scorecard' })).toBeVisible()

  await page.goto('/en/partners/strategic-relationships#alliance-network')
  const alliance = page.locator('#alliance-network')
  await expect(alliance.getByRole('heading')).toBeVisible()
  await alliance.getByText('Related ROALLA services', { exact: true }).click()
  await expect(alliance.locator('a[href="/en/services/security-risk-compliance"]')).toBeVisible()
})
