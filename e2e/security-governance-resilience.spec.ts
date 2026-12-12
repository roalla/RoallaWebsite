import { expect, test } from '@playwright/test'

const routes = [
  '/services/business-technology-risk',
  '/insights/saas-ai-business-technology-risk',
  '/partners/evaluation-standard',
  '/services/technology-advisory',
] as const

for (const locale of ['en', 'fr'] as const) {
  test.describe(`security, governance and resilience (${locale})`, () => {
    for (const route of routes) {
      test(`${route} renders with a usable semantic structure`, async ({ page }) => {
        const response = await page.goto(`/${locale}${route}`)
        expect(response?.ok()).toBeTruthy()
        await expect(page.locator('html')).toHaveAttribute('lang', locale)
        await expect(page.getByRole('heading', { level: 1 })).toHaveCount(1)
        await expect(page.locator('main')).toHaveCount(1)
        await expect(page.locator('a[href=""], a[href="#"]')).toHaveCount(0)
      })
    }

    test('sovereignty hero has a readable title and an adaptive header', async ({ page }) => {
      await page.goto(`/${locale}/services/canadian-digital-sovereignty`)
      const title = page.getByRole('heading', { level: 1 })
      const header = page.getByRole('banner')
      await expect(title).toHaveCSS('color', 'rgb(255, 255, 255)')
      await expect(header).toHaveAttribute('data-header-over-dark', 'true')

      await title.locator('xpath=ancestor::section').evaluate((hero) => {
        window.scrollTo({ top: hero.getBoundingClientRect().bottom + window.scrollY + 8, behavior: 'instant' })
      })
      await expect(header).toHaveAttribute('data-header-over-dark', 'false')
      await page.evaluate(() => window.scrollTo({ top: 0, behavior: 'instant' }))
      await expect(header).toHaveAttribute('data-header-over-dark', 'true')
    })

    test('business technology risk links to digital sovereignty from the page content', async ({ page }) => {
      await page.goto(`/${locale}/services/business-technology-risk`)
      const label = locale === 'fr' ? 'Explorer la souveraineté numérique canadienne' : 'Explore Canadian Digital Sovereignty'
      const link = page.getByRole('main').getByRole('link', { name: label, exact: true })
      const destination = `/${locale}/services/canadian-digital-sovereignty`
      await expect(link).toHaveAttribute('href', destination)
      await link.click()
      await expect(page).toHaveURL(destination)
    })

    test('post-quantum readiness connects risk content to the localized review inquiry', async ({ page }) => {
      const destination = `/${locale}/services/post-quantum-readiness`
      await page.goto(`/${locale}/services/business-technology-risk`)
      const title = locale === 'fr' ? 'Préparation postquantique' : 'Post-Quantum Readiness'
      const card = page.getByRole('region', { name: title, exact: true })
      const link = card.getByRole('link')
      await expect(link).toHaveAttribute('href', destination)
      await link.click()
      await expect(page).toHaveURL(destination)
      await expect(page.getByRole('heading', { level: 1 })).toHaveCSS('color', 'rgb(255, 255, 255)')
      await expect(page.getByRole('banner')).toHaveAttribute('data-header-over-dark', 'true')
      const reviewLabel = locale === 'fr' ? 'Demander une revue de préparation postquantique' : 'Request a Post-Quantum Readiness Review'
      const review = page.getByRole('main').getByRole('link', { name: reviewLabel, exact: true }).first()
      await expect(review).toHaveAttribute('href', new RegExp(`/${locale}/contact\\?intent=security&`))
      await review.click()
      await expect(page).toHaveURL(new RegExp(`/${locale}/contact\\?.*intent=security`))
    })

    test('post-quantum readiness is linked from security, sovereignty and advisory', async ({ page }) => {
      const destination = `/${locale}/services/post-quantum-readiness`
      for (const service of ['security-risk-compliance', 'canadian-digital-sovereignty', 'technology-advisory']) {
        await page.goto(`/${locale}/services/${service}`)
        if (service === 'security-risk-compliance') {
          const resources = locale === 'fr' ? 'Autres façons de commencer' : 'Other ways to get started'
          await page.locator('summary').filter({ hasText: resources }).click()
        } else if (service === 'technology-advisory') {
          const category = locale === 'fr' ? 'Cybersécurité et continuité' : 'Cybersecurity & continuity'
          await page.getByRole('button', { name: category, exact: true }).click()
        }
        await expect(page.locator(`#main-content a[href="${destination}"]`)).toBeVisible()
      }
    })

    test('critical technology supplier review connects the companion advisories and the renewal inquiry', async ({ page }) => {
      const destination = `/${locale}/services/critical-technology-supplier-review`
      const title = locale === 'fr' ? 'Revue des fournisseurs technologiques critiques' : 'Critical Technology Supplier Review'
      const label = locale === 'fr' ? 'Évaluer un fournisseur avant le renouvellement' : 'Review a supplier before renewal'
      const main = page.locator('#main-content')
      const companionServices = ['canadian-digital-sovereignty', 'post-quantum-readiness']
      for (const service of companionServices) {
        await page.goto(`/${locale}/services/${service}`)
        await expect(main.getByRole('link', { name: label, exact: true })).toHaveAttribute('href', destination)
      }
      await page.goto(`/${locale}/services/security-risk-compliance`)
      const resources = locale === 'fr' ? 'Autres façons de commencer' : 'Other ways to get started'
      await page.locator('summary').filter({ hasText: resources }).click()
      await expect(main.locator(`a[href="${destination}"]`)).toBeVisible()

      await page.goto(`/${locale}/services/technology-advisory`)
      const cloud = locale === 'fr' ? 'Infonuagique et infrastructure' : 'Cloud & infrastructure'
      await page.getByRole('button', { name: cloud, exact: true }).click()
      await expect(main.getByRole('link', { name: label, exact: true })).toHaveAttribute('href', destination)

      await page.goto(`/${locale}/services/business-technology-risk`)
      const cardLink = main.getByRole('region', { name: title, exact: true }).getByRole('link', { name: label })
      await cardLink.click()
      await expect(page).toHaveURL(destination)
      await expect(main.getByRole('heading', { level: 1 })).toHaveCSS('color', 'rgb(255, 255, 255)')
      await expect(page.getByRole('banner')).toHaveAttribute('data-header-over-dark', 'true')
      for (const service of companionServices) {
        await expect(main.locator(`a[href="/${locale}/services/${service}"]`)).toBeVisible()
      }
      await main.getByRole('link', { name: label, exact: true }).first().click()
      await expect(page).toHaveURL((url) =>
        url.pathname === `/${locale}/contact` &&
        url.searchParams.get('intent') === 'security' &&
        url.searchParams.get('from_page') === '/services/critical-technology-supplier-review' &&
        Boolean(url.searchParams.get('goal')),
      )
    })

    test('the privacy and risk menu leads to the localized assessment scope', async ({ page }) => {
      await page.goto(`/${locale}`)
      const menuName = locale === 'fr' ? 'Comment nous aidons' : 'How We Help'
      const outcome = locale === 'fr' ? 'Protéger vos données et gérer les risques' : 'Protect your data and manage risk'
      const group = locale === 'fr' ? 'Sécurité, protection de la vie privée et conformité' : 'Security, privacy & compliance'
      const privacyLaw = locale === 'fr' ? 'LPRPDE' : 'PIPEDA'

      await page.getByRole('button', { name: menuName, exact: true }).press('Enter')
      const menu = page.getByRole('menu', { name: menuName })
      await expect(menu.getByText(group, { exact: true })).toBeVisible()
      await menu.getByRole('menuitem', { name: new RegExp(outcome) }).click()
      await expect(page).toHaveURL(`/${locale}/services/business-technology-risk`)
      await expect(page.getByRole('main').getByRole('listitem').filter({ hasText: privacyLaw })).toBeVisible()
    })

    test('small-business checkup is easy to find and opens a localized inquiry', async ({ page }) => {
      const path = '/services/small-business-security-privacy-checkup'
      const destination = `/${locale}${path}`
      const label = locale === 'fr' ? 'Commencer par un bilan pour petite entreprise' : 'Start with a small-business checkup'
      const request = locale === 'fr' ? 'Demander un bilan pour petite entreprise' : 'Request a small-business checkup'
      const main = page.getByRole('main')

      await page.goto(`/${locale}/insights/small-business-cybersecurity-priorities`)
      await expect(main.getByRole('link', { name: label, exact: true })).toHaveAttribute('href', destination)
      await page.goto(`/${locale}/services/business-technology-risk`)
      await main.getByRole('link', { name: label, exact: true }).click()
      await expect(page).toHaveURL(destination)
      await expect(main.getByRole('heading', { level: 1 })).toHaveCSS('color', 'rgb(255, 255, 255)')
      await expect(page.getByRole('banner')).toHaveAttribute('data-header-over-dark', 'true')
      await main.getByRole('link', { name: request, exact: true }).first().click()
      await expect(page).toHaveURL((url) =>
        url.pathname === `/${locale}/contact` &&
        url.searchParams.get('intent') === 'security' &&
        url.searchParams.get('from_page') === path &&
        Boolean(url.searchParams.get('goal')),
      )
    })

    test('assessment routes into the security inquiry with context', async ({ page }) => {
      await page.goto(`/${locale}/services/business-technology-risk`)
      await expect(page.locator('main section').first()).toHaveAttribute('data-header-tone', 'dark')
      await expect(page.getByRole('banner')).toHaveAttribute('data-header-over-dark', 'true')
      const inquiry = page.locator('a[href*="/contact"][href*="intent=security"]').first()
      await expect(inquiry).toBeVisible()
      await inquiry.click()
      await expect(page).toHaveURL(/\/contact\?.*intent=security/)
      await expect(page.getByRole('heading', { level: 1, name: locale === 'fr' ? /décrivez le résultat recherché/i : /describe the outcome you need/i })).toBeVisible()
    })

    test('framework and research links resolve', async ({ page }) => {
      await page.goto(`/${locale}/services/technology-advisory`)
      const framework = page.getByRole('heading', { name: locale === 'fr' ? /sécurité, gouvernance et résilience/i : /security, governance and resilience/i })
      await expect(framework).toBeVisible()
      const links = page.locator('a[href*="business-technology-risk"], a[href*="saas-ai-business-technology-risk"]')
      await expect(links).toHaveCount(2)
      for (const href of await links.evaluateAll((anchors) => anchors.map((anchor) => (anchor as HTMLAnchorElement).href))) {
        const response = await page.request.get(href)
        expect(response.ok(), href).toBeTruthy()
      }
    })
  })
}
