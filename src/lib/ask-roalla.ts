import { textMatchesPhrases } from './ask-roalla-phrases'
import { seedAskRoallaRoutePhrases } from './ask-roalla-seed'
import type { AskRoallaRoutePhraseRecord } from './ask-roalla-types'

export const guideRoutes = {
  overview: {
    href: '/assessment',
    en: ['Find your starting point', 'ROALLA helps businesses evaluate technology, bring solutions to market, and build or connect digital systems. What would you most like to improve?'],
    fr: ['Trouver votre point de départ', 'ROALLA aide les entreprises à évaluer des technologies, à commercialiser des solutions et à créer ou relier des systèmes numériques. Que souhaitez-vous améliorer en priorité?'],
  },
  calls: {
    href: '/tools/communications-value-brief',
    en: ['Review your communications', 'Start by mapping where calls go unanswered, who handles overflow, and how customers get a callback. The Communications Value Brief helps you document that starting point.'],
    fr: ['Examiner vos communications', 'Repérez les appels sans réponse, les responsables du débordement et le processus de rappel. La fiche de valeur des communications aide à documenter ce point de départ.'],
  },
  automation: {
    href: '/automation-opportunity-review',
    en: ['Review one workflow', 'Pick one recurring handoff and trace what happens from request to completion. The Automation Opportunity Review helps you identify the work, exceptions, and systems to connect.'],
    fr: ['Examiner un processus', 'Choisissez un transfert récurrent et suivez-le de la demande à la fin. La revue des occasions d’automatisation aide à cerner le travail, les exceptions et les systèmes à relier.'],
  },
  ai: {
    href: '/ai-employee-fit-review',
    en: ['Check AI Employee fit', 'Start with one repeatable task, approved information, and a clear handoff to a person. The AI Employee Fit Review helps you decide what the agent should handle.'],
    fr: ['Vérifier la pertinence d’un employé IA', 'Partez d’une tâche répétitive, de renseignements approuvés et d’un transfert clair vers une personne. La revue de pertinence aide à définir le rôle de l’agent.'],
  },
  visibility: {
    href: '/website-ai-visibility-review',
    en: ['Review website and AI visibility', 'Start by checking whether the right customers can find, understand, and act on your offer. The free website and AI review gives you a starting point.'],
    fr: ['Examiner la visibilité Web et IA', 'Vérifiez si les bons clients peuvent trouver, comprendre et utiliser votre offre. L’évaluation Web et IA gratuite vous donne un point de départ.'],
  },
  advisory: {
    href: '/tools/technology-decision-brief',
    en: ['Build a technology decision brief', 'Define the result, constraints, and evaluation criteria before comparing platforms or providers. The Technology Decision Brief helps structure that decision.'],
    fr: ['Préparer une fiche de décision technologique', 'Définissez les résultats, les contraintes et les critères avant de comparer des plateformes ou des fournisseurs. La fiche de décision aide à structurer cette démarche.'],
  },
  partners: {
    href: '/partners/commercialization',
    en: ['Bring your technology to market', 'If you supply technology or want to work with ROALLA on delivery, start here to see how we validate, partner and launch with technology companies.'],
    fr: ['Commercialiser votre technologie', 'Si vous fournissez des technologies ou souhaitez collaborer à la réalisation de projets, commencez ici pour voir comment nous validons, établissons des partenariats et lançons des solutions avec les entreprises technologiques.'],
  },
  security: {
    href: '/services/security-risk-compliance',
    en: ['Explore security and compliance', 'Start by identifying what needs protection, who owns each control, and what evidence is missing. The security and compliance page describes ways to review those gaps.'],
    fr: ['Explorer la sécurité et la conformité', 'Déterminez ce qui doit être protégé, le responsable de chaque contrôle et les preuves manquantes. La page de sécurité et de conformité présente les façons d’examiner ces écarts.'],
  },
  'bill-c8': {
    href: '/tools/bill-c8-relevance',
    en: [
      'Check Bill C-8 relevance',
      'Canada’s Bill C-8 (CCSPA) may reach you through designation, customer flow-down, or board pressure. Start with the free relevance check, then a ROALLA readiness review for ownership, evidence, and a 90-day plan. This is not legal advice.',
    ],
    fr: [
      'Vérifier la pertinence de C-8',
      'Le projet de loi C-8 (LSTPCCI) peut vous concerner par désignation, cascade client ou pression du conseil. Commencez par la vérification de pertinence gratuite, puis une revue de préparation ROALLA pour responsabilités, preuves et plan de 90 jours. Ceci n’est pas un avis juridique.',
    ],
  },
  events: {
    href: '/services/digital-events',
    en: ['Explore event technology', 'Start with what you want the event to generate. ROALLA can help connect displays and QR journeys to inquiries, orders, and follow-up.'],
    fr: ['Explorer la technologie événementielle', 'Définissez ce que votre événement doit générer. ROALLA peut relier l’affichage et les parcours QR aux demandes, aux commandes et au suivi.'],
  },
} as const

export type GuideRoute = keyof typeof guideRoutes
export type GuideLanguage = 'en' | 'fr'
export const guideRoutesList = Object.keys(guideRoutes) as GuideRoute[]
export const guideInputLimit = 350

export function isGuideRoute(value: unknown): value is GuideRoute {
  return typeof value === 'string' && Object.prototype.hasOwnProperty.call(guideRoutes, value)
}

const clarifyCallsPhrases = [
  'missed calls', 'missing calls', 'miss calls', 'appels manques', 'appels manqués',
  'appel manque', 'appel manqué', 'rater des appels',
]

export function classifyGuideQuestion(
  question: string,
  routePhrases: AskRoallaRoutePhraseRecord[] = seedAskRoallaRoutePhrases,
): GuideRoute | 'clarify-calls' | null {
  if (textMatchesPhrases(question, clarifyCallsPhrases)) return 'clarify-calls'

  const ordered = [...routePhrases].sort((a, b) => a.sortOrder - b.sortOrder || a.routeId.localeCompare(b.routeId))
  for (const entry of ordered) {
    if (!isGuideRoute(entry.routeId)) continue
    if (textMatchesPhrases(question, entry.phrases)) return entry.routeId
  }
  return null
}

export const demoSteps = {
  en: [
    { question: 'Thanks for calling the demo service desk. What would you like the crew to look at?', field: 'Service request', sample: 'The kitchen faucet at the sample property is leaking.' },
    { question: 'Which sample service area is the property in?', field: 'Service area', sample: 'Burlington, demo property.' },
    { question: 'Is the fixture shut off, or is water still flowing?', field: 'Current situation', sample: 'The fixture is shut off. A routine visit is fine.' },
  ],
  fr: [
    { question: 'Bienvenue au comptoir de démonstration. Que doit examiner l’équipe?', field: 'Demande de service', sample: 'Le robinet de cuisine de la propriété fictive fuit.' },
    { question: 'Dans quelle zone de service fictive se trouve la propriété?', field: 'Zone de service', sample: 'Burlington, propriété fictive.' },
    { question: 'Le robinet est-il fermé ou l’eau coule-t-elle toujours?', field: 'Situation actuelle', sample: 'Le robinet est fermé. Une visite standard convient.' },
  ],
} as const
