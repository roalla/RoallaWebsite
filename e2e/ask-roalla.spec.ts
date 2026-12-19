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
  const href = await guide.getByRole('link', { name: 'Continue to inquiry' }).getAttribute('href')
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
  await expect(guide.getByRole('definition').filter({ hasText: 'Prévoir une visite standard' })).toBeVisible()
})

test('French service page gives a localized, source-backed answer', async ({ page }) => {
  await page.goto('/fr/services/digital')
  await page.getByRole('button', { name: 'Demandez à ROALLA', exact: true }).click()
  const guide = page.getByRole('dialog', { name: 'Demandez à ROALLA' })
  await guide.getByRole('textbox', { name: 'Votre message' }).fill('Comment ROALLA est-elle rémunérée?')
  await guide.getByRole('button', { name: 'Envoyer le message' }).click()
  await expect(guide.getByRole('link', { name: 'Comment ROALLA est rémunérée' })).toHaveAttribute('href', '/fr/partners/evaluation-standard')
})

test('voice services and UCaaS map to the communications source', async ({ page }) => {
  await page.goto('/en')
  await page.getByRole('button', { name: 'Ask ROALLA', exact: true }).click()
  const guide = page.getByRole('dialog', { name: 'Ask ROALLA' })
  await guide.getByRole('textbox', { name: 'Your message' }).fill('How do voice services relate to UCaaS?')
  await guide.getByRole('button', { name: 'Send message' }).click()
  await expect(guide.getByRole('link', { name: 'Voice services and UCaaS' })).toHaveAttribute(
    'href',
    '/en/services/unified-communications-contact-centres-ai-employees',
  )
  await expect(guide.getByText('one capability inside unified communications', { exact: false })).toBeVisible()
})

test('sign-in completion keeps the guide and microphone disabled', async ({ page }) => {
  const response = await page.goto('/en/auth/callback?error=access_denied')
  expect(response?.headers()['permissions-policy']).toContain('microphone=()')
  await expect(page.getByRole('button', { name: 'Ask ROALLA', exact: true })).toHaveCount(0)
})

test('public service and partner pages share the guide and its conversation', async ({ page }) => {
  const response = await page.goto('/en/services/automation')
  expect(response?.headers()['permissions-policy']).toContain('microphone=(self)')
  const launcher = page.getByRole('button', { name: 'Ask ROALLA', exact: true })
  await expect(launcher).toHaveCount(1)
  await launcher.click()
  const guide = page.getByRole('dialog', { name: 'Ask ROALLA' })
  const message = guide.getByRole('textbox', { name: 'Your message' })
  const send = guide.getByRole('button', { name: 'Send message' })
  await message.fill('How does ROALLA earn commissions?')
  await send.click()
  await guide.getByRole('link', { name: 'How ROALLA is compensated' }).click()
  await expect(page).toHaveURL(/\/en\/partners\/evaluation-standard$/)
  await launcher.click()
  await expect(guide.getByText('How does ROALLA earn commissions?')).toBeVisible()
  await message.fill('Why?')
  await send.click()
  await expect(guide.getByRole('link', { name: 'How ROALLA is compensated' })).toBeVisible()
  await expect(guide.getByText('Advisory or implementation work', { exact: false })).toHaveCount(2)
})

