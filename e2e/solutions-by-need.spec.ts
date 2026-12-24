import { expect, test } from '@playwright/test'

for (const locale of ['en', 'fr'] as const) {
  test(`operations outcome agrees across navigation and pages (${locale})`, async ({ page }) => {
    const french = locale === 'fr'
    const outcome = french ? 'Améliorer la façon de travailler' : 'Improve how work gets done'
    const destination = `/${locale}/outcomes/improve-how-work-gets-done`
    await page.setViewportSize({ width: 1440, height: 900 })
    await page.goto(`/${locale}`)
    await expect(page.locator('#outcomes').getByRole('heading', { name: outcome })).toBeVisible()
    const navigation = page.getByRole('navigation', { name: french ? 'Principale' : 'Main' })
    await navigation.getByRole('button', { name: french ? 'Résultats' : 'Outcomes', exact: true }).click()
    await navigation.locator(`a[href="${destination}"]`).click()
    await expect(page).toHaveURL(destination)
    await expect(page.getByRole('heading', { level: 1, name: outcome })).toBeVisible()
    await expect(
      page.getByRole('link', { name: french ? 'Voir la solution détaillée' : 'View the detailed solution' }),
    ).toHaveAttribute('href', `/${locale}/solutions/automation-ai`)
  })

  test(`retired need pages redirect to their outcome pages (${locale})`, async ({ page }) => {
    for (const [group, slug] of [
      ['growth-visibility', 'attract-more-customers'],
      ['automation-ai', 'improve-how-work-gets-done'],
      ['experience-products', 'improve-how-work-gets-done'],
      ['security-compliance', 'protect-your-data'],
      ['execution', 'choose-technology-with-confidence'],
    ]) {
      await page.goto(`/${locale}/solutions/need/${group}`)
      await expect(page).toHaveURL(`/${locale}/outcomes/${slug}`)
    }
  })
}

