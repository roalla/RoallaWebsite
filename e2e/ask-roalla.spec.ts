import { expect, test } from '@playwright/test'

test('Ask ROALLA clarifies missed calls and hands off only a reviewed summary', async ({ page }) => {
  const response = await page.goto('/en')
  expect(response?.headers()['permissions-policy']).toContain('microphone=(self)')
  await page.getByRole('button', { name: 'Ask ROALLA', exact: true }).click()
  const guide = page.getByRole('dialog', { name: 'Ask ROALLA' })
  await guide.getByRole('textbox', { name: 'Your message' }).fill('We miss calls while at job sites')
  await guide.getByRole('button', { name: 'Send message' }).click()
  await guide.getByRole('button', { name: 'Following up' }).click()
  await expect(guide.getByRole('link', { name: 'Review one workflow' })).toHaveAttribute('href', '/en/automation-opportunity-review')
  await guide.getByRole('button', { name: 'Talk to ROALLA' }).click()
  await expect(guide.getByText('Review what to share')).toBeVisible()
  const href = await guide.getByRole('link', { name: 'Talk to ROALLA' }).getAttribute('href')
  const contact = new URL(href!, page.url())
  expect(contact.searchParams.get('goal')).toContain('Review one workflow')
  expect(contact.searchParams.get('goal')).not.toContain('job sites')
  await page.keyboard.press('Escape')
  await expect(guide).toBeHidden()
  await expect(page.getByRole('button', { name: 'Ask ROALLA', exact: true })).toBeFocused()
})

test('French mobile demo produces a dispatcher handoff without submitting an inquiry', async ({ page }) => {
  await page.setViewportSize({ width: 360, height: 800 })
  await page.goto('/fr/ai-employee')
  await page.getByRole('button', { name: 'Demandez à ROALLA', exact: true }).click()
  const guide = page.getByRole('dialog', { name: 'Demandez à ROALLA' })
  await guide.getByRole('button', { name: 'Simuler un appel de service' }).click()
  for (let step = 0; step < 3; step++) {
    await guide.getByRole('button', { name: 'Utiliser la réponse suggérée' }).click()
  }
  await expect(guide.getByRole('heading', { name: 'Exemple de transfert à la répartition' })).toBeVisible()
  await expect(guide.getByText('Aucune demande de service n’a été envoyée.', { exact: false })).toBeVisible()
})

test('voice controls review dictated text before sending and can play the reply', async ({ page }) => {
  await page.addInitScript(() => {
    class Recognition {
      lang = ''
      onresult?: (event: { results: { transcript: string }[][] }) => void
      onend?: () => void
      start() {
        queueMicrotask(() => {
          this.onresult?.({ results: [[{ transcript: 'Explore an AI Employee' }]] })
          this.onend?.()
        })
      }
      abort() {}
    }
    Object.defineProperty(window, 'SpeechRecognition', { configurable: true, value: Recognition })
    Object.defineProperty(window, 'speechSynthesis', {
      configurable: true,
      value: {
        getVoices: () => [],
        cancel: () => undefined,
        speak: (reply: SpeechSynthesisUtterance) => {
          document.documentElement.dataset.spoken = reply.text
        },
      },
    })
  })
  await page.goto('/en/ai-employee')
  await page.getByRole('button', { name: 'Ask ROALLA', exact: true }).click()
  const guide = page.getByRole('dialog', { name: 'Ask ROALLA' })
  await guide.getByRole('button', { name: 'Speak', exact: true }).click()
  await expect(guide.getByRole('textbox', { name: 'Your message' })).toHaveValue('Explore an AI Employee')
  await expect(guide.getByRole('link', { name: 'Check AI Employee fit' })).toHaveCount(0)
  await guide.getByRole('button', { name: 'Send message' }).click()
  await expect(guide.getByRole('link', { name: 'Check AI Employee fit' })).toBeVisible()
  await expect(page.locator('html')).toHaveAttribute('data-spoken', /repeatable task/)
  await guide.getByRole('button', { name: 'Stop reply' }).click()
  await expect(guide.getByRole('button', { name: 'Play latest reply' })).toBeVisible()
})
