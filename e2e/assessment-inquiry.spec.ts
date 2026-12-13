import { expect, test } from '@playwright/test'

for (const locale of ['en', 'fr'] as const) {
  test(`assessment recommends a focused service and carries editable answers into Contact (${locale})`, async ({ page }) => {
    const fr = locale === 'fr'
    await page.goto(`/${locale}/assessment`)
    const group = page.getByRole('radiogroup')
    await group.getByRole('radio', { name: fr ? 'Protéger vos données et gérer les risques' : 'Protect your data and manage risk' }).click()
    await group.getByRole('radio', { name: fr ? /Nous sommes une petite équipe/ : /We’re a small team/ }).click()
    const question = page.locator('#assessment h2')
    for (let index = 0; index < 5; index++) {
      const previous = await question.innerText()
      await group.getByRole('radio').first().click()
      if (index < 4) await expect(question).not.toHaveText(previous)
    }
    const result = page.locator('#assessment-starting-point')
    await expect(result).toHaveText(fr ? 'Bilan de sécurité et de confidentialité pour petites entreprises' : 'Small Business Security & Privacy Checkup')
    await page.locator('#assessment a[href*="/contact"]').first().click()
    await expect(page.locator('#requested-offer')).toContainText(fr ? 'Bilan de sécurité' : 'Small Business Security')
    const goal = page.locator('#field-goal')
    await expect(goal).toHaveValue(fr ? /Ma situation.*petite équipe/ : /My situation.*small team/)
    await goal.fill(fr ? 'Notre priorité est de vérifier les sauvegardes.' : 'Our priority is checking backups.')
    await expect(goal).toHaveValue(fr ? 'Notre priorité est de vérifier les sauvegardes.' : 'Our priority is checking backups.')
    await page.getByRole('link', { name: fr ? 'Revenir à ma recommandation' : 'Return to my recommendation' }).click()
    await expect(result).toBeVisible()
    await page.getByRole('button', { name: fr ? 'Modifier ma situation' : 'Change my situation' }).click()
    await group.getByRole('radio', { name: fr ? /renouvelons son contrat/ : /renewing a critical supplier/ }).click()
    await expect(result).toHaveText(fr ? 'Revue des fournisseurs technologiques critiques' : 'Critical Technology Supplier Review')
  })
}

test('work improvement separates a portal from AI and plain Contact starts with the goal', async ({ page }) => {
  await page.goto('/en/assessment')
  const group = page.getByRole('radiogroup')
  await group.getByRole('radio', { name: 'Improve how work gets done' }).click()
  await expect(group.getByRole('radio')).toHaveCount(3)
  await expect(group.getByRole('radio', { name: /portal or internal tool/ })).toBeVisible()
  await expect(group.getByRole('radio', { name: /test with AI/ })).toBeVisible()
  await page.goto('/en/contact')
  await expect(page.getByRole('heading', { level: 1, name: 'What would you like to improve or decide?' })).toBeVisible()
  await expect(page.locator('#field-goal')).toBeEditable()
  await expect(page.getByRole('link', { name: 'Looking to bring your technology to market?' })).toHaveAttribute('href', '/en/partners/commercialization')
})
