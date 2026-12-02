'use client'

import type { ComponentProps, MouseEvent } from 'react'
import { Link } from '@/i18n/navigation'
import { trackAnalyticsEvent } from '@/lib/analytics'

type Props = ComponentProps<typeof Link> & {
  analyticsLocation: string
  locale: string
  outcome: string
}

export default function TrackedOutcomeLink({
  analyticsLocation,
  locale,
  outcome,
  onClick,
  ...props
}: Props) {
  const handleClick = (event: MouseEvent<HTMLAnchorElement>) => {
    trackAnalyticsEvent('outcome_selection', {
      location: analyticsLocation,
      outcome,
      locale,
    })
    onClick?.(event)
  }

  return <Link {...props} onClick={handleClick} />
}
