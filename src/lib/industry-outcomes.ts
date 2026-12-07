import type { IndustryHubId, IndustryHubServiceKey } from './industry-hub-content'

type Outcome = readonly [
  service: IndustryHubServiceKey,
  en: string,
  fr: string,
  exampleEn: string,
  exampleFr: string,
]

export const industryIntroductions = {
  'it-msp': ['Make your service desk easier to run and support.', 'Simplifiez l’exploitation et le soutien de votre centre de services.'],
  'recruiting-staffing': ['Keep hiring conversations moving and give recruiters more time for people.', 'Faites avancer les échanges de recrutement et libérez du temps pour les relations.'],
  'trades-field': ['An AI receptionist for plumbing, HVAC and other trades can answer after-hours calls, collect job details and pass requests to dispatch while crews are on site.', 'Un réceptionniste IA peut répondre aux appels hors des heures, recueillir les détails du travail et transférer les demandes à la répartition pour les équipes de plomberie, de chauffage et d’autres métiers.'],
  'transportation-logistics': ['Connect dispatch and customer service from pickup to delivery.', 'Reliez la répartition et le service client du ramassage à la livraison.'],
  warehouses: ['Keep warehouse teams, carriers and customers working from the same information.', 'Donnez aux équipes d’entrepôt, aux transporteurs et aux clients la même information.'],
  'care-practices': ['Make the front desk easier to reach and reduce the administrative load.', 'Facilitez l’accès à la réception et allégez le travail administratif.'],
  retail: ['Connect the customer experience from first question to purchase and pickup.', 'Reliez le parcours client de la première question à l’achat et au retrait.'],
  manufacturing: ['Connect the order desk and plant floor around production priorities.', 'Reliez le service des commandes et l’usine selon les priorités de production.'],
  legal: ['Make intake and client communication easier to manage while protecting confidentiality.', 'Simplifiez l’accueil et les échanges avec les clients tout en protégeant la confidentialité.'],
  'accounting-tax': ['Keep client files moving and reduce the busy-season follow-up load.', 'Faites avancer les dossiers et réduisez la charge de suivi en période de pointe.'],
  'real-estate-property': ['Give leads and tenant requests a consistent path to the right person.', 'Dirigez les prospects et les demandes des locataires vers la bonne personne.'],
  veterinary: ['Give pet owners a clear way to reach your team and free up reception staff.', 'Donnez aux propriétaires un moyen clair de joindre votre équipe et allégez le travail à la réception.'],
  'insurance-brokerage': ['Keep quotes, claims inquiries and renewals moving toward the right adviser.', 'Acheminez les soumissions, les demandes de réclamation et les renouvellements vers le bon conseiller.'],
  'immigration-settlement': ['Make intake easier across languages and handle sensitive records with care.', 'Facilitez l’accueil dans plusieurs langues et traitez les dossiers sensibles avec soin.'],
  'home-care-seniors': ['Coordinate visits and keep families informed while staff retain responsibility for care.', 'Coordonnez les visites et informez les familles en gardant la responsabilité des soins au personnel.'],
  'municipal-public': ['Make services easier for residents to reach and requests easier for staff to track.', 'Facilitez l’accès aux services pour les citoyens et le suivi des demandes pour le personnel.'],
} satisfies Record<IndustryHubId, readonly [en: string, fr: string]>

