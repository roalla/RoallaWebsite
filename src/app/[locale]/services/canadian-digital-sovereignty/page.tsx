import type { Metadata } from 'next'
import { ArrowRight, CheckCircle2, Database, KeyRound, Landmark, Network, ShieldCheck } from 'lucide-react'
import JsonLd from '@/components/JsonLd'
import { Link } from '@/i18n/navigation'
import { digitalSovereigntyContent } from '@/lib/digital-sovereignty-content'
import { buildPageMetadata } from '@/lib/page-metadata'
import { breadcrumbJsonLd, servicePageJsonLd, webPageJsonLd } from '@/lib/structured-data'

type Props = { params: Promise<{ locale: string }> }
const path = '/services/canadian-digital-sovereignty'

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params
  const content = digitalSovereigntyContent[locale === 'fr' ? 'fr' : 'en']
  return buildPageMetadata({ locale, path, title: content.metadataTitle, description: content.metadataDescription })
}

const pillarIcons = [Database, KeyRound, Network, Landmark]

export default async function CanadianDigitalSovereigntyPage({ params }: Props) {
  const { locale } = await params
  const language = locale === 'fr' ? 'fr' : 'en'
  const c = digitalSovereigntyContent[language]

  return (
    <div className="page-shell bg-slate-50">
      <JsonLd data={[
        webPageJsonLd(language, path, c.title, c.metadataDescription),
        ...servicePageJsonLd({ locale: language, path, name: c.title, description: c.metadataDescription, serviceType: language === 'fr' ? 'Conseil en souveraineté numérique canadienne' : 'Canadian Digital Sovereignty Advisory', offers: [], faqs: [] }),
        breadcrumbJsonLd(language, [
          { name: language === 'fr' ? 'Accueil' : 'Home', path: '' },
          { name: language === 'fr' ? 'Conseil technologique' : 'Technology Advisory', path: '/services/technology-advisory' },
          { name: language === 'fr' ? 'Souveraineté numérique canadienne' : 'Canadian Digital Sovereignty' },
        ]),
      ]} />

      <section data-header-tone="dark" className="relative overflow-hidden bg-slate-950 px-4 pb-20 pt-28 text-white sm:px-6 lg:px-8 lg:pb-24 lg:pt-32">
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_78%_20%,rgba(6,182,212,0.20),transparent_36%),radial-gradient(circle_at_20%_90%,rgba(234,179,8,0.12),transparent_32%)]" />
        <div className="relative mx-auto max-w-6xl">
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-cyan-300">{c.eyebrow}</p>
          <h1 className="mt-5 max-w-4xl font-serif text-4xl font-extrabold leading-tight text-white sm:text-5xl lg:text-6xl">{c.title}</h1>
          <p className="mt-6 max-w-3xl text-lg leading-8 text-slate-200 sm:text-xl">{c.intro}</p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Link href={{ pathname: '/contact', query: { intent: 'consulting', focus: 'technology', need: 'digital-sovereignty', offer: "canadian-digital-sovereignty", from_page: path } }} className="inline-flex min-h-12 items-center justify-center gap-2 rounded-lg bg-primary px-5 py-3 text-sm font-semibold text-white hover:bg-cyan-600">
              {c.primaryCta}<ArrowRight className="h-4 w-4" aria-hidden />
            </Link>
            <Link href={{ pathname: '/insights/[slug]', params: { slug: 'data-residency-sovereignty-hosting-location' } }} className="inline-flex min-h-12 items-center justify-center rounded-lg border border-white/30 bg-white/5 px-5 py-3 text-sm font-semibold text-white hover:bg-white/10">
              {c.secondaryCta}
            </Link>
          </div>
        </div>
      </section>

      <div className="mx-auto max-w-6xl space-y-20 px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
        <section className="grid gap-8 lg:grid-cols-[0.8fr_1.2fr] lg:items-center">
          <div><ShieldCheck className="h-10 w-10 text-primary" aria-hidden /><h2 className="mt-4 font-serif text-3xl font-bold text-slate-950">{c.definitionTitle}</h2></div>
          <p className="text-lg leading-8 text-slate-700">{c.definitionBody}</p>
        </section>

        <section aria-labelledby="sovereignty-pillars">
          <h2 id="sovereignty-pillars" className="font-serif text-3xl font-bold text-slate-950">{c.pillarsTitle}</h2>
          <div className="mt-8 grid gap-5 md:grid-cols-2">
            {c.pillars.map((pillar, index) => {
              const Icon = pillarIcons[index]
              return <article key={pillar.title} className="rounded-2xl border border-slate-200 bg-white p-6 shadow-card">
                <Icon className="h-8 w-8 text-primary" aria-hidden />
                <h3 className="mt-4 text-xl font-bold text-slate-950">{pillar.title}</h3>
                <p className="mt-2 leading-7 text-slate-600">{pillar.body}</p>
                <ul className="mt-5 space-y-2">{pillar.checks.map((check) => <li key={check} className="flex gap-2 text-sm text-slate-700"><CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-amber-600" aria-hidden />{check}</li>)}</ul>
              </article>
            })}
          </div>
        </section>

        <section className="overflow-hidden rounded-3xl bg-slate-950 text-white shadow-xl">
          <div className="grid gap-8 px-6 py-10 sm:px-10 lg:grid-cols-[1fr_0.9fr] lg:px-12 lg:py-14">
            <div><KeyRound className="h-9 w-9 text-amber-400" aria-hidden /><h2 className="mt-5 font-serif text-3xl font-bold text-white">{c.pqTitle}</h2><p className="mt-4 leading-7 text-slate-200">{c.pqBody}</p></div>
            <div><ul className="space-y-3">{c.pqActions.map((action) => <li key={action} className="flex gap-3 rounded-xl bg-white/5 p-3 text-sm leading-6 text-slate-100"><CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-cyan-300" aria-hidden />{action}</li>)}</ul></div>
          </div>
          <p className="border-t border-white/10 bg-white/5 px-6 py-5 text-sm leading-6 text-slate-300 sm:px-10 lg:px-12">{c.pqBoundary}</p>
          <div className="px-6 pb-6 pt-2 sm:px-10 lg:px-12">
            <Link href="/services/post-quantum-readiness" className="inline-flex min-h-11 items-center gap-2 font-semibold text-cyan-300 underline underline-offset-4 hover:text-white">
              {language === 'fr' ? 'Explorer la revue de préparation postquantique' : 'Explore the Post-Quantum Readiness Review'}
              <ArrowRight className="h-4 w-4 shrink-0" aria-hidden />
            </Link>
          </div>
        </section>

        <section className="grid gap-10 lg:grid-cols-2">
          <div><h2 className="font-serif text-3xl font-bold text-slate-950">{c.approachTitle}</h2><ol className="mt-6 space-y-5">{c.approach.map((step, index) => <li key={step.title} className="flex gap-4"><span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-primary text-sm font-bold text-white">{index + 1}</span><div><h3 className="font-bold text-slate-950">{step.title}</h3><p className="mt-1 leading-6 text-slate-600">{step.body}</p></div></li>)}</ol></div>
          <div className="rounded-2xl border border-slate-200 bg-white p-7 shadow-card"><h2 className="font-serif text-2xl font-bold text-slate-950">{c.deliverablesTitle}</h2><ul className="mt-6 space-y-4">{c.deliverables.map((item) => <li key={item} className="flex gap-3 text-slate-700"><CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-primary" aria-hidden />{item}</li>)}</ul></div>
        </section>

        <section>
          <h2 className="font-serif text-3xl font-bold text-slate-950">{c.insightsTitle}</h2>
          <div className="mt-6 grid gap-4 md:grid-cols-2">
            {c.insights.map((item) => <Link key={item.href} href={{ pathname: '/insights/[slug]', params: { slug: item.href.split('/').pop()! } }} className="group rounded-xl border border-slate-200 bg-white p-5 font-semibold leading-6 text-slate-900 shadow-sm hover:border-primary/40 hover:shadow-card">{item.label}<ArrowRight className="mt-4 h-4 w-4 text-primary transition-transform group-hover:translate-x-1" aria-hidden /></Link>)}
            <Link href="/services/critical-technology-supplier-review" className="group rounded-xl border border-primary/20 bg-white p-5 font-semibold leading-6 text-slate-900 shadow-sm hover:border-primary/40 hover:shadow-card">
              {language === 'fr' ? 'Évaluer un fournisseur avant le renouvellement' : 'Review a supplier before renewal'}
              <ArrowRight className="mt-4 h-4 w-4 text-primary transition-transform group-hover:translate-x-1" aria-hidden />
            </Link>
          </div>
        </section>
      </div>

      <section className="bg-primary px-4 py-14 text-white sm:px-6 lg:px-8"><div className="mx-auto flex max-w-6xl flex-col gap-6 lg:flex-row lg:items-center lg:justify-between"><div className="max-w-3xl"><h2 className="font-serif text-3xl font-bold">{c.finalTitle}</h2><p className="mt-3 leading-7 text-cyan-50">{c.finalBody}</p></div><Link href={{ pathname: '/contact', query: { intent: 'consulting', focus: 'technology', need: 'digital-sovereignty', offer: "canadian-digital-sovereignty", from_page: path } }} className="inline-flex min-h-12 shrink-0 items-center justify-center gap-2 rounded-lg bg-white px-5 py-3 text-sm font-bold text-primary-dark hover:bg-cyan-50">{c.finalCta}<ArrowRight className="h-4 w-4" aria-hidden /></Link></div></section>
    </div>
  )
}
