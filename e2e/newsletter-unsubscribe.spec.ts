import { expect, test } from '@playwright/test'

test.describe('Newsletter unsubscribe', () => {
  test('rejects a forged token', async ({ request }) => {
    const res = await request.post('/api/newsletter/unsubscribe', {
      data: { email: 'someone@example.com', token: 'a'.repeat(64) },
    })
    expect(res.status()).toBe(400)
  })

  test('confirmation page explains an incomplete link', async ({ page }) => {
    await page.goto('/en/newsletter/unsubscribe')
    await expect(page.getByRole('heading', { level: 1, name: 'Unsubscribe' })).toBeVisible()
    await expect(page.getByRole('main').getByRole('alert')).toContainText('incomplete or no longer valid')
    await expect(page.locator('meta[name="robots"]')).toHaveAttribute('content', /noindex/)
  })

  test('confirmation page asks before unsubscribing and reports an invalid token', async ({ page }) => {
    await page.goto(`/fr/newsletter/unsubscribe?email=someone%40example.com&token=${'b'.repeat(64)}`)
    const confirm = page.getByRole('button', { name: 'Me désabonner' })
    await expect(confirm).toBeVisible()
    await confirm.click()
    await expect(page.getByRole('main').getByRole('alert')).toContainText('n’est plus valide')
  })
})