export const industryOutcomes = {
  'it-msp': [
    ['automation', 'Get tickets to the right technician', 'Acheminez les billets au bon technicien', 'Capture priority and context once, then route the ticket to its owner.', 'Saisissez la priorité et le contexte une fois, puis acheminez le billet au responsable.'],
    ['aiEmployee', 'Cover routine requests after hours', 'Traitez les demandes courantes hors des heures', 'Use approved answers and an escalation path for requests that need a technician.', 'Utilisez des réponses approuvées et un relais vers un technicien au besoin.'],
    ['security', 'Protect your own service stack', 'Protégez vos propres outils de service', 'Review privileged access and incident readiness across the tools your clients depend on.', 'Examinez les accès privilégiés et la préparation aux incidents dans vos outils critiques.'],
  ],
  'recruiting-staffing': [
    ['ucaas', 'Respond to candidates and clients sooner', 'Répondez plus vite aux candidats et aux clients', 'Route a candidate callback or a new job order to the recruiter who owns it.', 'Acheminez un rappel candidat ou un nouveau mandat au recruteur responsable.'],
    ['automation', 'Cut duplicate entry across systems', 'Réduisez la double saisie', 'Carry intake notes from the first conversation into the applicant tracking system.', 'Transférez les notes du premier échange vers le système de suivi des candidatures.'],
    ['security', 'Handle candidate data with care', 'Protégez les données des candidats', 'Give staff a consistent way to collect, share and govern applicant records.', 'Donnez au personnel une méthode uniforme pour recueillir, partager et gérer les dossiers.'],
  ],
  'trades-field': [
    ['ucaas', 'Catch calls while crews are on site', 'Répondez aux appels pendant les interventions', 'Give urgent service calls and routine quote requests separate routes.', 'Acheminez séparément les appels urgents et les demandes de soumission courantes.'],
    ['automation', 'Move quotes through to finished jobs', 'Faites avancer les soumissions jusqu’aux travaux', 'Carry job details from intake into dispatch and invoicing.', 'Faites suivre les détails du premier contact jusqu’à la répartition et à la facturation.'],
    ['visibility', 'Help nearby customers find you', 'Aidez les clients locaux à vous trouver', 'Make service areas, availability and the quote request easy to find.', 'Rendez les zones desservies, la disponibilité et les demandes de soumission faciles à trouver.'],
  ],
  'transportation-logistics': [
    ['ucaas', 'Get shipment updates to the right people', 'Transmettez les suivis d’expédition aux bonnes personnes', 'Route carrier and shipper calls with enough context for dispatch to respond.', 'Transmettez les appels des transporteurs et expéditeurs avec le contexte nécessaire.'],
    ['automation', 'Flag shipment exceptions sooner', 'Signalez les exceptions plus tôt', 'Carry a delay alert from dispatch to customer service with a clear owner.', 'Transmettez un avis de retard de la répartition au service client avec un responsable désigné.'],
    ['security', 'Protect freight and payment workflows', 'Protégez les processus de fret et de paiement', 'Review how staff verify carrier and payment changes before acting.', 'Examinez comment le personnel vérifie les changements de transporteur et de paiement.'],
  ],
  warehouses: [
    ['automation', 'Keep dock appointments moving', 'Fluidifiez les rendez-vous aux quais', 'Capture appointment requests and send exceptions to the right coordinator.', 'Saisissez les demandes de rendez-vous et transmettez les exceptions au bon coordonnateur.'],
    ['aiEmployee', 'Answer inventory and order questions', 'Répondez aux questions sur les stocks et les commandes', 'Give customers a route to approved status information or a human follow-up.', 'Orientez les clients vers un statut validé ou un suivi humain.'],
    ['cloudMigration', 'Give the floor reliable systems', 'Fiabilisez les systèmes de l’entrepôt', 'Plan infrastructure improvements around the warehouse system, scanners and peak periods.', 'Planifiez les améliorations selon le système d’entrepôt, les scanners et les périodes de pointe.'],
  ],
  'care-practices': [
    ['ucaas', 'Make booking easier to reach', 'Facilitez la prise de rendez-vous', 'Route booking calls and callbacks while the front desk is helping someone in person.', 'Acheminez les appels de réservation et les rappels pendant l’accueil sur place.'],
    ['automation', 'Stay on top of follow-up', 'Facilitez les suivis', 'Send practice-approved reminders and give staff ownership of appointment exceptions.', 'Envoyez des rappels approuvés et confiez les exceptions au personnel.'],
    ['security', 'Protect client information', 'Protégez les renseignements des clients', 'Limit information collected at intake and keep care decisions with providers.', 'Limitez les renseignements recueillis à l’accueil et laissez les décisions de soins aux professionnels.'],
  ],
  retail: [
    ['ccaas', 'Help shoppers get answers', 'Aidez les clients à obtenir des réponses', 'Route product, pickup and return questions to a team with the right context.', 'Acheminez les questions sur les produits, les retraits et les retours avec le bon contexte.'],
    ['automation', 'Connect orders, stock and fulfilment', 'Reliez commandes, stocks et traitement', 'Pass order or pickup exceptions to the store or fulfilment team that owns them.', 'Transmettez les exceptions à l’équipe du magasin ou de traitement responsable.'],
    ['security', 'Keep checkout and store systems reliable', 'Fiabilisez les caisses et les systèmes en magasin', 'Review continuity, payments and access across the systems stores rely on.', 'Examinez la continuité, les paiements et les accès des systèmes utilisés en magasin.'],
  ],
  manufacturing: [
    ['security', 'Protect production uptime', 'Protégez la disponibilité de la production', 'Prioritize plant-adjacent IT and operational technology risks around production requirements.', 'Priorisez les risques TI et TO selon les exigences de production.'],
    ['automation', 'Keep shift handoffs accountable', 'Clarifiez les responsabilités entre quarts', 'Carry maintenance and quality exceptions forward with an owner and status.', 'Transmettez les exceptions de maintenance et de qualité avec un responsable et un statut.'],
    ['cloudMigration', 'Modernize around the production calendar', 'Modernisez selon le calendrier de production', 'Stage ERP and infrastructure changes around shipping peaks and planned downtime.', 'Échelonnez les modifications de l’ERP et de l’infrastructure selon les expéditions et les arrêts prévus.'],
  ],
  legal: [
    ['aiEmployee', 'Handle new-matter intake', 'Accueillez les nouveaux dossiers', 'Gather basic information and hand it to the firm for review and legal judgment.', 'Recueillez les renseignements de base et confiez leur examen au cabinet.'],
    ['security', 'Protect confidential exchanges', 'Protégez les échanges confidentiels', 'Give documents, matter access and sensitive approvals clear controls.', 'Encadrez les documents, l’accès aux dossiers et les approbations sensibles.'],
    ['automation', 'Reduce administrative follow-ups', 'Réduisez les suivis administratifs', 'Coordinate scheduling and document requests with a clear owner for exceptions.', 'Coordonnez les rendez-vous et demandes de documents avec un responsable des exceptions.'],
  ],
  'accounting-tax': [
    ['automation', 'See which client files are ready', 'Voyez quels dossiers clients sont prêts', 'Track missing documents and follow up before a deadline.', 'Suivez les documents manquants et relancez les clients avant l’échéance.'],
    ['aiEmployee', 'Reduce routine status calls', 'Réduisez les appels de suivi courants', 'Route receipt and booking questions while professional advice stays with the firm.', 'Acheminez les questions de réception et de rendez-vous tout en laissant les conseils au cabinet.'],
    ['security', 'Protect financial documents', 'Protégez les documents financiers', 'Use clear access and exchange procedures for sensitive records.', 'Appliquez des procédures claires d’accès et d’échange des dossiers sensibles.'],
  ],
  'real-estate-property': [
    ['ucaas', 'Respond while your team is in the field', 'Répondez lorsque votre équipe est sur le terrain', 'Give inquiries and callbacks an owner even while agents are at showings.', 'Attribuez les demandes et rappels, même pendant les visites.'],
    ['automation', 'Route tenant requests with ownership', 'Attribuez les demandes des locataires', 'Capture property, urgency and next action in a shared service record.', 'Notez la propriété, l’urgence et la prochaine action dans un registre commun.'],
    ['security', 'Protect transaction communications', 'Protégez les communications transactionnelles', 'Review how payment or contact changes are verified before staff act.', 'Examinez la vérification des changements de paiement ou de coordonnées.'],
  ],
  veterinary: [
    ['ucaas', 'Make it easier for owners to reach the clinic', 'Aidez les propriétaires à joindre la clinique', 'Use clinic-approved routing to reach staff for urgent concerns and separate booking calls.', 'Appliquez l’acheminement approuvé par la clinique pour joindre le personnel et séparer les réservations.'],
    ['automation', 'Keep care reminders on track', 'Facilitez les rappels de soins', 'Coordinate approved reminders, callbacks and routine follow-ups.', 'Coordonnez les rappels approuvés et les suivis courants.'],
    ['aiEmployee', 'Give reception room to handle routine calls', 'Allégez les appels courants à la réception', 'Handle approved administrative questions and hand clinical concerns to staff.', 'Traitez les questions administratives approuvées et transmettez les enjeux cliniques au personnel.'],
  ],
  'insurance-brokerage': [
    ['automation', 'Follow up on renewals in time', 'Effectuez le suivi des renouvellements à temps', 'Give each renewal a next action and an owner instead of relying on separate spreadsheets.', 'Attribuez une prochaine action et un responsable à chaque renouvellement.'],
    ['aiEmployee', 'Route quotes and claims inquiries', 'Acheminez les demandes de soumission et de réclamation', 'Capture basic details and route requests to licensed staff for advice.', 'Recueillez les renseignements de base et dirigez les demandes vers le personnel autorisé.'],
    ['security', 'Protect policyholder information', 'Protégez les renseignements des assurés', 'Review how sensitive documents are shared, stored and accessed.', 'Examinez le partage, le stockage et l’accès aux documents sensibles.'],
  ],
  'immigration-settlement': [
    ['ccaas', 'Route inquiries by language and need', 'Acheminez les demandes selon la langue et le besoin', 'Set up a clear route to available language support and staff for advice.', 'Prévoyez un accès clair au soutien linguistique disponible et au personnel qualifié.'],
    ['automation', 'Prepare files with fewer follow-ups', 'Préparez les dossiers avec moins de relances', 'Track missing documents and show clients the next administrative step.', 'Suivez les documents manquants et indiquez la prochaine étape administrative.'],
    ['security', 'Protect identity documents', 'Protégez les pièces d’identité', 'Choose a secure intake and exchange process for sensitive records.', 'Choisissez une méthode sécurisée de collecte et d’échange des dossiers sensibles.'],
  ],
  'home-care-seniors': [
    ['ucaas', 'Keep families and caregivers connected', 'Reliez les familles et le personnel soignant', 'Route schedule changes and urgent messages to the on-duty coordinator.', 'Acheminez les changements d’horaire et les messages urgents au coordonnateur de garde.'],
    ['automation', 'Give schedule changes a clear owner', 'Attribuez clairement les changements d’horaire', 'Track a missed or changed visit until a person confirms the next action.', 'Suivez une visite manquée ou modifiée jusqu’à ce qu’une personne confirme la suite.'],
    ['security', 'Keep care information private', 'Protégez les renseignements liés aux soins', 'Review access and sharing rules across office and mobile workflows.', 'Examinez les règles d’accès et de partage au bureau et sur les appareils mobiles.'],
  ],
  'municipal-public': [
    ['websites', 'Make public services easier to find', 'Facilitez l’accès aux services publics', 'Make service information and request paths clear and accessible.', 'Rendez les renseignements et les démarches clairs et accessibles.'],
    ['ccaas', 'Route resident requests with accountability', 'Acheminez les demandes citoyennes avec suivi', 'Assign an owner and track status across phone, web and counter requests.', 'Attribuez un responsable et suivez les demandes reçues par téléphone, en ligne ou au comptoir.'],
    ['security', 'Plan for continuity of essential services', 'Prévoyez la continuité des services essentiels', 'Identify critical systems, recovery responsibilities and service dependencies.', 'Repérez les systèmes critiques, les responsabilités de reprise et les dépendances.'],
  ],
} satisfies Record<IndustryHubId, readonly [Outcome, Outcome, Outcome]>
