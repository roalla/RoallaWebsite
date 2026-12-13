import { ArrowRight, CheckCircle2, ClipboardCheck, FileSearch, Route, ShieldCheck } from 'lucide-react'
import { Link } from '@/i18n/navigation'
import RiskStartingPoints from '@/components/services/RiskStartingPoints'
import SecurityGovernanceFramework from '@/components/services/SecurityGovernanceFramework'

const COPY = {
  en: {
    eyebrow: 'Technology advisory · Business risk',
    title: 'Protect your data and manage risk.',
    intro: 'Find out what to protect first, who can access your information, and how your team could keep working if a critical system or supplier failed.',
    primary: 'Request a Business Technology Risk Review',
    secondary: 'Read the supporting research',
    outcomeTitle: 'Know where you stand. Know what to improve next.',
    outcomeBody: 'This is an executive and operational review of technology dependencies and priorities. It is not a penetration test, certification, legal opinion or guarantee that incidents will not occur.',

    steps: [
      ['Discover', 'Confirm business objectives, critical processes, systems, information and suppliers.', FileSearch],
      ['Assess', 'Review exposure across the six ROALLA framework domains using available evidence.', ClipboardCheck],
      ['Prioritize', 'Connect findings to business impact, accountable owners and practical next actions.', Route],
      ['Decide', 'Choose what to accept, reduce, transfer, investigate or include in a deeper specialist review.', ShieldCheck],
    ],
    includesTitle: 'A proportionate assessment can include',
    includes: [
      'Critical SaaS and operational dependencies',
      'Employee, administrator, service-account and AI access',
      'How you collect, store, share and protect personal and business information',
      'Privacy policies and requirements such as the Personal Information Protection and Electronic Documents Act (PIPEDA), where applicable',
      'Integrations, APIs and credential ownership',
      'Supplier evidence, incident commitments and exit options',
      'Continuity, backup, recovery and manual workarounds',
      'A prioritized improvement roadmap with owners',
    ],
    deliverablesTitle: 'What you receive',
    deliverables: ['Executive risk summary in plain language', 'Dependency and exposure observations', 'Prioritized recommendations by business impact and effort', 'Questions for suppliers or internal owners', 'A practical roadmap and recommended next review'],
    fitTitle: 'A useful starting point when',
    fit: ['Your software stack has grown without one accountable view', 'You are adopting AI, automation or connected applications', 'A renewal, acquisition or supplier decision is approaching', 'Leadership needs a technology-risk view without starting with a large audit', 'A deeper privacy, legal, compliance or technical assessment may be needed but the scope is unclear'],
    closeTitle: 'Start with the business dependency—not a predetermined product.',
    closeBody: 'Tell us which systems, decisions or operational concerns are in scope. ROALLA will confirm whether this assessment is suitable and identify where specialist support may be required.',
    closeCta: 'Request the review',
  },
  fr: {
    eyebrow: 'Conseil technologique · Risque d’affaires',
    title: 'Protégez vos données et gérez les risques.',
    intro: 'Voyez quoi protéger en priorité, qui peut accéder à vos renseignements et comment poursuivre vos activités si un service essentiel tombe en panne.',
    primary: 'Demander une revue des risques technologiques',
    secondary: 'Lire la recherche à l’appui',
    outcomeTitle: 'Sachez où vous en êtes. Sachez quoi améliorer ensuite.',
    outcomeBody: 'Il s’agit d’une revue exécutive et opérationnelle des dépendances et priorités technologiques. Ce n’est ni un test d’intrusion, ni une certification, ni un avis juridique, ni une garantie contre les incidents.',

    steps: [
      ['Découvrir', 'Confirmer les objectifs, processus critiques, systèmes, informations et fournisseurs.', FileSearch],
      ['Évaluer', 'Examiner l’exposition dans les six domaines ROALLA à partir des preuves disponibles.', ClipboardCheck],
      ['Prioriser', 'Relier les constats à l’impact d’affaires, aux responsables et aux prochaines actions.', Route],
      ['Décider', 'Choisir quoi accepter, réduire, transférer, approfondir ou confier à une revue spécialisée.', ShieldCheck],
    ],
    includesTitle: 'Une évaluation proportionnée peut couvrir',
    includes: [
      'Dépendances SaaS et opérationnelles critiques',
      'Accès des employés, administrateurs, comptes de service et IA',
      'Collecte, conservation, communication et protection des renseignements personnels et d’affaires',
      'Politiques de confidentialité et exigences telles que la Loi sur la protection des renseignements personnels et les documents électroniques (LPRPDE), le cas échéant',
      'Intégrations, API et propriété des identifiants',
      'Preuves fournisseurs, engagements d’incident et options de sortie',
      'Continuité, sauvegarde, reprise et solutions manuelles',
      'Feuille de route priorisée avec responsables',
    ],
    deliverablesTitle: 'Ce que vous recevez',
    deliverables: ['Résumé exécutif des risques en langage clair', 'Observations sur les dépendances et l’exposition', 'Recommandations priorisées selon l’impact et l’effort', 'Questions pour les fournisseurs ou responsables internes', 'Feuille de route pratique et prochaine revue recommandée'],
    fitTitle: 'Un bon point de départ lorsque',
    fit: ['Votre portefeuille logiciel a grandi sans vue d’ensemble responsable', 'Vous adoptez l’IA, l’automatisation ou des applications connectées', 'Un renouvellement, une acquisition ou une décision fournisseur approche', 'La direction veut une vue du risque technologique sans lancer un vaste audit', 'Une revue de confidentialité, juridique, conformité ou technique peut être nécessaire, mais sa portée reste floue'],
    closeTitle: 'Commencez par la dépendance d’affaires — pas par un produit prédéterminé.',
    closeBody: 'Indiquez les systèmes, décisions ou préoccupations opérationnelles concernés. ROALLA confirmera si l’évaluation convient et où un soutien spécialisé peut être requis.',
    closeCta: 'Demander la revue',
  },
} as const

