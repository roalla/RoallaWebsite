'use client'

import { useState, type FormEvent } from 'react'
import { CheckCircle2, Mail } from 'lucide-react'
import { usePathname } from '@/i18n/navigation'
import { trackAnalyticsEvent } from '@/lib/analytics'
import { getCopy, type Lang } from '@/lib/site-2027'

export default function NewsletterSignup({ lang }: { lang: Lang }) {
  const t = getCopy(lang).insights
  const pathname = usePathname()
  const [status, setStatus] = useState<'idle' | 'sending' | 'done' | 'error'>('idle')

  const onSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    const form = new FormData(e.currentTarget)
    setStatus('sending')
    try {
      const res = await fetch('/api/newsletter', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          email: form.get('email'),
          consent: form.get('consent') === 'on',
          website: form.get('website'),
          locale: lang,
          sourcePage: pathname,
        }),
      })
      if (!res.ok) throw new Error(String(res.status))
      setStatus('done')
      trackAnalyticsEvent('newsletter_signup', { page: pathname })
    } catch {
      setStatus('error')
    }
  }

  return (
    <div className="flex flex-col gap-5 rounded-3xl bg-white p-6 ring-1 ring-ink-900/5 md:flex-row md:items-center md:p-7">
      <span className="flex size-12 shrink-0 items-center justify-center rounded-2xl bg-brand-50 text-brand-700">
        <Mail className="size-6" aria-hidden />
      </span>
      <div className="flex-1">
        <h3 className="font-display text-lg font-semibold">{t.signupTitle}</h3>
        <p className="mt-0.5 text-sm text-ink-900/70">{t.signupBody}</p>
      </div>
      {status === 'done' ? (
        <p role="status" className="inline-flex items-center gap-2 text-sm font-semibold text-brand-700">
          <CheckCircle2 className="size-5" aria-hidden /> {t.signupDone}
        </p>
      ) : (
        <form onSubmit={onSubmit} className="w-full md:w-auto">
          <div className="flex gap-2">
            <label htmlFor="insight-email" className="sr-only">
              {t.signupLabel}
            </label>
            <input
              id="insight-email"
              name="email"
              type="email"
              required
              autoComplete="email"
              placeholder={t.signupPlaceholder}
              className="h-11 min-w-0 flex-1 rounded-full bg-ink-900/[0.04] px-4 text-sm outline-none ring-1 ring-ink-900/10 placeholder:text-ink-900/50 focus-visible:ring-2 focus-visible:ring-brand-500 md:w-64"
            />
            <input type="text" name="website" tabIndex={-1} autoComplete="off" aria-hidden className="hidden" />
            <button
              type="submit"
              disabled={status === 'sending'}
              className="h-11 shrink-0 rounded-full bg-ink-900 px-5 text-sm font-semibold text-white transition hover:bg-ink-800 disabled:opacity-60"
            >
              {status === 'sending' ? t.signupSending : t.signupCta}
            </button>
          </div>
          <label className="mt-2 flex items-start gap-2 text-xs text-ink-900/70">
            <input type="checkbox" name="consent" required className="mt-0.5 size-4 rounded border-ink-900/20 accent-brand-600" />
            {t.signupConsent}
          </label>
          {status === 'error' && (
            <p role="alert" className="mt-2 text-xs font-medium text-red-700">
              {t.signupError}
            </p>
          )}
        </form>
      )}
    </div>
  )
}
