'use client'

import { ArrowRight } from 'lucide-react'
import { Link } from '@/i18n/navigation'
import type { OutcomeGroupId } from '@/lib/solution-outcome-pages'
import OutcomeGroupPanel from '@/components/solutions/OutcomeGroupPanel'
import AutomationAiNeedExtras from '@/components/solutions/AutomationAiNeedExtras'
import { ConversionEntryLink } from '@/components/conversion/ConversionReviewLinks'

/** Situation picker with the website check, quote estimators and evidence tools for one outcome group. */
export default function OutcomeToolkit({
  groupId,
  locale,
  fromPage,
}: {
  groupId: OutcomeGroupId
  locale: 'en' | 'fr'
  fromPage: string
}) {
  return (
    <>
      {groupId === 'growth-visibility' && (
        <div className="mb-8 rounded-2xl border border-primary/25 bg-cyan-50 p-6 sm:flex sm:items-center sm:justify-between sm:gap-6">
          <div>
            <h2 className="text-2xl font-bold text-slate-950">
              {locale === 'fr' ? 'Vous recevez déjà des demandes?' : 'Already getting inquiries?'}
            </h2>
            <p className="mt-2 max-w-xl text-slate-700">
              {locale === 'fr'
                ? 'Repérez où le suivi se perd et transformez plus de demandes en rendez-vous.'
                : 'Find where follow-up breaks down and turn more inquiries into booked conversations.'}
            </p>
          </div>
          <div className="mt-4 flex shrink-0 flex-col gap-2 sm:mt-0 sm:items-end">
            <Link
              href={{
                pathname: '/conversion-review-estimate',
                query: { entry: 'growth-pathway', from_page: fromPage },
              }}
              className="inline-flex min-h-11 items-center rounded-lg bg-primary-dark px-5 py-2 text-sm font-semibold text-white hover:bg-primary-darker focus-visible:ring-2 focus-visible:ring-cyan-600 focus-visible:ring-offset-2"
            >
              {locale === 'fr' ? 'Estimer une revue de conversion' : 'Estimate a Conversion Review'}
            </Link>
            <ConversionEntryLink entry="growth-pathway" className="inline-flex min-h-11 items-center rounded-lg border border-primary-dark/30 bg-white px-5 py-2 text-sm font-semibold text-primary-dark hover:bg-cyan-50 focus-visible:ring-2 focus-visible:ring-cyan-600 focus-visible:ring-offset-2">
              {locale === 'fr' ? 'Explorer les systèmes de conversion' : 'Explore Customer Conversion Systems'}
            </ConversionEntryLink>
          </div>
        </div>
      )}
      {(groupId === 'growth-visibility' || groupId === 'experience-products' || groupId === 'automation-ai') && (
        <Link href="/services/digital" className="mb-5 inline-flex min-h-11 items-center gap-2 font-semibold text-primary-dark underline underline-offset-4">
          {locale === 'fr' ? 'Explorer les services numériques' : 'Explore digital services'}
          <ArrowRight className="h-4 w-4" aria-hidden />
        </Link>
      )}
      <OutcomeGroupPanel groupId={groupId} locale={locale} highlighted expandCommitment={groupId !== 'automation-ai'} />
      {groupId === 'automation-ai' && (
        <details className="mt-6 rounded-xl border border-slate-200 bg-white p-5">
          <summary className="cursor-pointer font-bold text-slate-950">
            {locale === 'fr' ? 'Votre flux de travail a-t-il besoin d’IA?' : 'Would AI help with this workflow?'}
          </summary>
          <AutomationAiNeedExtras locale={locale} />
        </details>
      )}
    </>
  )
}
