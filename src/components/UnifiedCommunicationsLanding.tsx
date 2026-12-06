'use client'

import { useMemo, useRef, useState } from 'react'
import Image from 'next/image'
import {
  ArrowRight,
  Bot,
  Check,
  MessagesSquare,
  Network,
  PhoneCall,
  UsersRound,
} from 'lucide-react'
import { Link } from '@/i18n/navigation'
import Reveal from '@/components/motion/Reveal'
import UnifiedCommunicationsLogoStrip from '@/components/UnifiedCommunicationsLogoStrip'
import { trackAnalyticsEvent } from '@/lib/analytics'
import type { CommunicationsSituation } from '@/lib/communications-value-brief'

type ChallengeId = 'missed' | 'fragmented' | 'legacy' | 'capacity' | 'ai'

const briefSituation: Record<ChallengeId, CommunicationsSituation> = {
  missed: 'current-cloud-unsure',
  fragmented: 'fragmented',
  legacy: 'pots-legacy',
  capacity: 'current-cloud-unsure',
  ai: 'current-cloud-unsure',
}

const challengeIcons = {
  missed: PhoneCall,
  fragmented: MessagesSquare,
  legacy: Network,
  capacity: UsersRound,
  ai: Bot,
} as const

const copy = {
  en: {
    metadataPath: '/services/unified-communications-contact-centres-ai-employees',
    eyebrow: 'Unified communications · Contact centres · AI Employees',
    title: 'Turn every conversation into connected, accountable work.',
    lead: 'ROALLA helps organizations design and source cloud calling, collaboration, contact-centre and AI Employee capabilities around the customer and employee experience—not a vendor catalogue.',
    primary: 'Choose your business challenge',
    secondary: 'Talk through this challenge',
    heroImageAlt: 'Contact-centre professional supporting customers in a modern communications environment',
    heroVisualTitle: 'Never miss an opportunity to connect.',
    capabilityChips: ['Voice & collaboration', 'Customer experience', 'AI-powered service'],
    proof: ['Vendor-neutral requirements', 'UCaaS + CCaaS + AI in one plan', 'Human handoff and governance built in'],
    selectorEyebrow: 'Start with the operating problem',
    selectorTitle: 'What is making communication harder than it should be?',
    selectorLead: 'Select the closest challenge. The recommended starting point changes with your answer.',
    selected: 'Selected',
    challengeLabel: 'Business challenge selector',
    challenges: {
      missed: {
        label: 'Calls are missed or routed poorly',
        title: 'Protect the moments when customers are trying to reach you.',
        body: 'Map call flows, queues, hours, overflow and escalation before comparing platforms. The first win is a reliable path to the right person—with reporting that shows where demand is being lost.',
        result: 'Call-flow blueprint, service-level measures and a qualified UCaaS/CCaaS shortlist.',
      },
      fragmented: {
        label: 'Channels and teams are fragmented',
        title: 'Create one operating view across voice, messaging and customer context.',
        body: 'Connect channels, CRM records, ownership and follow-up so customers do not have to repeat themselves and teams can see what happened before the handoff.',
        result: 'Channel architecture, integration requirements and accountable handoff design.',
      },
      legacy: {
        label: 'Legacy phone costs or contracts are rising',
        title: 'Build the business case before the renewal deadline builds it for you.',
        body: 'Inventory numbers, lines, devices, specialty services and carrier terms, then compare total transition cost—not only monthly licences.',
        result: 'Current-cost baseline, target requirements and a staged migration plan.',
      },
      capacity: {
        label: 'Service demand exceeds team capacity',
        title: 'Use automation to give people capacity—not to hide broken service.',
        body: 'Identify repeatable requests, knowledge gaps and safe automation boundaries. Keep exceptions, empathy and consequential decisions with accountable people.',
        result: 'Demand segmentation, automation candidates and workforce impact plan.',
      },
      ai: {
        label: 'We need an AI Employee on the frontline',
        title: 'Give the AI Employee a defined job, approved knowledge and a human exit.',
        body: 'Define what it may answer, what it may do, which systems it can access and exactly when a person takes over—with context intact.',
        result: 'AI Employee role charter, knowledge readiness and governed pilot scope.',
      },
    },
    recommendation: 'Recommended starting point',
    recommendationCta: 'Bring this challenge to ROALLA',
    briefCta: 'Build the free communications value brief',
    relatedTitle: 'Already exploring one part of the model?',
    techLink: 'Explore Technology Advisory',
    aiLink: 'Explore AI Employee by industry',
    logoStripEyebrow: 'Platforms and partners we can source through',
    logoStripLabel: 'Communications platform partners',
    allianceLine:
      'Need a contact-centre specialist? ROALLA can coordinate delivery through the Alliance Network.',
    allianceCta: 'See Alliance Network delivery',
    outcomesTitle: 'Improve access, service and productivity—not just the phone system',
    outcomesLead: 'The platform matters only when it helps customers reach the right help, gives staff useful context, and makes service performance visible.',
    outcomes: [
      ['Customer access', 'Give customers a clear path across calling, messaging and approved digital channels.'],
      ['Fewer missed opportunities', 'Use hours, queues, overflow, callbacks and ownership so demand does not disappear.'],
      ['Faster response', 'Route by need, priority, language, location or skill and measure the wait.'],
      ['Better resolution', 'Connect customer context, knowledge, handoffs and follow-up around the complete issue.'],
      ['Staff productivity', 'Reduce duplicate entry, repeated questions and manual coordination across disconnected tools.'],
      ['Continuity', 'Plan redundancy, failover, emergency routing and recovery for critical communications.'],
      ['Cost clarity', 'Compare current total cost, transition effort, licensing, connectivity and operating support.'],
      ['Measurable outcomes', 'Baseline service, adoption, quality and commercial indicators before implementation.'],
    ],
    journeyTitle: 'One accountable path from first contact to resolution',
    journeyLead: 'Design the operating journey before choosing the platform. Automation and AI can support defined steps while people retain exceptions, empathy and consequential decisions.',
    journey: ['Customer reaches out', 'Identity and intent understood', 'Right queue, person or AI Employee', 'Context travels with the handoff', 'Issue resolved or next action owned', 'Service evidence improves the model'],
    modelTitle: 'Modernize without losing operational control',
    model: [
      ['Discover & baseline', 'Map volumes, missed demand, service levels, workflows, costs, contracts, risks and user needs.'],
      ['Design & select', 'Define requirements, integrations, governance and evaluation criteria before comparing providers.'],
      ['Implement & adopt', 'Configure, integrate, migrate, test, train and stage rollout with clear ownership and rollback planning.'],
      ['Operate & improve', 'Review service, quality, adoption, capacity, cost and automation evidence against the baseline.'],
    ],
    measuresTitle: 'Measure the change in business terms',
    measuresLead: 'The exact scorecard depends on the operating model and available data. ROALLA helps define reliable baselines instead of inventing promised improvements.',
    measures: [['Access', 'Answered, abandoned, callback and overflow patterns'], ['Responsiveness', 'Wait, first response and time-to-service'], ['Resolution', 'Transfers, repeat contacts, first-contact resolution and follow-up'], ['Productivity', 'Handle work, after-call effort, schedule adherence and automation containment'], ['Experience', 'Quality review, customer feedback, complaints and accessibility'], ['Continuity', 'Availability, failover tests, recovery and incident learning'], ['Cost', 'Current run rate, licences, carrier services, transition and support'], ['Commercial value', 'Qualified inquiries, bookings, retained demand and attributable outcomes']],
    considerationsTitle: 'Operational considerations belong in the design',
    considerations: [['Integration & data', 'CRM, ticketing, identity, directories, knowledge, recording and reporting.'], ['Privacy & security', 'Consent, retention, access, residency, payment handling and AI boundaries.'], ['People & adoption', 'Roles, training, coaching, workforce impact and change communications.'], ['Reliability', 'Connectivity, emergency calling, number porting, failover and business continuity.']],
    faqTitle: 'Communications modernization questions',
    faqs: [['Do we need to replace everything at once?', 'Not necessarily. A phased plan can protect critical numbers and workflows while priority teams or locations move first.'], ['Is ROALLA tied to one platform?', 'No. ROALLA develops vendor-neutral requirements and can source through multiple providers and specialist partners.'], ['Where should AI be used?', 'Start with high-volume, well-understood work supported by approved knowledge and safe actions. Define human handoff, monitoring and accountability before launch.'], ['Can this integrate with our CRM?', 'Often, yes. The design confirms the customer record, data flow, supported APIs, ownership and failure handling before a provider is selected.'], ['How do you build the business case?', 'Baseline current costs and service evidence, identify avoidable demand or effort, estimate transition cost, and document assumptions rather than promising a generic return.'], ['How is continuity protected?', 'The plan addresses carrier and internet dependency, emergency routing, failover, number-porting risk, recovery procedures and accountable testing.']],
    finalTitle: 'Make every customer contact easier to reach, own and improve.',
    finalBody: 'Bring the operating problem, renewal date or service evidence. ROALLA will help define the right starting point before a platform decision is made.',
    finalCta: 'Discuss your communications outcome', finalNote: 'No obligation. Provider fit, compensation and delivery roles are disclosed before commitment.',
  },
  fr: {
    metadataPath: '/services/unified-communications-contact-centres-ai-employees',
    eyebrow: 'Communications unifiées · Centres de contact · Employés IA',
    title: 'Transformez chaque conversation en travail connecté et responsable.',
    lead: 'ROALLA aide les organisations à concevoir et sourcer la téléphonie infonuagique, la collaboration, le centre de contact et les employés IA autour de l’expérience client et employé—pas d’un catalogue fournisseur.',
    primary: 'Choisir votre enjeu d’affaires', secondary: 'Discuter de cet enjeu',
    heroImageAlt: 'Professionnelle de centre de contact au service des clients dans un environnement de communications moderne',
    heroVisualTitle: 'Ne manquez jamais une occasion de créer un lien.',
    capabilityChips: ['Voix et collaboration', 'Expérience client', 'Service propulsé par l’IA'],
    proof: ['Exigences neutres', 'UCaaS + CCaaS + IA dans un même plan', 'Relais humain et gouvernance intégrés'],
    selectorEyebrow: 'Commencez par le problème opérationnel', selectorTitle: 'Qu’est-ce qui rend les communications plus difficiles qu’elles ne devraient l’être?', selectorLead: 'Choisissez l’enjeu le plus proche. Le point de départ recommandé s’adapte à votre réponse.', selected: 'Sélectionné', challengeLabel: 'Sélecteur d’enjeu d’affaires',
    challenges: {
      missed: { label: 'Les appels sont manqués ou mal acheminés', title: 'Protégez les moments où les clients tentent de vous joindre.', body: 'Cartographiez les parcours, files, heures, débordements et escalades avant de comparer les plateformes. Le premier gain est un chemin fiable vers la bonne personne, avec des données sur la demande perdue.', result: 'Plan des parcours d’appels, mesures de service et courte liste UCaaS/CCaaS.' },
      fragmented: { label: 'Les canaux et équipes sont fragmentés', title: 'Créez une vue opérationnelle commune pour la voix, les messages et le contexte client.', body: 'Reliez canaux, dossiers CRM, responsabilités et suivis afin que les clients ne se répètent pas et que les équipes voient l’historique avant le relais.', result: 'Architecture des canaux, exigences d’intégration et conception des relais.' },
      legacy: { label: 'Les coûts ou contrats de téléphonie augmentent', title: 'Bâtissez le dossier d’affaires avant que le renouvellement le fasse pour vous.', body: 'Inventoriez numéros, lignes, appareils, services spécialisés et modalités, puis comparez le coût total de transition—pas seulement les licences.', result: 'Base de coûts, exigences cibles et plan de migration graduelle.' },
      capacity: { label: 'La demande dépasse la capacité de l’équipe', title: 'Utilisez l’automatisation pour redonner de la capacité—pas pour cacher un service brisé.', body: 'Repérez les demandes répétitives, les lacunes de connaissances et les limites sécuritaires. Gardez les exceptions, l’empathie et les décisions importantes avec des personnes responsables.', result: 'Segmentation de la demande, candidats à l’automatisation et plan d’impact.' },
      ai: { label: 'Nous avons besoin d’un employé IA en première ligne', title: 'Donnez à l’employé IA un rôle défini, des connaissances approuvées et une sortie humaine.', body: 'Définissez ce qu’il peut répondre et faire, les systèmes accessibles et le moment exact où une personne reprend avec le contexte intact.', result: 'Charte du rôle, préparation des connaissances et portée d’un pilote gouverné.' },
    },
    recommendation: 'Point de départ recommandé', recommendationCta: 'Présenter cet enjeu à ROALLA', briefCta: 'Créer la fiche de valeur communications gratuite',
    relatedTitle: 'Vous explorez déjà une partie du modèle?', techLink: 'Explorer le conseil technologique', aiLink: 'Explorer l’employé IA par industrie',
    logoStripEyebrow: 'Plateformes et partenaires que nous pouvons sourcer',
    logoStripLabel: 'Partenaires de plateformes de communications',
    allianceLine:
      'Besoin d’un spécialiste des centres de contact? ROALLA peut coordonner le mandat avec son réseau d’alliances.',
    allianceCta: 'Voir la livraison du réseau d’alliances',
    outcomesTitle: 'Améliorez accès, service et productivité, pas seulement la téléphonie', outcomesLead: 'La plateforme compte seulement si elle aide les clients à joindre la bonne ressource, donne du contexte au personnel et rend la performance visible.',
    outcomes: [['Accès client', 'Offrir un parcours clair par appel, message et canaux numériques approuvés.'], ['Moins d’occasions manquées', 'Utiliser horaires, files, débordement, rappels et responsables pour conserver la demande.'], ['Réponse plus rapide', 'Acheminer selon besoin, priorité, langue, lieu ou compétence et mesurer l’attente.'], ['Meilleure résolution', 'Relier contexte, connaissances, relais et suivi autour du problème complet.'], ['Productivité du personnel', 'Réduire double saisie, questions répétées et coordination manuelle.'], ['Continuité', 'Planifier redondance, relève, acheminement d’urgence et reprise.'], ['Clarté des coûts', 'Comparer coût total actuel, transition, licences, connectivité et soutien.'], ['Résultats mesurables', 'Établir les indicateurs de service, adoption, qualité et valeur avant la mise en œuvre.']],
    journeyTitle: 'Un parcours responsable du premier contact à la résolution', journeyLead: 'Concevez le parcours opérationnel avant de choisir la plateforme. L’automatisation et l’IA soutiennent les étapes définies tandis que les personnes gardent exceptions, empathie et décisions importantes.', journey: ['Le client communique', 'Identité et intention comprises', 'Bonne file, personne ou employé IA', 'Le contexte suit le relais', 'Résolution ou prochaine action attribuée', 'Les données améliorent le modèle'],
    modelTitle: 'Moderniser sans perdre le contrôle opérationnel', model: [['Découvrir et établir la référence', 'Cartographier volumes, demande manquée, niveaux de service, flux, coûts, contrats, risques et besoins.'], ['Concevoir et sélectionner', 'Définir exigences, intégrations, gouvernance et critères avant de comparer.'], ['Mettre en œuvre et faire adopter', 'Configurer, intégrer, migrer, tester, former et déployer graduellement avec responsabilités claires.'], ['Exploiter et améliorer', 'Examiner service, qualité, adoption, capacité, coût et automatisation selon la référence.']],
    measuresTitle: 'Mesurer le changement en termes d’affaires', measuresLead: 'Le tableau de bord dépend du modèle et des données disponibles. ROALLA aide à établir une référence fiable plutôt qu’à inventer des améliorations promises.', measures: [['Accès', 'Réponses, abandons, rappels et débordements'], ['Réactivité', 'Attente, première réponse et délai de service'], ['Résolution', 'Transferts, contacts répétés, résolution initiale et suivi'], ['Productivité', 'Traitement, travail après appel, horaires et confinement automatisé'], ['Expérience', 'Qualité, rétroaction, plaintes et accessibilité'], ['Continuité', 'Disponibilité, tests de relève, reprise et incidents'], ['Coût', 'Coût actuel, licences, services, transition et soutien'], ['Valeur commerciale', 'Demandes qualifiées, réservations, demande conservée et résultats attribuables']],
    considerationsTitle: 'Les considérations opérationnelles font partie de la conception', considerations: [['Intégration et données', 'CRM, billets, identité, annuaires, connaissances, enregistrement et rapports.'], ['Vie privée et sécurité', 'Consentement, conservation, accès, résidence, paiements et limites IA.'], ['Personnes et adoption', 'Rôles, formation, coaching, impact sur les effectifs et communications.'], ['Fiabilité', 'Connectivité, appels d’urgence, portage, relève et continuité.']],
    faqTitle: 'Questions sur la modernisation des communications', faqs: [['Faut-il tout remplacer en même temps?', 'Pas nécessairement. Un plan graduel peut protéger les numéros et flux critiques pendant que les équipes prioritaires migrent.'], ['ROALLA est-elle liée à une plateforme?', 'Non. ROALLA définit des exigences neutres et peut sourcer auprès de plusieurs fournisseurs et spécialistes.'], ['Où utiliser l’IA?', 'Commencez par du travail fréquent et bien compris, avec connaissances approuvées, actions sécuritaires, relais humain et suivi.'], ['Peut-on intégrer notre CRM?', 'Souvent oui. La conception confirme le dossier client, les données, API, responsabilités et gestion des échecs avant la sélection.'], ['Comment bâtir le dossier d’affaires?', 'Établir coûts et service actuels, repérer la demande ou l’effort évitable, estimer la transition et documenter les hypothèses.'], ['Comment protéger la continuité?', 'Le plan traite dépendances, urgence, relève, risques de portage, reprise et tests responsables.']],
    finalTitle: 'Rendez chaque contact client plus facile à joindre, prendre en charge et améliorer.', finalBody: 'Apportez le problème opérationnel, la date de renouvellement ou les données de service. ROALLA aidera à définir le bon point de départ avant la décision de plateforme.', finalCta: 'Discuter du résultat communications', finalNote: 'Sans obligation. L’adéquation, la rémunération et les rôles sont divulgués avant l’engagement.',
  },
} as const