test('edited goal reaches the inquiry form without appearing in the URL', async ({ page }) => {
  await page.goto('/en/industries/trades-field')
  await page.getByRole('button', { name: 'Ask ROALLA', exact: true }).click()
  const guide = page.getByRole('dialog', { name: 'Ask ROALLA' })
  const input = guide.getByRole('textbox', { name: 'Your message' })
  const send = guide.getByRole('button', { name: 'Send message' })
  await input.fill('We miss calls while crews are in the field')
  await send.click()
  await guide.getByRole('button', { name: 'Answering calls' }).click()
  await input.fill('We want to keep our current phone system')
  await send.click()
  await expect(guide.getByRole('link', { name: 'Communications and contact centres' })).toBeVisible()
  await guide.getByRole('button', { name: 'Talk to ROALLA' }).click()
  const summary = guide.getByRole('textbox', { name: 'Review what to share' })
  await expect(summary).toHaveValue(/Goal: We miss calls[\s\S]*Constraint: We want to keep/)
  const edited = 'Assess after-hours intake and keep our current number.'
  await summary.fill(edited)
  await guide.getByRole('link', { name: 'Continue to inquiry' }).click()
  await expect(page).toHaveURL(/\/en\/contact\?/)
  expect(new URL(page.url()).searchParams.get('from_page')).toBe('/industries/trades-field')
  expect(new URL(page.url()).searchParams.get('goal')).not.toContain(edited)
  await expect(page.locator('#field-goal')).toHaveValue(edited)
  await expect(guide).toBeHidden()
})

test('the demo explains a different dispatch outcome for an active leak', async ({ page }) => {
  await page.goto('/en/partners/evaluation-standard')
  await page.getByRole('button', { name: 'Ask ROALLA', exact: true }).click()
  const guide = page.getByRole('dialog', { name: 'Ask ROALLA' })
  await guide.getByRole('button', { name: 'Try a service call' }).click()
  await guide.getByRole('button', { name: 'Use sample reply' }).click()
  await guide.getByRole('button', { name: 'Use sample reply' }).click()
  await guide.getByRole('button', { name: 'Use urgent sample' }).click()
  await expect(guide.getByRole('definition').filter({ hasText: 'because water is still flowing' })).toBeVisible()
})

test('voice controls send dictated text and can play the reply', async ({ page }) => {
  await page.addInitScript(() => {
    class Recognition {
      lang = ''
      interimResults = false
      onresult?: (event: { results: ArrayLike<ArrayLike<{ transcript: string }> & { isFinal?: boolean }> }) => void
      onend?: () => void
      onerror?: (event?: { error?: string }) => void
      start() {
        queueMicrotask(() => {
          this.onresult?.({ results: [Object.assign([{ transcript: 'Explore an AI Employee' }], { isFinal: true })] })
          this.onend?.()
        })
      }
      stop() {
        this.onend?.()
      }
      abort() {}
    }
    // Force the Web Speech path so the Recognition mock is used (not on-device Whisper).
    Object.defineProperty(window, 'MediaRecorder', { configurable: true, value: undefined })
    Object.defineProperty(window, 'SpeechRecognition', { configurable: true, value: Recognition })
    Object.defineProperty(window, 'webkitSpeechRecognition', { configurable: true, value: Recognition })
    Object.defineProperty(window, 'speechSynthesis', {
      configurable: true,
      value: {
        getVoices: () => [{
          name: 'Microsoft Clara Online (Natural) - English (Canada)',
          lang: 'en-CA',
          default: false,
          localService: false,
          voiceURI: 'clara',
        }],
        cancel: () => undefined,
        addEventListener: () => undefined,
        removeEventListener: () => undefined,
        speak: (reply: SpeechSynthesisUtterance) => {
          document.documentElement.dataset.spoken = reply.text
          queueMicrotask(() => reply.onend?.(new Event('end') as SpeechSynthesisEvent))
        },
      },
    })
  })
  await page.goto('/en/ai-employee')
  await page.getByRole('button', { name: 'Ask ROALLA', exact: true }).click()
  const guide = page.getByRole('dialog', { name: 'Ask ROALLA' })
  await guide.getByRole('button', { name: 'Speak', exact: true }).click()
  await expect(guide.getByRole('link', { name: 'Check AI Employee fit' })).toBeVisible()
  await expect(page.locator('html')).toHaveAttribute('data-spoken', /repeatable task/)
  // The speech mock ends in a microtask, so Stop reply may already have flipped back.
  const stopReply = guide.getByRole('button', { name: 'Stop reply' })
  if (await stopReply.isVisible()) await stopReply.click()
  await expect(guide.getByRole('button', { name: 'Play latest reply' })).toBeVisible()
})
