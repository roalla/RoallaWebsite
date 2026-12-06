import { classifyGuideQuestion, guideRoutes, type GuideLanguage, type GuideRoute } from './ask-roalla'
import type { AppHref } from '@/i18n/navigation'

type Localized = readonly [en: string, fr: string]
type Source = {
  href: AppHref
  title: Localized
  answer: Localized
  route?: GuideRoute
  matches: RegExp
}

// Curated summaries of the linked public pages. Model-assisted matching may select
// a source ID, but the visitor always receives this reviewed copy and its fixed link.
export const guideSources = {
  existingPhones: {
    href: '/services/unified-communications-contact-centres-ai-employees',
    title: ['Communications and contact centres', 'Communications et centres de contact'],
    answer: [
      'Start with a review of your existing phone system, call flows, integrations and contract. A phased plan can protect critical numbers and workflows while priority teams move first. Compatibility depends on your setup, so bring your provider and what you want to keep to the review.',
      'Commencez par examiner votre téléphonie, vos parcours d’appels, vos intégrations et votre contrat. Une migration graduelle peut protéger les numéros et les flux critiques. La compatibilité dépend de votre configuration. Indiquez votre fournisseur et ce que vous souhaitez conserver.',
    ],
    route: 'calls',
    matches: /\b(?:existing|current|keep|already|compatib\w*|actuel\w*|conserv\w*|garder|deja)\b.{0,65}\b(?:phone|telephon\w*|pbx|teams|voip|carrier)\b|\b(?:phone system|telephonie|pbx|voip)\b.{0,55}\b(?:already|existing|current|keep|actuel\w*|conserv\w*|garder)\b/,
  },
  compensation: {
    href: '/partners/compensation',
    title: ['How ROALLA is compensated', 'Comment ROALLA est rémunérée'],
    answer: [
      'ROALLA may receive referral fees or commissions when you buy an eligible solution through ROALLA. We disclose material commercial relationships that affect a recommendation before you commit. Advisory or implementation work may be billed separately under a written proposal.',
      'ROALLA peut recevoir des frais de recommandation ou des commissions si vous achetez une solution admissible par son entremise. Les relations commerciales importantes qui influent sur une recommandation sont divulguées avant votre engagement. Le conseil ou la mise en œuvre peut être facturé séparément selon une proposition écrite.',
    ],
    matches: /\b(?:commissions?|compensat\w*|remuner\w*|referral fees?|get paid|makes? money|pay you|frais de recommandation|conflit d.interets?)\b/,
  },
  evaluation: {
    href: '/partners/evaluation-standard',
    title: ['How ROALLA evaluates solutions', 'Comment ROALLA évalue les solutions'],
    answer: [
      'ROALLA evaluates options against your requirements, including security, integration, migration, support, total cost and exit considerations. Start with your criteria before comparing platforms.',
      'ROALLA évalue les options selon vos exigences, notamment la sécurité, l’intégration, la migration, le soutien, le coût total et les options de sortie. Définissez vos critères avant de comparer les plateformes.',
    ],
    route: 'advisory',
    matches: /\b(?:vendor.neutral|independen\w*|non.exclusiv\w*|evaluation standard|(?:choose|evaluate|compare) (?:a |your )?(?:vendors?|suppliers?|providers?)|evalu\w* (?:les |un )?fournisseur\w*)\b/,
  },
  boundaries: {
    href: '/ai-employee',
    title: ['AI Employee and human handoffs', 'Employé IA et relais humain'],
    answer: [
      'An AI Employee can answer approved questions, collect details and hand a case to a person. Define what it can do, what must be escalated and what context the team should receive before choosing a platform.',
      'Un employé IA peut répondre aux questions approuvées, recueillir des renseignements et transférer un dossier à une personne. Définissez les actions permises, les cas à transférer et le contexte à fournir avant de choisir une plateforme.',
    ],
    route: 'ai',
    matches: /\b(?:escalat\w*|human handoff|human approval|what can (?:it|an ai)|relais humain|approbation humaine|limites de l.ia)\b/,
  },
  integrations: {
    href: '/services/automation',
    title: ['Automation and system integration', 'Automatisation et intégration de systèmes'],
    answer: [
      'Start by mapping the tools that handle the request today, what needs to pass between them and who owns the exceptions. ROALLA can review what can be connected using available integrations or APIs. The fit depends on the products, permissions and data involved.',
      'Identifiez les outils qui traitent la demande, les données qui doivent circuler entre eux et les responsables des exceptions. ROALLA peut examiner les intégrations et les API disponibles. La faisabilité dépend des outils, des autorisations et des données.',
    ],
    route: 'automation',
    matches: /\b(?:integrat\w*|connect\w*|work with|keep|compatib\w*|conserver|reli\w*)\b.{0,65}\b(?:existing systems?|current tools?|systems? we already use|crm|erp|logiciels? actuels?|systemes? existants?|outils? actuels?)\b/,
  },
  agentic: {
    href: '/services/ai-agents',
    title: ['AI agents and approved actions', 'Agents IA et actions approuvées'],
    answer: [
      'ROALLA designs agents for defined workflows across approved tools and data. Start with one measurable workflow and decide which actions need human approval. If the main job is answering and routing frontline requests, also review AI Employee fit.',
      'ROALLA conçoit des agents pour des processus définis dans des outils et données approuvés. Commencez par un processus mesurable et déterminez les actions nécessitant une approbation humaine. Pour l’accueil et le routage, examinez aussi la pertinence d’un employé IA.',
    ],
    route: 'ai',
    matches: /\b(?:ai agents?|agents? ia|agentic|agentique|multi.step|across systems|plusieurs systemes)\b/,
  },
  build: {
    href: '/services/digital',
    title: ['Digital Enablement', 'Accompagnement numérique'],
    answer: [
      'ROALLA helps build websites, apps and portals and connect the systems behind them. Start with the people who need to use it, the task they need to complete and the work your team wants to avoid repeating.',
      'ROALLA aide à créer des sites, des applications et des portails et à relier les systèmes sous-jacents. Partez des utilisateurs, de la tâche à accomplir et du travail répétitif à réduire.',
    ],
    matches: /\b(?:customer portal|client portal|custom app|digital product|build a website|new website|website redesign|portail client|application sur mesure|nouveau site|refonte)\b/,
  },
  manufacturing: {
    href: { pathname: '/industries/[slug]', params: { slug: 'manufacturing' } },
    title: ['Manufacturing technology', 'Technologie manufacturière'],
    answer: [
      'For manufacturers, ROALLA starts with production continuity, shift handoffs and modernization around the production calendar. Tell us where work stalls today, such as maintenance requests, quality exceptions or order updates.',
      'En fabrication, ROALLA commence par la continuité, les transferts entre quarts et la modernisation selon le calendrier de production. Indiquez où le travail bloque, par exemple en maintenance, en qualité ou dans le suivi des commandes.',
    ],
    route: 'advisory',
    matches: /\b(?:manufactur\w*|plant floor|shop floor|fabrication|usine)\b/,
  },
  trades: {
    href: { pathname: '/industries/[slug]', params: { slug: 'trades-field' } },
    title: ['Trades and field service', 'Métiers et services sur le terrain'],
    answer: [
      'For field teams, start with how a call becomes a quote or job. ROALLA helps route urgent and routine requests, carry job details into dispatch and make service areas easier for customers to find.',
      'Pour les équipes terrain, examinez comment un appel devient une soumission ou un chantier. ROALLA aide à acheminer les demandes urgentes et courantes, à transférer les détails à la répartition et à rendre les zones desservies faciles à trouver.',
    ],
    route: 'calls',
    matches: /\b(?:trades|field service|contractor|plumb\w*|hvac|electrician|plomb\w*|chauffage|electricien\w*|services? sur le terrain)\b/,
  },
  care: {
    href: { pathname: '/industries/[slug]', params: { slug: 'care-practices' } },
    title: ['Health and wellness practices', 'Cliniques et pratiques de bien-être'],
    answer: [
      'Start with how people reach the front desk, book and receive follow-up. ROALLA also reviews what information is needed at intake and how staff retain responsibility for clinical decisions.',
      'Examinez l’accès à la réception, la prise de rendez-vous et les suivis. ROALLA examine aussi les renseignements nécessaires à l’accueil et la façon dont les décisions cliniques restent entre les mains du personnel.',
    ],
    route: 'calls',
    matches: /\b(?:clinic\w*|medical practice|wellness practice|cabinet medical|clinique\w*)\b/,
  },
  privacy: {
    href: '/privacy',
    title: ['Privacy policy', 'Politique de confidentialité'],
    answer: [
      'Avoid sharing confidential or identifying details with the guide. Voice recognition may use your browser’s speech service. ROALLA receives an inquiry only when you submit the contact form.',
      'Évitez de transmettre des renseignements confidentiels ou permettant de vous identifier. La reconnaissance vocale peut utiliser le service vocal de votre navigateur. ROALLA reçoit une demande lorsque vous soumettez le formulaire.',
    ],
    matches: /\b(?:privacy|record (?:my |this )?(?:voice|chat)|store (?:my |this )?(?:conversation|chat)|confidentialite|enregistr\w* (?:ma |la )?(?:voix|conversation))\b/,
  },
} satisfies Record<string, Source>