export default function UnifiedCommunicationsLanding({ locale }: { locale: string }) {
  const language = locale === 'fr' ? 'fr' : 'en'
  const c = copy[language]
  const [challengeId, setChallengeId] = useState<ChallengeId>('missed')
  const recommendationRef = useRef<HTMLDivElement>(null)
  const challenge = c.challenges[challengeId]
  const challengeEntries = useMemo(
    () => (Object.entries(c.challenges) as [ChallengeId, (typeof c.challenges)[ChallengeId]][]),
    [c.challenges],
  )

  const chooseChallenge = (id: ChallengeId) => {
    setChallengeId(id)
    if (window.matchMedia('(max-width: 1023px)').matches) {
      requestAnimationFrame(() => recommendationRef.current?.scrollIntoView({
        block: 'start',
        behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth',
      }))
    }
    trackAnalyticsEvent('technology_category_selected', { category: `unified-comms-${id}` })
  }

  const attribution = {
    selected_problem: challengeId,
    campaign: 'unified-communications-contact-centres-ai-employees',
    conversion_source: 'unified_comms_landing',
    entry_page: c.metadataPath,
  }
  const briefHref = {
    pathname: '/tools/communications-value-brief' as const,
    query: { ...attribution, situation: briefSituation[challengeId], ...(challengeId === 'fragmented' || challengeId === 'legacy' ? {} : { scope: 'cc' }) },
  }
  const contactHref = {
    pathname: '/contact' as const,
    query: {
      intent: 'consulting',
      focus: 'technology',
      need: 'communications-modernization',
      goal: challenge.label,
      signal: challengeId,
      ...attribution,
      from_page: c.metadataPath,
    },
  }

  return (
    <div className="page-shell bg-white">
      <main>
        <section data-header-tone="dark" className="relative isolate overflow-hidden bg-slate-950 px-4 pb-20 pt-32 text-white sm:px-6 lg:px-8 lg:pb-24 lg:pt-40">
          <div className="absolute inset-0 -z-20 bg-[radial-gradient(circle_at_78%_20%,rgba(0,180,197,0.28),transparent_34%),radial-gradient(circle_at_18%_88%,rgba(242,193,78,0.18),transparent_30%)]" aria-hidden />
          <div className="absolute inset-0 -z-10 opacity-20 [background-image:linear-gradient(rgba(255,255,255,.08)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,.08)_1px,transparent_1px)] [background-size:48px_48px]" aria-hidden />
          <div className="mx-auto grid max-w-6xl gap-12 lg:grid-cols-[1.15fr_.85fr] lg:items-end">
            <Reveal when="mount">
              <p className="text-xs font-bold uppercase tracking-[0.18em] text-cyan-300">{c.eyebrow}</p>
              <h1 className="mt-5 max-w-4xl font-serif text-4xl font-bold leading-[1.04] text-white sm:text-5xl lg:text-6xl">{c.title}</h1>
              <p className="mt-6 max-w-3xl text-lg leading-8 text-slate-200">{c.lead}</p>
              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <a href="#challenge-selector" className="inline-flex min-h-12 items-center justify-center rounded-lg bg-brand-gold px-6 py-3 font-bold text-slate-950 hover:bg-brand-gold-light">
                  {c.primary}<ArrowRight className="ml-2 h-4 w-4" aria-hidden />
                </a>
                <Link href={contactHref} className="inline-flex min-h-12 items-center justify-center rounded-lg border border-white/30 bg-white/10 px-6 py-3 font-bold text-white hover:bg-white/15">{c.secondary}</Link>
              </div>
            </Reveal>
            <Reveal when="mount" delayMs={100} className="overflow-hidden rounded-2xl border border-white/15 bg-slate-900 shadow-2xl shadow-black/30">
              <figure>
                <div className="relative aspect-[16/10] overflow-hidden bg-slate-900">
                  <Image
                    src="/images/services/unified-communications-contact-centre-hero.webp"
                    alt={c.heroImageAlt}
                    fill
                    priority
                    fetchPriority="high"
                    sizes="(max-width: 1023px) 100vw, 42vw"
                    className="object-cover object-center"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/5 to-transparent" aria-hidden />
                  <figcaption className="absolute inset-x-0 bottom-0 p-5 sm:p-6">
                    <p className="max-w-lg font-serif text-xl font-bold leading-tight text-white sm:text-2xl">
                      {c.heroVisualTitle}
                    </p>
                  </figcaption>
                </div>
                <div className="flex flex-wrap gap-2 border-t border-white/10 p-4">
                  {c.capabilityChips.map((chip) => (
                    <span key={chip} className="rounded-full border border-white/10 bg-white/10 px-3 py-1.5 text-xs font-bold text-slate-100">
                      {chip}
                    </span>
                  ))}
                </div>
              </figure>
            </Reveal>
          </div>
          <Reveal when="mount" delayMs={160} className="mx-auto mt-10 grid max-w-6xl gap-3 border-t border-white/15 pt-6 sm:grid-cols-3">
            {c.proof.map((item) => (
              <div key={item} className="flex items-center gap-3 text-sm font-semibold text-slate-200">
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-cyan-300/10 text-cyan-300">
                  <Check className="h-4 w-4" aria-hidden />
                </span>
                {item}
              </div>
            ))}
          </Reveal>
        </section>

        <UnifiedCommunicationsLogoStrip eyebrow={c.logoStripEyebrow} listLabel={c.logoStripLabel}>
          <p className="mt-4 text-center text-sm leading-6 text-slate-600">
            {c.allianceLine}{' '}
            <Link
              href={{ pathname: '/partners/strategic-relationships', hash: 'alliance-network' }}
              className="inline-flex shrink-0 items-center text-sm font-semibold text-primary-dark hover:underline"
            >
              {c.allianceCta}
              <ArrowRight className="ml-2 h-4 w-4" aria-hidden />
            </Link>
          </p>
        </UnifiedCommunicationsLogoStrip>

        <section id="challenge-selector" className="scroll-mt-24 border-b border-slate-200 bg-slate-50 py-20">
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <Reveal className="max-w-3xl">
              <p className="text-xs font-bold uppercase tracking-[0.18em] text-primary-dark">{c.selectorEyebrow}</p>
              <h2 className="mt-3 font-serif text-3xl font-bold text-slate-950 sm:text-4xl">{c.selectorTitle}</h2>
              <p className="mt-4 text-base leading-7 text-slate-600">{c.selectorLead}</p>
            </Reveal>
            <div className="mt-10 grid gap-6 lg:grid-cols-[.82fr_1.18fr]">
              <div role="listbox" aria-label={c.challengeLabel} className="space-y-2">
                {challengeEntries.map(([id, item]) => {
                  const Icon = challengeIcons[id]
                  const selected = id === challengeId
                  return (
                    <button key={id} type="button" role="option" aria-selected={selected} onClick={() => chooseChallenge(id)} className={`flex min-h-16 w-full items-center gap-3 rounded-xl border px-4 py-3 text-left transition ${selected ? 'border-slate-950 bg-slate-950 text-white ring-2 ring-slate-950' : 'border-slate-200 bg-white text-slate-800 hover:border-primary/50'}`}>
                      <Icon className={`h-5 w-5 shrink-0 ${selected ? 'text-brand-gold' : 'text-primary-dark'}`} aria-hidden />
                      <span className="flex-1 text-sm font-semibold leading-5">{item.label}</span>
                      {selected ? <span className="text-[10px] font-bold uppercase tracking-wider text-cyan-300">{c.selected}</span> : null}
                    </button>
                  )
                })}
              </div>
              <div ref={recommendationRef} aria-live="polite" className="scroll-mt-24 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
                <p className="text-xs font-bold uppercase tracking-[0.16em] text-primary-dark">{c.recommendation}</p>
                <h3 className="mt-3 font-serif text-2xl font-bold text-slate-950 sm:text-3xl">{challenge.title}</h3>
                <p className="mt-4 text-base leading-7 text-slate-700">{challenge.body}</p>
                <div className="mt-6 flex gap-3 rounded-xl bg-primary/[0.07] p-4">
                  <Check className="mt-0.5 h-5 w-5 shrink-0 text-primary-dark" aria-hidden />
                  <p className="text-sm font-semibold leading-6 text-slate-800">{challenge.result}</p>
                </div>
                <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
                  <Link href={contactHref} className="inline-flex min-h-12 items-center justify-center rounded-lg bg-brand-gold px-5 py-3 text-sm font-bold text-slate-950 hover:bg-brand-gold-light">{c.recommendationCta}<ArrowRight className="ml-2 h-4 w-4" aria-hidden /></Link>
                  <Link href={briefHref} className="inline-flex min-h-12 items-center justify-center rounded-lg border border-slate-300 bg-white px-5 py-3 text-sm font-bold text-slate-900 hover:border-primary">{c.briefCta}</Link>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="bg-white py-20">
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <div className="max-w-3xl"><h2 className="font-serif text-3xl font-bold text-slate-950 sm:text-4xl">{c.outcomesTitle}</h2><p className="mt-4 leading-7 text-slate-700">{c.outcomesLead}</p></div>
            <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-4">
              {c.outcomes.map(([title, body]) => <article key={title} className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm"><h3 className="font-serif text-lg font-bold text-slate-950">{title}</h3><p className="mt-2 text-sm leading-6 text-slate-600">{body}</p></article>)}
            </div>
          </div>
        </section>

        <section className="bg-slate-950 py-20 text-white">
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <h2 className="service-dark-heading font-serif text-3xl font-bold sm:text-4xl">{c.journeyTitle}</h2><p className="mt-4 max-w-3xl leading-7 text-slate-300">{c.journeyLead}</p>
            <ol className="mt-9 grid gap-3 md:grid-cols-3 lg:grid-cols-6">{c.journey.map((step, index) => <li key={step} className="rounded-xl border border-white/15 bg-white/[.06] p-4"><span className="text-xs font-bold text-cyan-300">{String(index + 1).padStart(2, '0')}</span><p className="mt-2 text-sm font-semibold leading-5">{step}</p></li>)}</ol>
          </div>
        </section>

        <section className="bg-white py-20">
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8"><h2 className="font-serif text-3xl font-bold text-slate-950">{c.modelTitle}</h2><ol className="mt-9 grid gap-5 md:grid-cols-2 lg:grid-cols-4">{c.model.map(([title, body], index) => <li key={title} className="rounded-xl border border-slate-200 bg-slate-50 p-5"><span className="text-xs font-bold text-primary-dark">{String(index + 1).padStart(2, '0')}</span><h3 className="mt-2 font-serif text-lg font-bold text-slate-950">{title}</h3><p className="mt-3 text-sm leading-6 text-slate-600">{body}</p></li>)}</ol></div>
        </section>

        <section className="border-y border-slate-200 bg-slate-50 py-20">
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8"><h2 className="font-serif text-3xl font-bold text-slate-950">{c.measuresTitle}</h2><p className="mt-4 max-w-3xl leading-7 text-slate-700">{c.measuresLead}</p><div className="mt-9 grid gap-4 md:grid-cols-2 lg:grid-cols-4">{c.measures.map(([title, body]) => <article key={title} className="rounded-xl border border-slate-200 bg-white p-5"><h3 className="font-bold text-slate-950">{title}</h3><p className="mt-2 text-sm leading-6 text-slate-600">{body}</p></article>)}</div></div>
        </section>

        <section className="bg-white py-20">
          <div className="mx-auto grid max-w-6xl gap-10 px-4 sm:px-6 lg:grid-cols-2 lg:px-8">
            <div><h2 className="font-serif text-3xl font-bold text-slate-950">{c.considerationsTitle}</h2><div className="mt-7 space-y-3">{c.considerations.map(([title, body]) => <details key={title} className="rounded-xl border border-slate-200 p-4"><summary className="cursor-pointer font-bold text-slate-950">{title}</summary><p className="mt-2 text-sm leading-6 text-slate-600">{body}</p></details>)}</div></div>
            <div><h2 className="font-serif text-3xl font-bold text-slate-950">{c.faqTitle}</h2><div className="mt-7 divide-y divide-slate-200 border-y border-slate-200">{c.faqs.map(([question, answer]) => <details key={question} className="py-4"><summary className="cursor-pointer font-semibold text-slate-950">{question}</summary><p className="mt-3 text-sm leading-6 text-slate-700">{answer}</p></details>)}</div></div>
          </div>
        </section>

        <section className="bg-white pb-20">
          <aside className="mx-auto max-w-6xl rounded-2xl bg-slate-950 px-7 py-12 text-white sm:px-10 lg:px-12"><h2 className="service-dark-heading font-serif text-3xl font-bold">{c.finalTitle}</h2><p className="mt-4 max-w-3xl text-slate-300">{c.finalBody}</p><Link href={contactHref} className="mt-7 inline-flex min-h-12 items-center rounded-lg bg-brand-gold px-6 py-3 font-bold text-slate-950 hover:bg-brand-gold-light">{c.finalCta}<ArrowRight className="ml-2 h-4 w-4" aria-hidden /></Link><p className="mt-3 text-xs text-slate-400">{c.finalNote}</p></aside>
        </section>

        <section className="bg-white py-5">
          <div className="mx-auto flex max-w-6xl flex-col gap-5 px-4 sm:px-6 lg:flex-row lg:items-center lg:justify-between lg:px-8"><h2 className="font-serif text-2xl font-bold text-slate-950">{c.relatedTitle}</h2><div className="flex flex-col gap-3 sm:flex-row"><Link href="/services/technology-advisory" className="inline-flex min-h-11 items-center font-bold text-primary-dark hover:underline">{c.techLink}<ArrowRight className="ml-2 h-4 w-4" aria-hidden /></Link><Link href="/ai-employee" className="inline-flex min-h-11 items-center font-bold text-primary-dark hover:underline">{c.aiLink}<ArrowRight className="ml-2 h-4 w-4" aria-hidden /></Link></div></div>
        </section>
      </main>
    </div>
  )
}

