import type { GuideRoute } from './ask-roalla'
import type {
  AskRoallaPublishedKnowledge,
  AskRoallaRoutePhraseRecord,
  AskRoallaSourceRecord,
} from './ask-roalla-types'

/** Built-in reviewed catalog used when the database is empty or unavailable. */
export const seedAskRoallaSources: AskRoallaSourceRecord[] = [
  {
    id: 'voiceUcaas',
    title: ['Voice services and UCaaS', 'Services vocaux et UCaaS'],
    answer: [
      'Voice services—business calling, numbers, PBX, SIP trunks and call routing—are one capability inside unified communications as a service (UCaaS). UCaaS also covers messaging, meetings and presence in one system. ROALLA reviews voice as part of that communications stack, not as a separate product silo.',
      'Les services vocaux—appels d’affaires, numéros, PBX, circuits SIP et acheminement—font partie des communications unifiées en service (UCaaS). L’UCaaS couvre aussi la messagerie, les réunions et la présence dans un même système. ROALLA examine la voix dans cet ensemble de communications, et non comme un silo distinct.',
    ],
    href: '/services/unified-communications-contact-centres-ai-employees',
    route: 'calls',
    phrases: [
      'voice services', 'voice service', 'ucaas', 'uCaaS', 'unified communications',
      'unified communication', 'sip trunk', 'sip trunks', 'business calling',
      'services vocaux', 'service vocal', 'communications unifiees', 'communications unifiées',
      'circuit sip', 'circuits sip',
    ],
    isIndustry: false,
    status: 'published',
    sortOrder: 5,
  },
  {
    id: 'existingPhones',
    title: ['Communications and contact centres', 'Communications et centres de contact'],
    answer: [
      'Start with a review of your existing phone system, call flows, integrations and contract. A phased plan can protect critical numbers and workflows while priority teams move first. Compatibility depends on your setup, so bring your provider and what you want to keep to the review.',
      'Commencez par examiner votre téléphonie, vos parcours d’appels, vos intégrations et votre contrat. Une migration graduelle peut protéger les numéros et les flux critiques. La compatibilité dépend de votre configuration. Indiquez votre fournisseur et ce que vous souhaitez conserver.',
    ],
    href: '/services/unified-communications-contact-centres-ai-employees',
    route: 'calls',
    phrases: [
      'existing phone', 'current phone', 'keep our current phone', 'keep our phone',
      'phone system', 'current phone system', 'existing phone system',
      'pbx', 'voip', 'telephonie', 'téléphonie', 'garder notre telephonie', 'garder notre téléphonie',
      'systeme telephonique', 'système téléphonique',
    ],
    isIndustry: false,
    status: 'published',
    sortOrder: 10,
  },
  {
    id: 'compensation',
    title: ['How ROALLA is compensated', 'Comment ROALLA est rémunérée'],
    answer: [
      'ROALLA may receive referral fees or commissions when you buy an eligible solution through ROALLA. We disclose material commercial relationships that affect a recommendation before you commit. Advisory or implementation work may be billed separately under a written proposal.',
      'ROALLA peut recevoir des frais de recommandation ou des commissions si vous achetez une solution admissible par son entremise. Les relations commerciales importantes qui influent sur une recommandation sont divulguées avant votre engagement. Le conseil ou la mise en œuvre peut être facturé séparément selon une proposition écrite.',
    ],
    href: '/partners/evaluation-standard',
    route: null,
    phrases: [
      'commission', 'commissions', 'compensation', 'compensated', 'remuneration', 'rémunérée', 'remuneree',
      'referral fee', 'referral fees', 'get paid', 'makes money', 'frais de recommandation',
      'conflit d interets', "conflit d'intérêts",
    ],
    isIndustry: false,
    status: 'published',
    sortOrder: 20,
  },
  {
    id: 'evaluation',
    title: ['How ROALLA evaluates solutions', 'Comment ROALLA évalue les solutions'],
    answer: [
      'ROALLA evaluates options against your requirements, including security, integration, migration, support, total cost and exit considerations. Start with your criteria before comparing platforms.',
      'ROALLA évalue les options selon vos exigences, notamment la sécurité, l’intégration, la migration, le soutien, le coût total et les options de sortie. Définissez vos critères avant de comparer les plateformes.',
    ],
    href: '/partners/evaluation-standard',
    route: 'advisory',
    phrases: [
      'vendor-neutral', 'vendor neutral', 'independent', 'non-exclusive', 'evaluation standard',
      'compare vendors', 'evaluate vendors', 'choose a vendor', 'evaluate providers',
      'evaluer les fournisseurs', 'évaluer les fournisseurs', 'fournisseur',
    ],
    isIndustry: false,
    status: 'published',
    sortOrder: 30,
  },
  {
    id: 'boundaries',
    title: ['AI Employee and human handoffs', 'Employé IA et relais humain'],
    answer: [
      'An AI Employee can answer approved questions, collect details and hand a case to a person. Define what it can do, what must be escalated and what context the team should receive before choosing a platform.',
      'Un employé IA peut répondre aux questions approuvées, recueillir des renseignements et transférer un dossier à une personne. Définissez les actions permises, les cas à transférer et le contexte à fournir avant de choisir une plateforme.',
    ],
    href: '/ai-employee',
    route: 'ai',
    phrases: [
      'escalate', 'escalation', 'human handoff', 'human approval', 'what can it', 'what can an ai',
      'relais humain', 'approbation humaine', "limites de l'ia", 'limites de lia',
    ],
    isIndustry: false,
    status: 'published',
    sortOrder: 40,
  },
  {
    id: 'integrations',
    title: ['Automation and system integration', 'Automatisation et intégration de systèmes'],
    answer: [
      'Start by mapping the tools that handle the request today, what needs to pass between them and who owns the exceptions. ROALLA can review what can be connected using available integrations or APIs. The fit depends on the products, permissions and data involved.',
      'Identifiez les outils qui traitent la demande, les données qui doivent circuler entre eux et les responsables des exceptions. ROALLA peut examiner les intégrations et les API disponibles. La faisabilité dépend des outils, des autorisations et des données.',
    ],
    href: '/services/automation',
    route: 'automation',
    phrases: [
      'integrate existing systems', 'connect existing systems', 'existing systems', 'current tools',
      'systems we already use', 'crm', 'erp', 'logiciels actuels', 'systemes existants',
      'systèmes existants', 'outils actuels',
    ],
    isIndustry: false,
    status: 'published',
    sortOrder: 50,
  },
  {
    id: 'agentic',
    title: ['AI agents and approved actions', 'Agents IA et actions approuvées'],
    answer: [
      'ROALLA designs agents for defined workflows across approved tools and data. Start with one measurable workflow and decide which actions need human approval. If the main job is answering and routing frontline requests, also review AI Employee fit.',
      'ROALLA conçoit des agents pour des processus définis dans des outils et données approuvés. Commencez par un processus mesurable et déterminez les actions nécessitant une approbation humaine. Pour l’accueil et le routage, examinez aussi la pertinence d’un employé IA.',
    ],
    href: '/services/ai-agents',
    route: 'ai',
    phrases: [
      'ai agent', 'ai agents', 'agents ia', 'agent ia', 'agentic', 'agentique',
      'multi-step', 'across systems', 'plusieurs systemes', 'plusieurs systèmes',
    ],
    isIndustry: false,
    status: 'published',
    sortOrder: 60,
  },
  {
    id: 'build',
    title: ['Digital Enablement', 'Accompagnement numérique'],
    answer: [
      'ROALLA helps build websites, apps and portals and connect the systems behind them. Start with the people who need to use it, the task they need to complete and the work your team wants to avoid repeating.',
      'ROALLA aide à créer des sites, des applications et des portails et à relier les systèmes sous-jacents. Partez des utilisateurs, de la tâche à accomplir et du travail répétitif à réduire.',
    ],
    href: '/services/digital',
    route: null,
    phrases: [
      'customer portal', 'client portal', 'custom app', 'digital product', 'build a website',
      'new website', 'website redesign', 'portail client', 'application sur mesure',
      'nouveau site', 'refonte',
    ],
    isIndustry: false,
    status: 'published',
    sortOrder: 70,
  },
  {
    id: 'manufacturing',
    title: ['Manufacturing technology', 'Technologie manufacturière'],
    answer: [
      'For manufacturers, ROALLA starts with production continuity, shift handoffs and modernization around the production calendar. Tell us where work stalls today, such as maintenance requests, quality exceptions or order updates.',
      'En fabrication, ROALLA commence par la continuité, les transferts entre quarts et la modernisation selon le calendrier de production. Indiquez où le travail bloque, par exemple en maintenance, en qualité ou dans le suivi des commandes.',
    ],
    href: { pathname: '/industries/[slug]', params: { slug: 'manufacturing' } },
    route: 'advisory',
    phrases: ['manufacturing', 'manufacturer', 'plant floor', 'shop floor', 'fabrication', 'usine'],
    isIndustry: true,
    status: 'published',
    sortOrder: 80,
  },
  {
    id: 'trades',
    title: ['Trades and field service', 'Métiers et services sur le terrain'],
    answer: [
      'For field teams, start with how a call becomes a quote or job. ROALLA helps route urgent and routine requests, carry job details into dispatch and make service areas easier for customers to find.',
      'Pour les équipes terrain, examinez comment un appel devient une soumission ou un chantier. ROALLA aide à acheminer les demandes urgentes et courantes, à transférer les détails à la répartition et à rendre les zones desservies faciles à trouver.',
    ],
    href: { pathname: '/industries/[slug]', params: { slug: 'trades-field' } },
    route: 'calls',
    phrases: [
      'trades', 'field service', 'contractor', 'plumbing', 'plumber', 'hvac', 'electrician',
      'plombier', 'plomberie', 'chauffage', 'electricien', 'électricien', 'services sur le terrain',
    ],
    isIndustry: true,
    status: 'published',
    sortOrder: 90,
  },
  {
    id: 'care',
    title: ['Health and wellness practices', 'Cliniques et pratiques de bien-être'],
    answer: [
      'Start with how people reach the front desk, book and receive follow-up. ROALLA also reviews what information is needed at intake and how staff retain responsibility for clinical decisions.',
      'Examinez l’accès à la réception, la prise de rendez-vous et les suivis. ROALLA examine aussi les renseignements nécessaires à l’accueil et la façon dont les décisions cliniques restent entre les mains du personnel.',
    ],
    href: { pathname: '/industries/[slug]', params: { slug: 'care-practices' } },
    route: 'calls',
    phrases: [
      'clinic', 'clinics', 'medical practice', 'wellness practice', 'cabinet medical',
      'cabinet médical', 'clinique', 'cliniques',
    ],
    isIndustry: true,
    status: 'published',
    sortOrder: 100,
  },
  {
    id: 'privacy',
    title: ['Privacy policy', 'Politique de confidentialité'],
    answer: [
      'Avoid sharing confidential or identifying details with the guide. Voice recognition may use your browser’s speech service. Unmatched questions may be stored without your identity so ROALLA can improve reviewed answers. ROALLA receives an inquiry only when you submit the contact form.',
      'Évitez de transmettre des renseignements confidentiels ou permettant de vous identifier. La reconnaissance vocale peut utiliser le service vocal de votre navigateur. Les questions sans correspondance peuvent être conservées sans votre identité pour améliorer les réponses révisées. ROALLA reçoit une demande lorsque vous soumettez le formulaire.',
    ],
    href: '/privacy',
    route: null,
    phrases: [
      'privacy', 'record my voice', 'record this chat', 'store my conversation', 'store this chat',
      'confidentialite', 'confidentialité', 'enregistrer ma voix', 'enregistrer la conversation',
    ],
    isIndustry: false,
    status: 'published',
    sortOrder: 110,
  },
  {
    id: 'bill-c8-readiness',
    title: ['Bill C-8 / CCSPA readiness', 'Préparation Bill C-8 / LSTPCCI'],
    answer: [
      'Canada’s Bill C-8 (CCSPA) may reach organizations through designation, supply-chain flow-down, or board and customer pressure. Start with the free relevance check, then a ROALLA readiness review for ownership, evidence gaps, and a 90-day plan. ROALLA provides business and technology analysis—not legal advice or a designation determination.',
      'Le projet de loi C-8 (LSTPCCI) peut concerner les organisations par désignation, cascade de chaîne d’approvisionnement ou pression du conseil et des clients. Commencez par la vérification de pertinence gratuite, puis une revue de préparation ROALLA pour responsabilités, écarts de preuves et plan de 90 jours. ROALLA fournit une analyse d’affaires et technologique—pas un avis juridique ni une détermination de désignation.',
    ],
    href: '/tools/bill-c8-relevance',
    route: 'bill-c8',
    phrases: [
      'bill c-8', 'bill c8', 'ccspa', 'critical cyber systems',
      'projet de loi c-8', 'lstpcci',
    ],
    isIndustry: false,
    status: 'published',
    sortOrder: 75,
  },
]

