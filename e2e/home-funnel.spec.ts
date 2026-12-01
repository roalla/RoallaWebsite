import { test, expect } from '@playwright/test'

test.describe('Homepage funnel', () => {
  test('hero starts with the desired outcome and primary CTAs', async ({ page }) => {
    await page.goto('/en')
    await expect(page.getByRole('heading', { level: 1 })).toContainText(/What would you like to improve/i)
    await expect(page.getByRole('heading', { level: 1 })).toContainText(/You bring the outcome/i)
    await expect(page.getByRole('link', { name: /Describe the outcome you need/i }).first()).toBeVisible()
    await expect(page.getByRole('link', { name: /See the results we help create/i }).first()).toHaveAttribute('href', '#choose-your-situation')
  })

  test('customer situations and proof appear before the ecosystem', async ({ page }) => {
    await page.goto('/en')
    const situations = page.locator('#choose-your-situation')
    const ourWork = page.locator('#our-work')
    const ecosystem = page.getByRole('link', { name: 'Explore the ecosystem' })
    const situationsBox = await situations.boundingBox()
    const workBox = await ourWork.boundingBox()
    const ecosystemBox = await ecosystem.boundingBox()
    expect(situationsBox).not.toBeNull()
    expect(workBox).not.toBeNull()
    expect(ecosystemBox).not.toBeNull()
    expect(situationsBox!.y).toBeLessThan(ecosystemBox!.y)
    expect(workBox!.y).toBeLessThan(ecosystemBox!.y)
  })

  test('business outcomes and visibility positioning are present in English', async ({ page }) => {
    await page.goto('/en')

    await expect(page.getByRole('heading', { name: 'I need more qualified customers' })).toBeVisible()
    await expect(page.getByRole('heading', { name: 'I want customers or employees to have an easier experience' })).toBeVisible()
    await expect(page.getByRole('heading', { name: 'I need to reduce repetitive work and errors' })).toBeVisible()
    await expect(page.getByRole('heading', { name: 'I need safer, more reliable operations' })).toBeVisible()
    await expect(page.getByRole('heading', { name: 'I need to make a technology decision with confidence' })).toBeVisible()
    await expect(page.getByRole('heading', { name: 'I need clearer priorities and an execution plan' })).toBeVisible()
    await expect(page.locator('#choose-your-situation').getByRole('heading', { level: 3 })).toHaveCount(6)
  })

  test('new homepage positioning has French parity', async ({ page }) => {
    await page.goto('/fr')

    await expect(page.getByRole('heading', { name: 'J’ai besoin de plus de clients qualifiés' })).toBeVisible()
    await expect(page.getByRole('heading', { name: 'Je veux simplifier l’expérience des clients ou des employés' })).toBeVisible()
    await expect(page.getByRole('heading', { name: 'Je dois réduire le travail répétitif et les erreurs' })).toBeVisible()
    await expect(page.getByRole('heading', { name: 'J’ai besoin d’opérations plus sûres et plus fiables' })).toBeVisible()
    await expect(page.getByRole('heading', { name: 'Je dois prendre une décision technologique avec confiance' })).toBeVisible()
    await expect(page.getByRole('heading', { name: 'J’ai besoin de priorités claires et d’un plan d’exécution' })).toBeVisible()
    await expect(page.locator('#choose-your-situation').getByRole('heading', { level: 3 })).toHaveCount(6)
  })
})
