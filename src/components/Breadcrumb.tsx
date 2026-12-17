'use client'

import React from 'react'
import { Link } from '@/i18n/navigation'
import { ChevronRight } from 'lucide-react'

type BreadcrumbHref =
  | '/'
  | '/services/business-advisory'
  | '/services/technology-advisory'
  | '/programs/workshops'
  | '/programs/workshops/focus-circle'
  | '/services/digital'
  | '/services/digital-events'
  | '/about'
  | '/partners'
  | '/partners/strategic-relationships'
  | '/partners/technology-providers'
  | '/partners/delivery-platforms'
  | '/partners/evaluation-standard'
  | '/partners/compensation'
  | '/contact'
  | '/services/portfolio'
  | '/assessment'
  | '/faq'
  | '/use-cases'
  | '/website-design'
  | '/insights'
  | '/tools/estimates'
  | '/terms'
  | '/privacy'
  | '/ai-policy'

interface BreadcrumbProps {
  items: { label: string; href?: BreadcrumbHref }[]
}

export default function Breadcrumb({ items }: BreadcrumbProps) {
  return (
    <nav aria-label="Breadcrumb" className="mb-6">
      <ol className="flex flex-wrap items-center gap-1 text-sm text-slate-500">
        {items.map((item, i) => (
          <li key={i} className="flex items-center gap-1">
            {i > 0 && <ChevronRight className="w-4 h-4 text-slate-400 flex-shrink-0" aria-hidden />}
            {item.href ? (
              <Link href={item.href} className="hover:text-primary transition-colors">
                {item.label}
              </Link>
            ) : (
              <span className="font-medium text-slate-900" aria-current="page">
                {item.label}
              </span>
            )}
          </li>
        ))}
      </ol>
    </nav>
  )
}
