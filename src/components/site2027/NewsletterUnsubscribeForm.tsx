'use client'

import { useState } from 'react'
import { CheckCircle2, MailX } from 'lucide-react'
import { Link } from '@/i18n/navigation'
import { trackAnalyticsEvent } from '@/lib/analytics'

const COPY = {
  en: {
    title: 'Stop receiving insights emails',
    body: (email: string) => `We’ll stop sending ROALLA insights to ${email}. Replies to any inquiry you send us are not affected.`,
    confirm: 'Unsubscribe',
    sending: 'Unsubscribing…',
    done: 'You’re unsubscribed. You won’t receive further insights emails.',
    resubscribe: 'Changed your mind? You can subscribe again from any insights page.',
    invalid: 'This unsubscribe link is incomplete or no longer valid. Use the link from your most recent email, or contact us and we’ll remove you.',
    error: 'Something went wrong. Please try again, or contact us and we’ll remove you.',
    insights: 'Browse insights',
    contact: 'Contact ROALLA',
  },
  fr: {
    title: 'Ne plus recevoir les courriels de perspectives',
    body: (email: string) => `Nous cesserons d’envoyer les perspectives ROALLA à ${email}. Les réponses à vos demandes de service ne sont pas touchées.`,
    confirm: 'Me désabonner',
    sending: 'Désabonnement…',
    done: 'Vous êtes désabonné. Vous ne recevrez plus de courriels de perspectives.',
    resubscribe: 'Vous avez changé d’avis? Vous pouvez vous réabonner à partir de n’importe quelle page de perspectives.',
    invalid: 'Ce lien de désabonnement est incomplet ou n’est plus valide. Utilisez le lien de votre courriel le plus récent, ou écrivez-nous et nous vous retirerons de la liste.',
    error: 'Une erreur est survenue. Réessayez, ou écrivez-nous et nous vous retirerons de la liste.',
    insights: 'Parcourir les perspectives',
    contact: 'Joindre ROALLA',
  },
} as const

export default function NewsletterUnsubscribeForm({
  email,
  token,
  locale,
}: {
  email: string
  token: string
  locale: 'en' | 'fr'
}) {
  const t = COPY[locale]
  const linkLooksValid = email.includes('@') && /^[0-9a-f]{64}$/i.test(token)
  const [status, setStatus] = useState<'idle' | 'sending' | 'done' | 'error' | 'invalid'>(linkLooksValid ? 'idle' : 'invalid')

  const unsubscribe = async () => {
    setStatus('sending')
    try {
      const res = await fetch('/api/newsletter/unsubscribe', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, token }),
      })
      if (res.status === 400) {
        setStatus('invalid')
        return
      }
      if (!res.ok) throw new Error(String(res.status))
      setStatus('done')
      trackAnalyticsEvent('newsletter_unsubscribe', { locale })
    } catch {
      setStatus('error')
    }
  }

  return (
    <div className="s27 rounded-3xl bg-white p-6 ring-1 ring-ink-900/10 sm:p-8">
      <span className="flex size-12 items-center justify-center rounded-2xl bg-brand-50 text-brand-700">
        {status === 'done' ? <CheckCircle2 className="size-6" aria-hidden /> : <MailX className="size-6" aria-hidden />}
      </span>
      <h2 className="mt-5 font-display text-2xl font-semibold">{t.title}</h2>
      <div aria-live="polite">
        {status === 'done' ? (
          <>
            <p role="status" className="mt-3 font-semibold text-brand-700">{t.done}</p>
            <p className="mt-2 text-sm text-ink-900/70">{t.resubscribe}</p>
          </>
        ) : status === 'invalid' ? (
          <p role="alert" className="mt-3 text-ink-900/80">{t.invalid}</p>
        ) : (
          <>
            <p className="mt-3 text-ink-900/80">{t.body(email)}</p>
            <button
              type="button"
              onClick={unsubscribe}
              disabled={status === 'sending'}
              className="mt-6 inline-flex min-h-12 items-center rounded-full bg-ink-950 px-6 font-semibold text-white transition hover:bg-ink-800 disabled:opacity-60"
            >
              {status === 'sending' ? t.sending : t.confirm}
            </button>
            {status === 'error' && (
              <p role="alert" className="mt-3 text-sm font-medium text-red-700">{t.error}</p>
            )}
          </>
        )}
      </div>
      <div className="mt-8 flex flex-wrap gap-x-6 gap-y-2 border-t border-ink-900/10 pt-5 text-sm font-semibold">
        <Link href="/insights" className="text-brand-700 underline-offset-4 hover:underline">{t.insights}</Link>
        <Link href="/contact" className="text-brand-700 underline-offset-4 hover:underline">{t.contact}</Link>
      </div>
    </div>
  )
}
