import { expect, test } from '@playwright/test'

for (const locale of ['en', 'fr'] as const) {
  const fr = locale === 'fr'
  for (const [task, path, offer] of [
    ['small-business privacy', '/services/small-business-security-privacy-checkup', 'small-business-security-privacy-checkup'],
    ['supplier renewal', '/services/critical-technology-supplier-review', 'critical-technology-supplier-review'],
    ['missed sales follow-ups', '/services/customer-conversion-systems', 'customer-conversion-review'],
  ]) {
    test(`mobile visitor reaches the ${task} inquiry from Browse services (${locale})`, async ({ page }) => {
      await page.setViewportSize({ width: 390, height: 844 })
      await page.goto('/' + locale)
      await page.getByRole('button', { name: fr ? 'Ouvrir le menu' : 'Open menu', exact: true }).click()
      const dialog = page.getByRole('dialog')
      await dialog.getByRole('button', { name: fr ? 'Comment nous aidons' : 'How We Help' }).click()
      const panel = dialog.locator('#how-we-help-mobile-panel')
      const browse = panel.getByRole('group', { name: fr ? 'Parcourir nos services' : 'Browse services' })
      const assessment = panel.locator(`a[href="/${locale}/assessment"]`)
      expect(await assessment.evaluate(el => !!(el.compareDocumentPosition(document.querySelector('#browse-services-mobile_header')!) & Node.DOCUMENT_POSITION_FOLLOWING))).toBe(true)
      await browse.getByRole('link').and(browse.locator(`a[href="/${locale}${path}"]`)).click()
      await expect(page).toHaveURL('/' + locale + path)
      const main = page.getByRole('main')
      await main.locator(`a[href*="/contact?"][href*="offer=${offer}"]`).first().click()
      await expect(page).toHaveURL(url => url.pathname === '/' + locale + '/contact' && url.searchParams.get('offer') === offer)
      await expect(page.locator('#field-goal')).toBeEditable()
      if (offer !== 'customer-conversion-review') return

      let source = ''
      await page.route('**/api/consultation-request', route => {
        source = route.request().postDataJSON().sourcePage
        return route.fulfill({ json: { success: true, submissionId: 'CR-test' } })
      })
      await page.locator('#field-name').fill('Test Visitor')
      await page.locator('#field-email').fill('test@example.com')
      await page.locator('#field-company').fill('Example')
      await page.locator('#field-timeline').selectOption('exploring')
      await page.getByRole('button', { name: fr ? 'Envoyer ma demande de revue' : 'Send my review request' }).click()
      await expect.poll(() => source).toContain('header_choice=customer-conversion-systems')
      expect(source).toContain('header_location=mobile_header')
    })
  }

  test(`technology assessment distinguishes comparing options from a renewal (${locale})`, async ({ page }) => {
    await page.goto(`/${locale}/assessment`)
    const group = page.getByRole('radiogroup')
    await group.getByRole('radio', { name: fr ? 'Choisir la technologie en confiance' : 'Choose technology with confidence' }).click()
    await group.getByRole('radio', { name: fr ? /Nous comparons/ : /comparing technology options/ }).click()
    const question = page.locator('#assessment h2')
    for (let index = 0; index < 5; index++) {
      const previous = await question.innerText()
      await group.getByRole('radio').first().click()
      if (index < 4) await expect(question).not.toHaveText(previous)
    }
    const result = page.getByRole('region', { name: fr ? 'Fiche de décision technologique' : 'Technology Decision Brief' })
    await expect(result.getByRole('link').first()).toHaveAttribute('href', `/${locale}/tools/technology-decision-brief`)
    await result.getByRole('button', { name: fr ? 'Modifier ma situation' : 'Change my situation' }).click()
    await group.getByRole('radio', { name: fr ? /renouvelons son contrat/ : /renewing a critical supplier/ }).click()
    await page.locator('#assessment a[href*="/contact?"]').first().click()
    await expect(page.locator('#requested-offer')).toContainText(fr ? 'Revue des fournisseurs technologiques critiques' : 'Critical Technology Supplier Review')
    await expect(page.locator('#field-goal')).toHaveValue(fr ? /renouvelons son contrat/ : /renewing a critical supplier/)
  })
}
