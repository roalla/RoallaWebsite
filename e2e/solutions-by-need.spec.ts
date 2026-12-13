import { expect, test } from '@playwright/test'

for (const locale of ['en', 'fr'] as const) {
  test(`operations wording and next steps agree across navigation and pages (${locale})`, async ({ page }) => {
    const french = locale === 'fr'
    const outcome = french ? 'Améliorer la façon de travailler' : 'Improve how work gets done'
    const menuName = french ? 'Comment nous aidons' : 'How We Help'
    const group = french ? 'Parcourir nos services' : 'Browse services'
    const choices = french
      ? ['Nous saisissons les mêmes renseignements deux fois', 'Des demandes ou des suivis passent entre les mailles du filet', 'Nous devons traiter plus de demandes avec la même équipe']
      : ['We enter the same information twice', 'Requests or follow-ups fall through the cracks', 'We need to handle more work with the team we have']
    const destination = `/${locale}/solutions/need/automation-ai`
    await page.setViewportSize({ width: 1440, height: 900 })
    await page.goto(`/${locale}`)
    await expect(page.getByRole('main').getByRole('heading', { name: outcome })).toBeVisible()
    const menuButton = page.getByRole('button', { name: menuName, exact: true })
    await expect(menuButton).toBeEnabled()
    await menuButton.press('Enter')
    const menu = page.getByRole('menu', { name: menuName })
    const capabilityHeading = menu.getByRole('group', { name: group }).getByText(outcome, { exact: true })
    await expect(capabilityHeading).toBeVisible()
    await expect(capabilityHeading.locator('..').getByRole('menuitem').first()).toHaveAttribute('href', `/${locale}/services/automation`)
    await menu.getByRole('menuitem', { name: new RegExp(outcome) }).click()
    await expect(page).toHaveURL(destination)
    await expect(page.getByRole('heading', { level: 1, name: outcome })).toBeVisible()
    const situations = page.getByRole('group', { name: french ? 'Où le travail bloque-t-il?' : 'Where does work get stuck?' })
    for (const [index, choice] of choices.entries()) {
      await expect(situations.getByRole('button').nth(index)).toHaveAccessibleName(new RegExp(choice))
    }
    const portal = french ? 'Vous avez besoin d’un portail ou d’un outil interne?' : 'Need a portal or internal tool?'
    await expect(page.getByRole('link', { name: portal })).toHaveAttribute('href', `/${locale}/services/digital-products`)
    await situations.getByRole('button', { name: new RegExp(choices[1]) }).click()
    const nextStep = french ? 'Examiner vos transferts et vos suivis' : 'Review your handoffs and follow-ups'
    await expect(page.getByRole('link', { name: nextStep })).toHaveAttribute('href', new RegExp(`^/${locale}/automation-opportunity-review`))
  })
}

test.describe('Solutions by Need', () => {
  test('primary navigation begins with outcomes rather than service expertise', async ({ page }) => {
    await page.setViewportSize({ width: 1440, height: 900 })
    await page.goto('/en')

    const trigger = page.getByLabel('Main navigation').getByRole('button', { name: 'How We Help' })
    await trigger.hover()
    const menu = page.locator('[aria-labelledby="digital-dropdown-desktop"]')
    await expect(menu.getByText('What needs to change next?', { exact: true })).toBeVisible()
    await expect(menu.getByRole('menuitem', { name: /Attract more customers/ })).toBeVisible()
    await expect(menu.getByRole('menuitem', { name: /Improve how work gets done/ })).toBeVisible()
  })

  test('How We Help leads with four homepage outcomes and preserves detailed capabilities', async ({ page }) => {
    await page.setViewportSize({ width: 1440, height: 900 })
    await page.goto('/en')

    const menuButton = page.getByLabel('Main navigation').getByRole('button', { name: 'How We Help' })
    await expect(menuButton).toBeEnabled()
    await menuButton.hover()
    const menu = page.locator('[aria-labelledby="digital-dropdown-desktop"]')
    await expect(menu.getByText('What needs to change next?', { exact: true })).toBeVisible()
    await expect(menu.getByText('Browse by Business Outcome', { exact: true })).toBeVisible()
    await expect(menu.getByRole('menuitem', { name: /Attract more customers/ })).toHaveAttribute('href', '/en/solutions/need/growth-visibility')
    await expect(menu.getByRole('menuitem', { name: /Improve how work gets done/ })).toHaveAttribute('href', '/en/solutions/need/automation-ai')
    await expect(menu.getByRole('menuitem', { name: /Choose technology with confidence/ })).toHaveAttribute('href', '/en/services/technology-advisory')
    await expect(menu.getByRole('menuitem', { name: /Protect your data and manage risk/ })).toHaveAttribute('href', '/en/services/business-technology-risk')
    await expect(menu.getByRole('menuitem', { name: /Technology selection & supplier comparison/ })).toHaveAttribute('href', '/en/services/technology-advisory')
    await expect(menu.getByRole('menuitem', { name: /Privacy policies & compliance/ })).toHaveAttribute('href', '/en/services/security-risk-compliance')
    await expect(menu.getByRole('menuitem', { name: /View all outcome pathways/ })).toHaveAttribute('href', '/en/solutions')
    await expect(menu.getByRole('menuitem', { name: /5-minute assessment/i })).toHaveAttribute('href', '/en/assessment')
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
    await expect(mobileMenu.getByRole('link', { name: /Privacy policies & compliance/ })).toHaveAttribute('href', '/en/services/security-risk-compliance')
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
