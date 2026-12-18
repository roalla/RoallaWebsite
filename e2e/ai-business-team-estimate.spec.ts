import { expect, test } from '@playwright/test'

for (const locale of ['en', 'fr'] as const) {
  test(`AI Business Team estimate choices and handoff (${locale})`, async ({ page }) => {
    test.setTimeout(60_000)
    const fr = locale === 'fr'
    await page.goto(`/${locale}/ai-business-team-estimate`)
    await page.getByLabel(fr ? 'Province ou État' : 'Province or state').selectOption('CA-ON')
    const total = page.getByTestId('ai-business-team-estimate-total')
    await expect(total).toHaveText(fr ? '2 825,00 $ CA' : '$2,825.00 CAD')
    await page.getByRole('radio', { name: fr ? /Accompagnement mensuel/ : /Monthly assistance/ }).check()
    await page.getByLabel(fr ? 'Mois à prévoir' : 'Months to budget for').selectOption('3')
    await expect(total).toHaveText(fr ? '3 825,05 $ CA' : '$3,825.05 CAD')
    await page.getByRole('radio', { name: fr ? /Accompagnement trimestriel/ : /Quarterly assistance/ }).check()
    await page.getByLabel(fr ? 'Trimestres à prévoir' : 'Quarters to budget for').selectOption('2')
    await expect(total).toHaveText(fr ? '3 717,70 $ CA' : '$3,717.70 CAD')
    await page.getByRole('radio', { name: fr ? /Au besoin/ : /As needed/ }).check()
    await page.getByLabel(fr ? 'Nombre d’heures estimé' : 'Estimated hours').fill('2')
    await expect(total).toHaveText(fr ? '3 220,50 $ CA' : '$3,220.50 CAD')
    const valueResult = page.getByTestId('ai-team-value-result')
    await expect(valueResult).toContainText(fr ? 'Saisissez des heures' : 'Enter hours')
    await page.getByLabel(fr ? 'Heures par semaine en rédaction, planification et suivis' : 'Hours a week on writing, planning and follow-up').fill('10')
    await page.getByLabel(fr ? 'Valeur d’une heure de votre temps ($ CA)' : 'What an hour of your time is worth (CAD)').fill('100')
    await expect(valueResult).toContainText(fr ? 'environ 9 heures par mois' : 'about 9 hours a month')
    await expect(valueResult).toContainText(fr ? 'environ 13 semaines' : 'about 13 weeks')
    await expect(page.getByText(fr ? 'Ce qui se passe après l’envoi' : 'What happens after you send this')).toBeVisible()
    await page.getByRole('button', { name: fr ? 'Étapes guidées' : 'Guided steps' }).click()
    await expect(page.getByText(fr ? 'Étape 1 sur 3' : 'Step 1 of 3')).toBeVisible()
    await page.getByRole('link', { name: fr ? 'Demander la confirmation de la portée' : 'Request scope confirmation', exact: true }).click()
    await expect(page).toHaveURL(url => url.pathname === `/${locale}/contact` && url.searchParams.get('estimate_tool') === 'ai-business-team', { timeout: 20_000 })
    await expect(page.locator('#requested-offer')).toContainText('ROALLA AI Business Team')
    await expect(page.locator('#field-goal')).toHaveValue('')
    await expect(page.getByText(fr ? '3 220,50 $ CA' : '$3,220.50 CAD', { exact: true })).toBeVisible()
    let submitted: {
      goal?: string
      engagement?: { kind?: string; estimate?: { total?: string; summary?: string; lineItems?: unknown[] } }
    } | undefined
    await page.route('**/api/consultation-request', route => {
      submitted = route.request().postDataJSON()
      return route.fulfill({ json: { success: true, submissionId: 'CR-test' } })
    })
    await page.locator('#field-name').fill('Test Visitor')
    await page.locator('#field-email').fill('test@example.com')
    await page.locator('#field-company').fill('Example Company')
    await page.locator('#field-timeline').selectOption('exploring')
    await page.getByRole('button', { name: fr ? 'Soumettre la demande' : 'Send my request' }).click()
    await expect.poll(() => submitted?.engagement?.kind).toBe('ai-business-team-estimate')
    expect(submitted?.engagement?.estimate?.total).toBe(fr ? '3 220,50 $ CA' : '$3,220.50 CAD')
    expect(submitted?.engagement?.estimate?.lineItems?.length).toBeGreaterThan(1)
    expect(JSON.stringify(submitted?.engagement?.estimate?.lineItems)).toContain(fr ? '~13 semaines' : '~13 weeks')
    expect(submitted?.goal).toMatch(/ROALLA AI Business Team/)
  })
}
