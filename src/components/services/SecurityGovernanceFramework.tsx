import { Link } from '@/i18n/navigation'
import { ArrowRight, Bot, Database, KeyRound, Network, RefreshCw, Scale } from 'lucide-react'

type Props = {
  locale: string
  compact?: boolean
  service?: 'technology' | 'digital' | 'digital-products' | 'communications' | 'visibility' | 'agentic' | 'business' | 'automation' | 'managed' | 'security'
}

const SERVICE_FOCUS = {
  en: {
    technology: 'For technology decisions, this includes identity dependencies, SSO and MFA, third-party access, AI data use, incident commitments, continuity and exit terms.',
    digital: 'For digital delivery, this includes authentication, role-based access, API security, data lifecycle, dependency management, backup, recovery and production acceptance criteria.',
    'digital-products': 'For digital products, the review is shaped by the product model: tenant isolation, customer identity, workflow integrity, audit trails, transaction protection and maintainable recovery.',
    communications: 'For communications, controls are applied to account protection, customer verification, recordings, CRM integrations, AI permissions, human escalation, audit trails and service continuity.',
    visibility: 'For visibility work, public discoverability is separated from restricted information, crawler policy, tracking privacy, domain trust and access to private documentation.',
    agentic: 'For AI agents, each agent needs a unique identity, bounded tools and credentials, onboarding and offboarding, accountable actions, human checkpoints and an emergency suspension path.',
    business: 'For business advisory, technology dependencies, risk ownership, AI governance, data stewardship and resilience priorities are incorporated into executive planning and accountability.',
    automation: 'For automation, OAuth scopes, service accounts, secrets, API permissions, exception ownership, failure handling and safe rollback are designed with the workflow.',
    managed: 'For ongoing optimization, updates, dependency reviews, monitoring, access reviews, recovery readiness and controlled change become part of the operating rhythm.',
    security: 'For security and compliance work, scope, evidence and specialist responsibilities are stated clearly. Independent examinations, legal opinions and penetration testing remain with qualified providers where required.',
  },
  fr: {
    technology: 'Pour les décisions technologiques, cela comprend les dépendances d’identité, SSO et MFA, accès tiers, usage des données par l’IA, engagements d’incident, continuité et conditions de sortie.',
    digital: 'Pour la livraison numérique, cela comprend authentification, accès par rôle, sécurité des API, cycle de vie des données, dépendances, sauvegarde, reprise et critères d’acceptation avant production.',
    'digital-products': 'Pour les produits numériques, la revue suit le modèle du produit : isolation des locataires, identité client, intégrité des flux, pistes d’audit, protection des transactions et reprise maintenable.',
    communications: 'Pour les communications, les mesures couvrent comptes, vérification client, enregistrements, intégrations CRM, permissions IA, relais humain, pistes d’audit et continuité du service.',
    visibility: 'Pour la visibilité, la découvrabilité publique est séparée de l’information restreinte, des politiques de robots, de la confidentialité du suivi, de la confiance du domaine et des documents privés.',
    agentic: 'Pour les agents IA, chaque agent exige une identité unique, des outils et identifiants limités, une intégration et un retrait, des actions imputables, des contrôles humains et une suspension d’urgence.',
    business: 'Pour le conseil d’affaires, dépendances technologiques, propriété du risque, gouvernance IA, responsabilité des données et priorités de résilience sont intégrées à la planification exécutive.',
    automation: 'Pour l’automatisation, portées OAuth, comptes de service, secrets, permissions API, responsabilité des exceptions, gestion des échecs et retour sécuritaire sont conçus avec le flux.',
    managed: 'Pour l’optimisation continue, mises à jour, revues des dépendances, surveillance, revues d’accès, préparation à la reprise et changements contrôlés deviennent un rythme d’exploitation.',
    security: 'Pour la sécurité et la conformité, la portée, les preuves et les responsabilités spécialisées sont explicites. Les examens indépendants, avis juridiques et tests d’intrusion restent confiés aux spécialistes qualifiés requis.',
  },
} as const