/** Classifier phrase overlays in priority order (clarify-calls stays code-enforced first). */
export const seedAskRoallaRoutePhrases: AskRoallaRoutePhraseRecord[] = [
  {
    routeId: 'overview',
    sortOrder: 10,
    phrases: [
      'what do you do', 'what does roalla do', 'about roalla', 'browsing',
      'que fait roalla', 'qui etes-vous', 'qui êtes-vous', 'decouvrir roalla', 'découvrir roalla',
    ],
  },
  {
    routeId: 'ai',
    sortOrder: 20,
    phrases: [
      'ai employee', 'ai agent', 'employee ai', 'employe ia', 'employé ia', 'agent ia',
      'virtual receptionist',
    ],
  },
  {
    routeId: 'automation',
    sortOrder: 30,
    phrases: [
      'automation', 'automate', 'automated', 'automatisation', 'automatiser',
      'follow-up', 'follow up', 'relance', 'repetitive', 'répétitif', 'workflow', 'handoff',
    ],
  },
  {
    routeId: 'calls',
    sortOrder: 40,
    phrases: [
      'phone', 'phones', 'call', 'calls', 'calling', 'callback', 'callbacks', 'voicemail',
      'telephonie', 'téléphonie', 'appel', 'appels', 'rappel', 'rappels', 'contact centre',
      'contact center', 'voice', 'ucaas', 'unified communications', 'communications unifiees',
      'communications unifiées', 'sip',
    ],
  },
  {
    routeId: 'visibility',
    sortOrder: 50,
    phrases: [
      'website', 'seo', 'visibility', 'site web', 'visibilite', 'visibilité',
      'referencement', 'référencement', 'google',
    ],
  },
  {
    routeId: 'partners',
    sortOrder: 60,
    phrases: [
      'partnership', 'partner', 'partners', 'fournisseur', 'fournisseurs', 'commercialiser',
    ],
  },
  {
    routeId: 'security',
    sortOrder: 70,
    phrases: [
      'security', 'cyber', 'cybersecurity', 'compliance', 'securite', 'sécurité',
      'conformite', 'conformité',
    ],
  },
  {
    routeId: 'bill-c8',
    sortOrder: 71,
    phrases: [
      'bill c-8', 'bill c8', 'c-8', 'c8', 'ccspa', 'critical cyber systems',
      'projet de loi c-8', 'loi c-8', 'lstpcci', 'systèmes cybernétiques critiques',
      'systemes cybernetiques critiques',
    ],
  },
  {
    routeId: 'events',
    sortOrder: 80,
    phrases: ['event', 'events', 'booth', 'trade show', 'evenement', 'événement', 'evenements', 'événements', 'kiosque', 'kiosques'],
  },
  {
    routeId: 'advisory',
    sortOrder: 90,
    phrases: [
      'platform', 'platforms', 'vendor', 'vendors', 'advisory', 'compare', 'modernize',
      'modernization', 'conseil', 'technologie',
    ],
  },
]

export const seedAskRoallaPublished: AskRoallaPublishedKnowledge = {
  sources: seedAskRoallaSources.filter((source) => source.status === 'published'),
  routePhrases: seedAskRoallaRoutePhrases,
}

export function isSeedGuideRoute(value: string): value is GuideRoute {
  return seedAskRoallaRoutePhrases.some((entry) => entry.routeId === value)
}
