import { expect, test } from '@playwright/test'

for (const locale of ['en', 'fr'] as const) {
  test(`AI Business Team service and consultation (${locale})`, async ({ page }) => {
    test.setTimeout(60_000)
    const fr = locale === 'fr'
    await page.setViewportSize({ width: 390, height: 844 })
    await page.goto('/' + locale)
    await page.getByRole('button', { name: fr ? 'Ouvrir le menu' : 'Open menu', exact: true }).click()
    const dialog = page.getByRole('dialog')
    await dialog.getByRole('button', { name: fr ? 'Comment nous aidons' : 'How We Help' }).click()
    await dialog.locator(`a[href="/${locale}/services/ai-business-team"]`).click()
    await expect(page).toHaveURL('/' + locale + '/services/ai-business-team', { timeout: 20_000 })
    await expect(page.getByRole('heading', { level: 1 })).toHaveText('ROALLA AI Business Team')
    const main = page.getByRole('main')
    await expect(main.getByText(fr ? '2 500 $ CA' : '$2,500 CAD', { exact: true })).toBeVisible()
    await expect(main.getByText(fr ? '175 $ CA/heure' : '$175 CAD/hour', { exact: true })).toBeVisible()
    await expect(main.getByText(fr ? '395 $ CA/trimestre' : '$395 CAD/quarter', { exact: true })).toBeVisible()
    await expect(main.getByText(fr ? '295 $ CA/mois' : '$295 CAD/month', { exact: true })).toBeVisible()
    await main.getByRole('link', { name: fr ? 'Demander une consultation' : 'Request a consultation' }).first().click()
    await expect(page).toHaveURL(url => url.pathname === '/' + locale + '/contact' && url.searchParams.get('goal') === 'ROALLA AI Business Team')
    await expect(page.locator('#requested-offer')).toContainText('ROALLA AI Business Team')
    await expect(page.locator('#field-goal')).toHaveValue('ROALLA AI Business Team')
  })
}
