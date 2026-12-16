type Localized = readonly [english: string, french: string]

type StartingPoint = {
  name: Localized
  situation: Localized
  reason: Localized
  href:
    | `/services/${string}`
    | `/tools/${string}`
    | '/automation-opportunity-review'
    | '/ai-agent-readiness-review'
    | '/bill-c8-readiness-review'
  intent: 'security' | 'automation' | 'platform' | 'ai-support' | 'consulting'
}

export const assessmentStartingPoints = {
  'small-business-security-privacy-checkup': {
    name: ['Small Business Security & Privacy Checkup', 'Bilan de sécurité et de confidentialité pour petites entreprises'],
    situation: ['We’re a small team and need to check our accounts, backups, or client information.', 'Nous sommes une petite équipe et voulons vérifier nos comptes, nos sauvegardes ou le traitement des renseignements clients.'],
    reason: ['Start with your core tools and get a one-page plan with three priorities.', 'Passez en revue vos outils essentiels et obtenez un plan d’une page avec trois priorités.'],
    href: '/services/small-business-security-privacy-checkup',
    intent: 'security',
  },
  'technology-decision-brief': {
    name: ['Technology Decision Brief', 'Fiche de décision technologique'],
    situation: ['We’re comparing technology options and need criteria for choosing a supplier.', 'Nous comparons des solutions technologiques et voulons des critères pour choisir un fournisseur.'],
    reason: ['Build a brief with your requirements, constraints, and questions for suppliers before you compare proposals.', 'Préparez une fiche avec vos besoins, vos contraintes et vos questions aux fournisseurs avant de comparer les propositions.'],
    href: '/tools/technology-decision-brief',
    intent: 'consulting',
  },
  'critical-technology-supplier-review': {
    name: ['Critical Technology Supplier Review', 'Revue des fournisseurs technologiques critiques'],
    situation: ['We’re choosing or renewing a critical supplier and need to verify its commitments.', 'Nous choisissons un fournisseur essentiel ou renouvelons son contrat et voulons vérifier ses engagements.'],
    reason: ['Review one provider’s commitments on data access, recovery, and exit before you sign.', 'Vérifiez les engagements d’un fournisseur sur l’accès aux données, la reprise et les conditions de sortie avant de signer.'],
    href: '/services/critical-technology-supplier-review',
    intent: 'security',
  },
  'canadian-digital-sovereignty': {
    name: ['Canadian Digital Sovereignty Review', 'Revue de souveraineté numérique canadienne'],
    situation: ['We need to know where our data goes, who can access it, and how we could move it.', 'Nous voulons savoir où vont nos données, qui peut y accéder et comment les transférer.'],
    reason: ['Map where critical data is handled, who controls it, and how you could recover or move it.', 'Repérez où sont traitées vos données essentielles, qui les contrôle et comment les récupérer ou les transférer.'],
    href: '/services/canadian-digital-sovereignty',
    intent: 'security',
  },
  'post-quantum-readiness': {
    name: ['Post-Quantum Readiness Review', 'Revue de préparation postquantique'],
    situation: ['Our sensitive records must stay confidential for years, or our critical systems take years to upgrade.', 'Nos dossiers sensibles doivent rester confidentiels pendant des années, ou la mise à niveau de nos systèmes essentiels prend des années.'],
    reason: ['Identify where encryption depends on systems or suppliers that need a planned transition.', 'Repérez les systèmes et fournisseurs dont dépend le chiffrement et qui nécessitent une transition planifiée.'],
    href: '/services/post-quantum-readiness',
    intent: 'security',
  },
  'security-compliance-readiness': {
    name: ['Security and Compliance Readiness Review', 'Revue de préparation en sécurité et conformité'],
    situation: ['A customer wants evidence, or we need to understand which obligations and security gaps to address first.', 'Un client demande des preuves, ou nous voulons savoir quelles obligations et lacunes de sécurité traiter en priorité.'],
    reason: ['Identify what you can demonstrate today, what evidence is missing, and which gap to address first.', 'Déterminez les preuves dont vous disposez, celles qui manquent et la lacune à traiter en priorité.'],
    href: '/services/security-risk-compliance',
    intent: 'security',
  },
  'bill-c8-readiness': {
    name: ['Bill C-8 / CCSPA Readiness Review', 'Revue de préparation Bill C-8 / LSTPCCI'],
    situation: [
      'Customers or boards are asking about Bill C-8, or we sell into federally regulated vital sectors.',
      'Des clients ou des conseils posent des questions sur le projet de loi C-8, ou nous vendons aux secteurs vitaux réglementés fédéralement.',
    ],
    reason: [
      'Map likely exposure, owners, evidence gaps, and a 90-day readiness plan—business and technology analysis, not legal advice.',
      'Cartographiez l’exposition probable, les responsables, les écarts de preuves et un plan de 90 jours—analyse d’affaires et technologique, pas un avis juridique.',
    ],
    href: '/bill-c8-readiness-review',
    intent: 'security',
  },
  'automation-opportunity-review': {
    name: ['Automation Opportunity Review', 'Revue des possibilités d’automatisation'],
    situation: ['Requests or follow-ups get missed, or we enter the same information twice.', 'Des demandes ou des suivis se perdent, ou nous saisissons deux fois les mêmes renseignements.'],
    reason: ['Map one recurring workflow and find the first handoff or task worth improving.', 'Cartographiez un flux récurrent et repérez le premier transfert ou la première tâche à améliorer.'],
    href: '/automation-opportunity-review',
    intent: 'automation',
  },
  'digital-product-discovery': {
    name: ['Digital Product Discovery', 'Cadrage d’un produit numérique'],
    situation: ['We need a portal or internal tool that connects with the systems we already use.', 'Nous avons besoin d’un portail ou d’un outil interne qui s’intègre à nos systèmes actuels.'],
    reason: ['Define who will use the tool, what it must connect to, and the smallest useful version.', 'Définissez les utilisateurs, les intégrations nécessaires et la version minimale qui leur serait utile.'],
    href: '/services/digital-products',
    intent: 'platform',
  },
  'ai-agent-readiness-review': {
    name: ['AI Agent Readiness Review', 'Revue de préparation aux agents IA'],
    situation: ['We have a specific task we want to test with AI and a person who can review the results.', 'Nous voulons tester l’IA sur une tâche précise et une personne peut vérifier les résultats.'],
    reason: ['Define the task, the human approval points, and what would make a small pilot worthwhile.', 'Définissez la tâche, les points de validation humaine et les conditions de réussite d’un petit projet pilote.'],
    href: '/ai-agent-readiness-review',
    intent: 'ai-support',
  },
} as const satisfies Record<string, StartingPoint>

export function assessmentFollowUp(lane?: string) {
  if (lane === 'technology') return ['technology-decision-brief', 'critical-technology-supplier-review'] as const
  if (lane === 'security') {
    return [
      'small-business-security-privacy-checkup',
      'critical-technology-supplier-review',
      'canadian-digital-sovereignty',
      'post-quantum-readiness',
      'security-compliance-readiness',
      'bill-c8-readiness',
    ] as const
  }
  if (lane === 'agentic' || lane === 'automation' || lane === 'ai') {
    return ['automation-opportunity-review', 'digital-product-discovery', 'ai-agent-readiness-review'] as const
  }
  return []
}

export function assessmentStartingPoint(lane?: string, answer?: string) {
  const key = assessmentFollowUp(lane).find((option) => option === answer)
  return key ? { key, ...assessmentStartingPoints[key] } : null
}
