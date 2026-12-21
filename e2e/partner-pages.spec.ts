import { expect, test } from '@playwright/test'

for (const locale of ['en', 'fr']) {
  test(`independence page shows steps, payment facts and open FAQs on mobile in ${locale}`, async ({ page }) => {
    await page.setViewportSize({ width: 360, height: 800 })
    await page.emulateMedia({ reducedMotion: 'reduce' })
    await page.goto(`/${locale}/partners/evaluation-standard`)
    const hero = page.locator('header').filter({ has: page.locator('h1') })
    await expect(hero.getByRole('heading', { level: 1 })).toBeVisible()
    await expect(hero.locator('a[href*="/contact"]')).toHaveCount(1)
    await expect(hero.locator('.partners-hero-media')).toHaveCSS('animation-name', 'none')
    await expect(page.locator('#evaluation ol > li')).toHaveCount(3)
    await expect(page.locator('#compensation ul > li')).toHaveCount(3)
    await expect(page.locator('#partners-enterprise-faq-heading')).toBeVisible()
    await expect(page.locator('details #partners-enterprise-faq-heading')).toHaveCount(0)
    await expect(page.locator('details#procurement')).not.toHaveAttribute('open', '')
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

test('partners are grouped by need with direct website links', async ({ page }) => {
  await page.setViewportSize({ width: 360, height: 800 })
  await page.goto('/en/partners')
  for (const group of ['Phones and contact centres', 'Cybersecurity', 'Connectivity and data centres', 'Cloud and managed services']) {
    await expect(page.getByRole('heading', { name: group, level: 3 })).toBeVisible()
  }
  await expect(page.locator('#technology-providers li[id]')).toHaveCount(9)
  const dialpad = page.locator('#dialpad')
  await expect(dialpad.getByText('Dialpad', { exact: true })).toBeVisible()
  await expect(dialpad.getByRole('link')).toHaveAttribute('target', '_blank')
  await expect(page.locator('#strategic-relationships a[href*="/contact"]')).toBeVisible()
  expect(await page.locator('html').evaluate((html) => html.scrollWidth)).toBeLessThanOrEqual(360)
})

test('group pills filter the partner list', async ({ page }) => {
  await page.setViewportSize({ width: 360, height: 800 })
  await page.goto('/en/partners')
  const filters = page.getByRole('group', { name: 'Filter partners by need' })
  await expect(filters.getByRole('button', { name: /^All/ })).toHaveAttribute('aria-pressed', 'true')

  await filters.getByRole('button', { name: /^Cybersecurity/ }).click()
  await expect(filters.getByRole('button', { name: /^Cybersecurity/ })).toHaveAttribute('aria-pressed', 'true')
  await expect(page.locator('#fieldEffect')).toBeVisible()
  await expect(page.locator('#dialpad')).toBeHidden()

  await filters.getByRole('button', { name: /^All/ }).click()
  await expect(page.locator('#dialpad')).toBeVisible()
  expect(await page.locator('html').evaluate((html) => html.scrollWidth)).toBeLessThanOrEqual(360)
})

test('procurement details stay available behind one toggle', async ({ page }) => {
  await page.goto('/en/partners/evaluation-standard')
  await page.getByText('For procurement teams: full method, scorecard and fee terms', { exact: true }).click()
  await expect(page.getByRole('button', { name: 'Print sample scorecard' })).toBeVisible()
})
