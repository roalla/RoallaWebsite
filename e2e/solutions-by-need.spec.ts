import { expect, test } from '@playwright/test'

test.describe('Solutions by Need', () => {
  test('primary navigation begins with outcomes rather than service expertise', async ({ page }) => {
    await page.setViewportSize({ width: 1440, height: 900 })
    await page.goto('/en')

    const trigger = page.getByLabel('Main navigation').getByRole('button', { name: 'How We Help' })
    await trigger.hover()
    const menu = page.locator('[aria-labelledby="digital-dropdown-desktop"]')
    await expect(menu.getByText('What needs to change next?', { exact: true })).toBeVisible()
    await expect(menu.getByRole('menuitem', { name: /Attract more customers/ })).toBeVisible()
    await expect(menu.getByRole('menuitem', { name: /Stabilize and run operations/ })).toBeVisible()
  })

  test('How We Help leads with four homepage outcomes and preserves detailed capabilities', async ({ page }) => {
    await page.setViewportSize({ width: 1440, height: 900 })
    await page.goto('/en')

    await page.getByLabel('Main navigation').getByRole('button', { name: 'How We Help' }).hover()
    const menu = page.locator('[aria-labelledby="digital-dropdown-desktop"]')
    await expect(menu.getByText('What needs to change next?', { exact: true })).toBeVisible()
    await expect(menu.getByText('Browse by Business Outcome', { exact: true })).toBeVisible()
    await expect(menu.getByRole('menuitem', { name: /Attract more customers/ })).toHaveAttribute('href', '/en/solutions/need/growth-visibility')
    await expect(menu.getByRole('menuitem', { name: /Stabilize and run operations/ })).toHaveAttribute('href', '/en/solutions/need/automation-ai')
    await expect(menu.getByRole('menuitem', { name: /Choose technology with confidence/ })).toHaveAttribute('href', '/en/services/technology-advisory')
    await expect(menu.getByRole('menuitem', { name: /Reduce security and compliance risk/ })).toHaveAttribute('href', '/en/services/security-risk-compliance')
    await expect(menu.getByRole('menuitem', { name: /Technology Advisory & Solution Sourcing/ })).toHaveAttribute('href', '/en/services/technology-advisory')
    await expect(menu.getByRole('menuitem', { name: /Security, Risk & Compliance/ })).toHaveAttribute('href', '/en/services/security-risk-compliance')
    await expect(menu.getByRole('menuitem', { name: /View all outcome pathways/ })).toHaveAttribute('href', '/en/solutions')
    await expect(menu.getByRole('menuitem', { name: /Explore Your Options/ })).toHaveAttribute('href', '/en/assessment')
  })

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

  test('mobile navigation exposes the responsive needs menu', async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 })
    await page.goto('/en')
    await page.getByRole('button', { name: 'Open menu' }).click()
    const mobileMenu = page.getByRole('dialog', { name: 'Mobile navigation' })
    await mobileMenu.getByRole('button', { name: 'How We Help' }).click()
    await expect(mobileMenu.getByText('What needs to change next?', { exact: true })).toBeVisible()
    await expect(mobileMenu.getByText('Browse by Business Outcome', { exact: true })).toBeVisible()
    await expect(mobileMenu.getByRole('link', { name: /Attract more customers/ })).toHaveAttribute('href', '/en/solutions/need/growth-visibility')
    await expect(mobileMenu.getByRole('link', { name: /Choose technology with confidence/ })).toHaveAttribute('href', '/en/services/technology-advisory')
    await expect(mobileMenu.getByRole('link', { name: /Security, Risk & Compliance/ })).toHaveAttribute('href', '/en/services/security-risk-compliance')
    await expect(mobileMenu.getByRole('link', { name: /Browse by Business Outcome/ })).toHaveAttribute('href', '/en/solutions')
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

  test('growth and visibility tiles change guidance and reserve the website checker for findability', async ({ page }) => {
    await page.setViewportSize({ width: 1280, height: 900 })
    await page.goto('/en/solutions/need/growth-visibility')
    const guidance = page.locator('.outcome-situation-guidance')

    await page.getByRole('button', { name: /Buyers can’t find us/ }).click()
    await expect(page.getByLabel('Your website address')).toBeVisible()
    await expect(guidance.getByRole('heading', { name: 'Buyers can’t find us', exact: true })).toBeVisible()
    await expect(guidance.getByText('Common issues')).toBeVisible()

    await page.getByRole('button', { name: /Traffic doesn’t convert/ }).click()
    await expect(guidance.getByRole('heading', { name: 'Traffic doesn’t convert', exact: true })).toBeVisible()
    await expect(page.getByLabel('Your website address')).toHaveCount(0)

    await page.getByRole('button', { name: /Search or AI misunderstands us/ }).click()
    await expect(guidance.getByRole('heading', { name: 'Search or AI misunderstands us', exact: true })).toBeVisible()
    await expect(page.getByLabel('Your website address')).toHaveCount(0)

    await page.getByRole('button', { name: /Campaign emails aren’t reaching customers/ }).click()
    await expect(guidance.getByRole('heading', { name: 'Campaign emails aren’t reaching customers', exact: true })).toBeVisible()
    await expect(page.getByLabel('Your website address')).toHaveCount(0)

    await page.getByRole('button', { name: /Buyers can’t find us/ }).click()
    await expect(page.getByLabel('Your website address')).toBeVisible()
    await expect(page.getByRole('button', { name: /Check my website/ })).toBeVisible()
  })
})