export default function BusinessTechnologyRiskLanding({ locale }: { locale: string }) {
  const language = locale === 'fr' ? 'fr' : 'en'
  const c = COPY[language]
  const inquiry = { pathname: '/contact' as const, query: { intent: 'security', offer: 'business-technology-risk-assessment', goal: c.primary, from_page: '/services/business-technology-risk' } }

  return <div className="page-shell bg-white">
    <section data-header-tone="dark" className="bg-slate-950 pt-24 text-white lg:pt-28">
      <div className="container mx-auto grid max-w-7xl gap-8 px-4 py-8 sm:py-12 sm:px-6 lg:grid-cols-[1.15fr_.85fr] lg:px-8 lg:py-20">
        <div><p className="text-xs font-bold uppercase tracking-[.18em] text-primary-light">{c.eyebrow}</p><h1 className="mt-4 max-w-4xl font-serif text-4xl font-bold leading-tight text-white sm:text-5xl lg:text-6xl">{c.title}</h1><p className="mt-6 max-w-3xl text-lg leading-8 text-slate-300">{c.intro}</p><div className="mt-8 flex flex-col gap-3 sm:flex-row"><a href="#risk-starting-points" className="inline-flex min-h-12 items-center justify-center rounded-lg bg-primary px-6 py-3 font-bold text-slate-950 hover:bg-cyan-300">{language === "fr" ? "Trouver la revue adaptée" : "Find the right review"}<ArrowRight className="ml-2 h-4 w-4" aria-hidden /></a><Link href={{ pathname: '/insights/[slug]', params: { slug: 'saas-ai-business-technology-risk' } }} className="inline-flex min-h-12 items-center justify-center rounded-lg border border-white/25 px-6 py-3 font-bold text-white hover:bg-white/10">{c.secondary}</Link></div></div>
        <div className="rounded-3xl border border-white/15 bg-white/[.06] p-7"><p className="text-xs font-bold uppercase tracking-[.16em] text-brand-gold">ROALLA</p><h2 className="mt-3 font-serif text-3xl font-bold text-white">{c.outcomeTitle}</h2><p className="mt-4 leading-7 text-slate-300">{c.outcomeBody}</p></div>
      </div>
    </section>
    <RiskStartingPoints locale={language} />
    <section className="container mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8"><ol className="grid gap-5 md:grid-cols-2 lg:grid-cols-4">{c.steps.map(([title, body, Icon], i) => <li key={title} className="rounded-2xl border border-slate-200 p-6"><Icon className="h-7 w-7 text-primary-dark" aria-hidden /><p className="mt-5 text-xs font-bold text-slate-500">{String(i + 1).padStart(2, '0')}</p><h2 className="mt-2 text-xl font-bold text-slate-950">{title}</h2><p className="mt-2 text-sm leading-6 text-slate-700">{body}</p></li>)}</ol></section>
    <SecurityGovernanceFramework locale={language} />
    <section className="container mx-auto grid max-w-7xl gap-8 px-4 py-16 sm:px-6 lg:grid-cols-3 lg:px-8">{[[c.includesTitle,c.includes],[c.deliverablesTitle,c.deliverables],[c.fitTitle,c.fit]].map(([title, items]) => <div key={title as string} className="rounded-3xl border border-slate-200 bg-slate-50 p-7"><h2 className="font-serif text-2xl font-bold text-slate-950">{title}</h2><ul className="mt-5 space-y-3">{(items as readonly string[]).map(item => <li key={item} className="flex gap-3 text-sm leading-6 text-slate-700"><CheckCircle2 className="mt-1 h-4 w-4 shrink-0 text-primary-dark" aria-hidden />{item}</li>)}</ul></div>)}</section>
    <section className="bg-primary py-16 text-white"><div className="container mx-auto flex max-w-7xl flex-col gap-7 px-4 sm:px-6 lg:flex-row lg:items-center lg:justify-between lg:px-8"><div><h2 className="font-serif text-3xl font-bold text-white">{c.closeTitle}</h2><p className="mt-3 max-w-3xl leading-7 text-primary-lighter">{c.closeBody}</p></div><Link href={inquiry} className="inline-flex min-h-12 shrink-0 items-center justify-center rounded-lg bg-white px-6 py-3 font-bold text-primary-dark">{c.closeCta}<ArrowRight className="ml-2 h-4 w-4" aria-hidden /></Link></div></section>
  </div>
}
