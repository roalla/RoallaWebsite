import { expect, test } from '@playwright/test'

for (const locale of ['en', 'fr']) {
  test(`independence page offers a compact, keyboard-accessible overview in ${locale}`, async ({ page }) => {
    await page.setViewportSize({ width: 360, height: 800 })
    await page.emulateMedia({ reducedMotion: 'reduce' })
    await page.goto(`/${locale}/partners/evaluation-standard`)
    const hero = page.locator('header').filter({ has: page.locator('h1') })
    await expect(hero.getByRole('heading', { level: 1 })).toBeVisible()
    await expect(hero.locator('a[href*="/contact"]')).toHaveCount(1)
    await expect(hero.locator('.partners-hero-media')).toHaveCSS('animation-name', 'none')
    const tiles = page.locator('#evaluation details[name="service-outcomes"]')
    await expect(tiles).toHaveCount(3)
    await tiles.first().locator('summary').press('Enter')
    await expect(tiles.first()).toHaveAttribute('open', '')
    await expect(page.locator('#compensation')).toBeAttached()
    expect(await page.locator('html').evaluate((html) => html.scrollWidth)).toBeLessThanOrEqual(360)
  })
}

test('retired partner pages redirect to their new home', async ({ page }) => {
  for (const [from, to] of [
    ['/en/partners/technology-providers', /\/en\/partners#technology-providers$/],
    ['/en/partners/delivery-platforms', /\/en\/partners#technology-providers$/],
    ['/en/partners/strategic-relationships', /\/en\/partners#strategic-relationships$/],
    ['/en/partners/compensation', /\/en\/partners\/evaluation-standard#compensation$/],
  ] as const) {
    await page.goto(from)
    await expect(page).toHaveURL(to)
  }
})

test('partner directory search and listing details remain usable', async ({ page }) => {
  await page.goto('/en/partners')
  await page.getByRole('link', { name: 'Providers and delivery partners' }).click()
  await expect(page).toHaveURL(/#technology-providers$/)
  await page.getByRole('searchbox', { name: 'Search partners' }).fill('Dialpad')
  const listing = page.locator('#dialpad')
  await expect(listing.getByRole('heading', { name: 'Dialpad' })).toBeVisible()
  await listing.locator('summary').filter({ hasText: 'For procurement' }).click()
  await expect(listing.getByRole('link', { name: /compare/i })).toBeVisible()
})

test('evaluation print tools and the Alliance Network details remain reachable', async ({ page }) => {
  await page.goto('/en/partners/evaluation-standard')
  await page.getByText('Full method, checklist and printable tools', { exact: true }).click()
  await expect(page.getByRole('button', { name: 'Print sample scorecard' })).toBeVisible()

  await page.goto('/en/partners#strategic-relationships')
  await page.getByText('See Telarus and Alliance Network details', { exact: true }).click()
  const alliance = page.locator('#alliance-network')
  await expect(alliance.getByRole('heading').first()).toBeVisible()
  await alliance.getByText('Related ROALLA services', { exact: true }).click()
  await expect(alliance.locator('a[href="/en/services/security-risk-compliance"]')).toBeVisible()
})
