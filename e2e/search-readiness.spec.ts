import { expect, test } from '@playwright/test'

test('crawlers receive consistent policy and working article links', async ({ request }) => {
  const robots = await request.get('/robots.txt')
  expect(await robots.text()).toMatch(/User-Agent: OAI-SearchBot\s+Allow: \//i)
  expect(await robots.text()).toMatch(/User-Agent: GPTBot\s+Disallow: \//i)

  const guide = await (await request.get('/llms.txt')).text()
  expect(guide).toContain('Ask ROALLA is a bilingual voice and text guide')

  for (const [oldPath, canonicalPath] of [
    ['/en/insights/web-development-outlook-2027', '/en/insights/web-development-digital-experience-outlook-2027'],
    ['/fr/insights/unified-communications-outlook-2027', '/fr/insights/unified-communications-contact-centre-outlook-2027'],
  ]) {
    const redirect = await request.get(oldPath, { maxRedirects: 0 })
    expect(redirect.status()).toBe(308)
    expect(redirect.headers().location).toBe(canonicalPath)
    expect((await request.get(canonicalPath)).status()).toBe(200)
  }
})

test('trades page opens the service-call demo and returns focus on mobile', async ({ page }) => {
  await page.setViewportSize({ width: 360, height: 800 })
  await page.route('**/api/ask-roalla/knowledge', (route) => route.fulfill({ status: 503 }))
  await page.goto('/en/industries/trades-field')
  await expect(page).toHaveTitle(/AI Receptionist.*Trades/)
  await page.getByText('How an after-hours call reaches dispatch', { exact: true }).click()
  const launch = page.getByRole('button', { name: 'Try the trades call demo with Ask ROALLA' })
  await launch.click()
  const demo = page.getByRole('dialog', { name: 'Ask ROALLA' })
  await expect(demo.getByRole('button', { name: 'Use sample reply' })).toBeVisible()
  await page.keyboard.press('Escape')
  await expect(demo).toBeHidden()
  await expect(launch).toBeFocused()
})

test('service and free assessment have distinct, linked French search intents', async ({ page }) => {
  await page.goto('/fr/services/search-ai-visibility')
  await expect(page).toHaveTitle(/Services SEO/)
  const hero = page.locator('header').filter({ has: page.locator('h1') })
  await expect(hero.getByRole('link', { name: 'Discuter du référencement et de la visibilité IA' })).toHaveAttribute('href', /\/fr\/contact\?/)
  await hero.getByRole('link', { name: 'Lancer l’évaluation Web et IA gratuite' }).click()
  await expect(page).toHaveTitle(/Vérification gratuite/)
  await expect(page.getByRole('link', { name: 'Voir les services SEO et visibilité IA' })).toHaveAttribute('href', '/fr/services/search-ai-visibility')
})

test('website design and advisory expose service data in the initial HTML', async ({ request }) => {
  for (const [path, title, service] of [
    ['/en/website-design', 'Bilingual Business Website Design', 'Business Website Design'],
    ['/en/services/technology-advisory', 'Technology Advisory &amp; Vendor Selection', 'Technology Advisory and Solution Sourcing'],
  ]) {
    const response = await request.get(path)
    expect(response.status()).toBe(200)
    const html = await response.text()
    expect(html).toContain(`<title>${title}`)
    expect(html).toContain(`"serviceType":"${service}"`)
  }
})