export type GuideSourceId = keyof typeof guideSources
const sourceIds = Object.keys(guideSources) as GuideSourceId[]
const industryIds = ['trades', 'manufacturing', 'care'] as const
type GuideIndustry = (typeof industryIds)[number]
const isGuideIndustry = (id: GuideSourceId): id is GuideIndustry =>
  industryIds.some((industry) => industry === id)
export const isGuideSource = (value: unknown): value is GuideSourceId =>
  typeof value === 'string' && Object.prototype.hasOwnProperty.call(guideSources, value)

export const knowledgeForGateway = sourceIds.map((id) => ({
  id, content: guideSources[id].answer[0],
}))

export type GuideContext = {
  route: GuideRoute | null
  source: GuideSourceId | null
  industry: GuideIndustry | null
  goal: string
  constraint: string
}
export const emptyGuideContext: GuideContext = { route: null, source: null, industry: null, goal: '', constraint: '' }

const normalized = (text: string) =>
  text.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/[’‘]/g, "'")

export function matchGuideTurn(question: string, previous: GuideContext) {
  const text = normalized(question)
  const industry = industryIds.find((id) => guideSources[id].matches.test(text))
  const fact = sourceIds.find((id) => !isGuideIndustry(id) && guideSources[id].matches.test(text))
  const classified = classifyGuideQuestion(question)
  const followUp = /^(?:why|why that|why this|why do you recommend (?:it|that)|what(?:'s)? next|how does that work|more details|pourquoi|et ensuite|plus de details)[\s?!.,]*$/.test(text.trim())
  const source = fact ?? (followUp ? previous.source : null) ?? (!classified ? industry : null) ?? null
  const route: GuideRoute | 'clarify-calls' | null = classified === 'clarify-calls' && !fact ? 'clarify-calls'
    : source ? (guideSources[source] as Source).route ?? null
    : classified === 'clarify-calls' ? null : classified ?? (followUp ? previous.route : null)
  const constraint = /\b(?:need to keep|want to keep|must keep|budget|deadline|within \d|before \w+|garder|conserver|echeance|delai)\b/.test(text)
    ? question.slice(0, 110) : previous.constraint

  return {
    source, route, followUp,
    context: { ...previous, industry: industry ?? previous.industry, constraint,
      goal: previous.goal || (!followUp && route && route !== 'overview' ? question.slice(0, 115) : '') } satisfies GuideContext,
  }
}

export function guideResponse(sourceId: GuideSourceId | null, route: GuideRoute | null, language: GuideLanguage) {
  const idx = language === 'fr' ? 1 : 0
  if (sourceId) {
    const source: Source = guideSources[sourceId]
    return { text: source.answer[idx], sourceLabel: source.title[idx], href: source.href }
  }
  return route ? { text: guideRoutes[route][language][1], sourceLabel: guideRoutes[route][language][0], href: guideRoutes[route].href } : null
}

export function demoPriority(answer: string): 'urgent' | 'routine' | 'review' {
  const text = normalized(answer)
  if (/\b(?:still (?:flowing|running|leaking)|won't stop|cannot shut|can't shut|(?:isn't|not) shut off|flood\w*|coule (?:encore|toujours)|inond\w*|impossible de fermer|pas ferme)\b/.test(text)) return 'urgent'
  if (/\b(?:shut off|turned off|stopped|no longer (?:flowing|leaking)|ferme\w*|ne coule plus|arrete\w*)\b/.test(text)) return 'routine'
  return 'review'
}