const COPY = {
  en: {
    eyebrow: 'ROALLA delivery standard',
    title: 'Security, governance and resilience by design',
    intro: 'Every engagement starts with the business outcome, then applies the controls that fit the information, systems, suppliers and operational impact in scope. This is a risk-based delivery framework—not a claim of certification or a substitute for legal, privacy or specialist security advice.',
    domains: [
      ['Business ownership', 'Define the outcome, accountable owner, decision rights and acceptable risk.', Scale],
      ['Identity and access', 'Manage employee, supplier, application and AI access with appropriate authentication, permissions and offboarding.', KeyRound],
      ['Information and privacy', 'Classify information and address collection, use, retention, residency, deletion and customer expectations.', Database],
      ['Connected technology', 'Review APIs, integrations, credentials, dependencies and the way systems exchange information.', Network],
      ['Supplier and AI governance', 'Evaluate providers, subprocessors, model use, contractual responsibilities, evidence and exit options.', Bot],
      ['Continuity and assurance', 'Plan for monitoring, incidents, backup, recovery, acceptance and improvement after launch.', RefreshCw],
    ],
    note: 'The depth of each domain is proportionate to the service and risk profile.',
    assessment: 'Explore the Business Technology Risk Assessment',
    insight: 'Read the research behind the framework',
  },
  fr: {
    eyebrow: 'Norme de livraison ROALLA',
    title: 'Sécurité, gouvernance et résilience dès la conception',
    intro: 'Chaque mandat part du résultat d’affaires, puis applique les mesures adaptées aux informations, systèmes, fournisseurs et impacts opérationnels concernés. Il s’agit d’un cadre de livraison fondé sur le risque — pas d’une certification ni d’un substitut aux conseils juridiques, de confidentialité ou de cybersécurité spécialisée.',
    domains: [
      ['Responsabilité d’affaires', 'Définir le résultat, le responsable, les droits de décision et le risque acceptable.', Scale],
      ['Identité et accès', 'Gérer les accès des employés, fournisseurs, applications et IA avec une authentification, des permissions et un retrait appropriés.', KeyRound],
      ['Information et confidentialité', 'Classifier l’information et traiter la collecte, l’utilisation, la conservation, la résidence, la suppression et les attentes clients.', Database],
      ['Technologies connectées', 'Examiner les API, intégrations, identifiants, dépendances et échanges d’information.', Network],
      ['Gouvernance fournisseurs et IA', 'Évaluer les fournisseurs, sous-traitants, usages de modèles, responsabilités contractuelles, preuves et options de sortie.', Bot],
      ['Continuité et assurance', 'Prévoir la surveillance, les incidents, la sauvegarde, la reprise, l’acceptation et l’amélioration après le lancement.', RefreshCw],
    ],
    note: 'La profondeur de chaque domaine est proportionnelle au service et au profil de risque.',
    assessment: 'Explorer l’évaluation des risques technologiques d’affaires',
    insight: 'Lire la recherche à l’origine du cadre',
  },
} as const

export default function SecurityGovernanceFramework({ locale, compact = false, service }: Props) {
  const language = locale === 'fr' ? 'fr' : 'en'
  const c = COPY[language]

  return (
    <section className={compact ? 'py-10' : 'bg-slate-950 py-16 text-white'} aria-labelledby="security-governance-framework-title">
      <div className={compact ? '' : 'container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8'}>
        <div className={compact ? 'rounded-3xl border border-slate-200 bg-slate-50 p-6 sm:p-8' : ''}>
          <p className={`text-xs font-bold uppercase tracking-[0.18em] ${compact ? 'text-primary-dark' : 'text-primary-light'}`}>{c.eyebrow}</p>
          <h2 id="security-governance-framework-title" className={`mt-3 max-w-4xl font-serif text-3xl font-bold sm:text-4xl ${compact ? 'text-slate-950' : 'text-white'}`}>{c.title}</h2>
          <p className={`mt-5 max-w-4xl text-base leading-7 ${compact ? 'text-slate-700' : 'text-slate-300'}`}>{c.intro}</p>
          {service ? <p className={`mt-4 max-w-4xl border-l-4 border-brand-gold pl-4 text-sm font-medium leading-6 ${compact ? 'text-slate-800' : 'text-slate-200'}`}>{SERVICE_FOCUS[language][service]}</p> : null}
          <ol className="mt-8 grid gap-4 md:grid-cols-2 xl:grid-cols-3">
            {c.domains.map(([title, body, Icon], index) => (
              <li key={title} className={`rounded-2xl border p-5 ${compact ? 'border-slate-200 bg-white' : 'border-white/15 bg-white/[0.06]'}`}>
                <div className="flex items-center gap-3">
                  <span className={`flex h-10 w-10 items-center justify-center rounded-full ${compact ? 'bg-primary/10 text-primary-dark' : 'bg-primary/20 text-primary-light'}`}><Icon className="h-5 w-5" aria-hidden /></span>
                  <span className={`text-xs font-bold tabular-nums ${compact ? 'text-slate-500' : 'text-slate-400'}`}>{String(index + 1).padStart(2, '0')}</span>
                </div>
                <h3 className={`mt-4 text-lg font-bold ${compact ? 'text-slate-950' : 'text-white'}`}>{title}</h3>
                <p className={`mt-2 text-sm leading-6 ${compact ? 'text-slate-700' : 'text-slate-300'}`}>{body}</p>
              </li>
            ))}
          </ol>
          <p className={`mt-6 text-sm ${compact ? 'text-slate-600' : 'text-slate-400'}`}>{c.note}</p>
          <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
            <Link href="/services/business-technology-risk" className="inline-flex min-h-12 items-center justify-center rounded-lg bg-primary px-5 py-3 text-sm font-bold text-white hover:bg-primary-dark">
              {c.assessment}<ArrowRight className="ml-2 h-4 w-4" aria-hidden />
            </Link>
            <Link href={{ pathname: '/insights/[slug]', params: { slug: 'saas-ai-business-technology-risk' } }} className={`inline-flex min-h-12 items-center justify-center rounded-lg border px-5 py-3 text-sm font-bold ${compact ? 'border-slate-300 bg-white text-slate-800 hover:border-primary' : 'border-white/25 text-white hover:bg-white/10'}`}>
              {c.insight}
            </Link>
          </div>
        </div>
      </div>
    </section>
  )
}
