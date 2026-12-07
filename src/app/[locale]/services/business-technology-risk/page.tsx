import type { Metadata } from 'next'
import BusinessTechnologyRiskLanding from '@/components/BusinessTechnologyRiskLanding'
import JsonLd from '@/components/JsonLd'
import { buildPageMetadata } from '@/lib/page-metadata'
import { breadcrumbJsonLd, servicePageJsonLd, webPageJsonLd } from '@/lib/structured-data'

type Props = { params: Promise<{ locale: string }> }
const path = '/services/business-technology-risk'
const COPY = {
  en: { title: 'Business Technology Risk Assessment | ROALLA', name: 'Business Technology Risk Assessment', description: 'Understand risk across cloud applications, connected systems, AI tools and technology suppliers, then prioritize practical improvements.' },
  fr: { title: 'Évaluation des risques technologiques d’affaires | ROALLA', name: 'Évaluation des risques technologiques d’affaires', description: 'Comprenez les risques liés aux applications infonuagiques, systèmes connectés, outils d’IA et fournisseurs, puis priorisez des améliorations pratiques.' },
} as const

export async function generateMetadata({ params }: Props): Promise<Metadata> { const { locale } = await params; const c = COPY[locale === 'fr' ? 'fr' : 'en']; return buildPageMetadata({ locale, path, title: c.title, description: c.description }) }

export default async function Page({ params }: Props) { const { locale } = await params; const language = locale === 'fr' ? 'fr' : 'en'; const c = COPY[language]; return <><JsonLd data={[webPageJsonLd(language, path, c.name, c.description), ...servicePageJsonLd({ locale: language, path, name: c.name, description: c.description, serviceType: c.name, offers: [{ name: c.name, description: c.description }], faqs: [] }), breadcrumbJsonLd(language, [{ name: language === 'fr' ? 'Accueil' : 'Home', path: '' }, { name: language === 'fr' ? 'Conseil technologique' : 'Technology Advisory', path: '/services/technology-advisory' }, { name: c.name }])]} /><BusinessTechnologyRiskLanding locale={language} /></> }
