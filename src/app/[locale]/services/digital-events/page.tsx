import React from 'react'
import Script from 'next/script'
import type { Metadata } from 'next'
import { getLocale } from 'next-intl/server'
import EventTechnologyLanding from '@/components/EventTechnologyLanding'
import { buildPageMetadata } from '@/lib/page-metadata'

type Props = {
  params: Promise<{ locale: string }>
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params
  const fr = locale === 'fr'

  return buildPageMetadata({
    locale,
    path: '/services/digital-events',
    title: fr ? 'Technologie et activation événementielles | ROALLA' : 'Event Technology & Enablement | ROALLA',
    description: fr
      ? 'Reliez affichage, QR, collecte, PDV, suivi et analytique pour améliorer l’engagement, les ventes et le rendement de vos événements.'
      : 'Connect displays, QR journeys, lead capture, POS, follow-up and analytics to improve event engagement, sales and measurable return.',
  })
}

export default async function DigitalEventsPage() {
  const locale = await getLocale()
  const fr = locale === 'fr'
  const pageUrl = `https://www.roalla.com/${locale}/services/digital-events`

  const faqs = fr
    ? [
        ['Faut-il un logiciel sur mesure?', 'Habituellement non. ROALLA commence par l’objectif et les systèmes existants.'],
        ['Comment mesure-t-on le succès?', 'Le plan de mesure part des objectifs et documente les limites du suivi.'],
        ['Et si Internet est instable?', 'Nous évaluons la dépendance et définissons des solutions de relève fiables.'],
      ]
    : [
        ['Do we need custom software?', 'Usually not. ROALLA starts with the objective and existing systems.'],
        ['How is success measured?', 'The measurement plan starts with objectives and documents tracking limitations.'],
        ['What if venue internet is unreliable?', 'We assess the dependency and define reliable fallback options.'],
      ]
  const faqJsonLd = {
    '@context': 'https://schema.org', '@type': 'FAQPage',
    mainEntity: faqs.map(([name, text]) => ({ '@type': 'Question', name, acceptedAnswer: { '@type': 'Answer', text } })),
  }

  const servicesJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Service',
    serviceType: fr ? 'Technologie et activation événementielles' : 'Event Technology & Enablement',
    provider: {
      '@type': 'Organization',
      name: 'ROALLA Business Enablement Group',
      url: 'https://www.roalla.com',
    },
    areaServed: 'Global',
    url: pageUrl,
    hasOfferCatalog: {
      '@type': 'OfferCatalog',
      name: fr ? 'Capacités technologiques événementielles' : 'Event technology capabilities',
      itemListElement: (fr
        ? ['Engagement des visiteurs', 'Collecte de prospects', 'Commandes et paiements', 'Analytique événementielle']
        : ['Visitor engagement', 'Lead capture', 'Orders and payments', 'Event analytics']).map((name) => ({
        '@type': 'Offer',
        itemOffered: { '@type': 'Service', name },
      })),
    },
  }

  return (
    <div>
      <Script
        id="digital-events-jsonld"
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(servicesJsonLd) }}
      />
      <Script
        id="digital-events-faq-jsonld"
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />
      <EventTechnologyLanding locale={locale} />
    </div>
  )
}