test.describe('Solutions by Need', () => {
  test('central page presents guided outcomes linked to dedicated pages', async ({ page }) => {
    await page.goto('/en/solutions')

    await expect(page.getByRole('heading', { level: 1, name: 'What would you like to be better?' })).toBeVisible()
    await expect(page.locator('main img[alt^="My360Vision"]')).toHaveCount(2)
    await expect(page.locator('a[href="#published-work"]')).toHaveAttribute('href', '#published-work')
    await expect(page.getByRole('heading', { level: 2, name: 'See what ROALLA has built.' })).toBeVisible()
    await expect(page.locator('article').filter({ hasText: 'GRC Status' }).getByRole('link', { name: 'View the case study' })).toHaveAttribute('href', '/en/services/portfolio/grcstatus')
    await expect(page.getByRole('link', { name: 'Explore all websites and applications' })).toHaveAttribute('href', '/en/services/portfolio')
    await page.locator('#growth-visibility > summary').click()
    await page.locator('#growth-visibility').getByRole('button', { name: /Buyers can’t find us/ }).click()
    await expect(page.getByRole('link', { name: 'Improve visibility and conversion' })).toHaveAttribute('href', /^\/en\/solutions\/visibility/)
    await page.locator('#execution > summary').click()
    await page.locator('#execution').getByRole('button', { name: /Too many priorities are competing/ }).click()
    await expect(page.getByRole('link', { name: 'Set direction and priorities' })).toHaveAttribute('href', /^\/en\/solutions\/strategy/)
    await expect(page.getByRole('link', { name: 'Find your starting point' }).first()).toHaveAttribute('href', /^\/en\/assessment/)
  })

  test('mobile navigation exposes the outcome pages', async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 })
    await page.goto('/en')
    await page.getByRole('button', { name: 'Open menu' }).click()
    const mobileNav = page.getByRole('navigation', { name: 'Mobile' })
    await mobileNav.getByRole('button', { name: 'Outcomes', exact: true }).click()
    await expect(mobileNav.getByRole('link', { name: 'Attract more customers' })).toHaveAttribute('href', '/en/outcomes/attract-more-customers')
    await expect(mobileNav.getByRole('link', { name: 'Choose technology with confidence' })).toHaveAttribute('href', '/en/outcomes/choose-technology-with-confidence')
    await expect(mobileNav.locator('a[href="/en/solutions"]')).toBeVisible()
  })

  test('attract-more-customers keeps the website check and quote estimators', async ({ page }) => {
    await page.setViewportSize({ width: 1280, height: 900 })
    await page.goto('/en/outcomes/attract-more-customers')
    await expect(page.getByRole('link', { name: 'Free check and estimates' })).toHaveAttribute('href', '/en/outcomes/attract-more-customers#tools')
    const tools = page.locator('#tools')
    const guidance = tools.locator('.outcome-situation-guidance')

    await tools.getByRole('button', { name: /Buyers can’t find us/ }).click()
    await expect(guidance.getByRole('heading', { name: 'Buyers can’t find us', exact: true })).toBeVisible()
    await tools.getByLabel('Your website address').fill('example.com')
    await tools.getByRole('button', { name: /Check my website/ }).click()
    await expect(page).toHaveURL(/\/en\/tools\/digital-presence-snapshot\?.*url=/)

    await page.goBack()
    await expect(page.locator('#tools a[href^="/en/conversion-review-estimate"]')).toBeVisible()
    await page.locator('#tools').getByRole('button', { name: /Traffic doesn’t convert/ }).click()
    await expect(page.locator('#tools').getByLabel('Your website address')).toHaveCount(0)
    await page.locator('#tools').getByRole('button', { name: /Campaign emails aren’t reaching customers/ }).click()
    await expect(page.locator('#tools a[href^="/en/email-reach-estimate"]').first()).toBeVisible()
  })

  test('workflow outcome puts its two toolkits in tabs', async ({ page }) => {
    await page.goto('/en/outcomes/improve-how-work-gets-done')
    const tools = page.locator('#tools')
    const automate = tools.getByRole('tab', { name: 'Automate work' })
    const experiences = tools.getByRole('tab', { name: 'Customer and team experiences' })
    await expect(automate).toHaveAttribute('aria-selected', 'true')
    await expect(tools.getByRole('tabpanel')).toHaveCount(1)
    await experiences.click()
    await expect(experiences).toHaveAttribute('aria-selected', 'true')
    await expect(tools.getByRole('tabpanel').getByRole('button').first()).toBeVisible()
    await expect(tools.getByText(/^You chose/)).toHaveCount(0)
  })

  test('other outcome pages keep their situation tools', async ({ page }) => {
    for (const slug of ['improve-how-work-gets-done', 'choose-technology-with-confidence', 'protect-your-data']) {
      await page.goto(`/en/outcomes/${slug}`)
      await expect(page.locator('#tools').getByRole('button').first()).toBeVisible()
    }
    await page.goto('/en/outcomes/bring-your-technology-to-market')
    await expect(page.locator('#tools')).toHaveCount(0)
  })

  test('dedicated outcome page is visual, concise, and preserves context in its quick inquiry', async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 })
    await page.goto('/en/solutions/automation-ai')

    await expect(page.getByRole('heading', { level: 1, name: /Reduce manual effort/ })).toBeVisible()
    await expect(page.locator('main img[src*="what-to-automate-first"]')).toBeVisible()
    await expect(page.getByRole('heading', { level: 2, name: 'A clear route from friction to progress' })).toBeVisible()
    await expect(page.getByRole('heading', { level: 3, name: 'Custom integration and governed enablement' })).toBeVisible()
    await page.locator('#outcome-contact').scrollIntoViewIfNeeded()
    await expect(page.locator('#outcome-contact textarea')).toHaveValue(/Automate work with control/)
    await expect(page.locator('#outcome-contact input[type="email"]')).toBeVisible()
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(390)
  })
})
