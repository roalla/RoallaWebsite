export type DigitalSovereigntyCopy = {
  metadataTitle: string
  metadataDescription: string
  eyebrow: string
  title: string
  intro: string
  primaryCta: string
  secondaryCta: string
  definitionTitle: string
  definitionBody: string
  pillarsTitle: string
  pillars: Array<{ title: string; body: string; checks: string[] }>
  pqTitle: string
  pqBody: string
  pqActions: string[]
  pqBoundary: string
  approachTitle: string
  approach: Array<{ title: string; body: string }>
  deliverablesTitle: string
  deliverables: string[]
  insightsTitle: string
  insights: Array<{ label: string; href: string }>
  finalTitle: string
  finalBody: string
  finalCta: string
}

export const digitalSovereigntyContent: Record<'en' | 'fr', DigitalSovereigntyCopy> = {
  en: {
    metadataTitle: 'Canadian Digital Sovereignty Advisory | ROALLA',
    metadataDescription: 'Assess Canadian data residency, jurisdiction, supplier control, operational resilience and post-quantum readiness before making technology commitments.',
    eyebrow: 'Canadian digital sovereignty',
    title: 'Keep meaningful control of critical data and technology.',
    intro: 'ROALLA helps Canadian organizations turn sovereignty concerns into practical requirements for data, identity, infrastructure, suppliers, continuity and exit—without treating a Canadian hosting region as the whole answer.',
    primaryCta: 'Discuss a sovereignty review',
    secondaryCta: 'Read the data-location guide',
    definitionTitle: 'Sovereignty is control, not a flag on a data centre.',
    definitionBody: 'Data residency describes where information is stored. Sovereignty also asks which laws, organizations, administrators, subprocessors and technical dependencies can affect it—and whether your organization can operate, recover and leave on acceptable terms.',
    pillarsTitle: 'The decision lenses we apply',
    pillars: [
      { title: 'Data and jurisdiction', body: 'Map what is stored, processed, backed up and accessed, including cross-border support and subprocessors.', checks: ['Data classes and sensitivity', 'Storage, processing and backup locations', 'Legal authority and contractual commitments'] },
      { title: 'Operational control', body: 'Clarify who controls identities, encryption keys, administration, recovery and the evidence needed to govern them.', checks: ['Identity and privileged access', 'Key ownership and cryptographic dependencies', 'Logging, recovery and accountable owners'] },
      { title: 'Supplier and exit resilience', body: 'Assess concentration, portability, interoperability, continuity and the real work required to change providers.', checks: ['Supplier and subprocessor dependencies', 'Export formats and migration effort', 'Continuity, support and exit terms'] },
      { title: 'Canadian delivery options', body: 'Compare qualified Canadian, allied and global options against the same requirements instead of assuming location proves fit.', checks: ['Capability and service coverage', 'Security, privacy and compliance evidence', 'Cost, support and implementation tradeoffs'] },
    ],
    pqTitle: 'Post-quantum readiness starts with discovery, not a product claim.',
    pqBody: 'Organizations with long-lived sensitive information or critical systems should begin identifying where public-key cryptography is used, how long information must remain protected and which suppliers own the migration path. Readiness today means inventory, ownership, crypto-agility requirements and a sequenced plan aligned with authoritative standards and qualified cryptographic specialists.',
    pqActions: ['Identify long-lived sensitive data and “harvest now, decrypt later” exposure', 'Inventory certificates, keys, protocols, code, appliances and supplier dependencies', 'Add crypto-agility and post-quantum transition questions to procurement and renewal reviews', 'Sequence testing and migration with qualified providers as standards and supported implementations mature'],
    pqBoundary: 'ROALLA provides readiness, requirements, roadmap and provider-evaluation support. We do not claim to certify cryptographic implementations, guarantee quantum safety or replace qualified security, privacy, legal or cryptographic specialists.',
    approachTitle: 'A practical sovereignty review',
    approach: [
      { title: 'Define', body: 'Confirm the business services, information, obligations, risk tolerance and decisions in scope.' },
      { title: 'Map', body: 'Trace data, access, infrastructure, suppliers, jurisdictions, cryptographic dependencies and recovery paths.' },
      { title: 'Compare', body: 'Apply one requirements matrix to viable Canadian and global operating options.' },
      { title: 'Sequence', body: 'Create a roadmap with owners, evidence, commercial decision points and realistic transition stages.' },
    ],
    deliverablesTitle: 'What you can receive',
    deliverables: ['A data, system, jurisdiction and supplier dependency map', 'A sovereignty requirements and decision matrix', 'Risk, control, continuity and exit findings with accountable owners', 'A post-quantum readiness inventory and crypto-agility workstream where relevant', 'A prioritized sourcing, remediation and transition roadmap'],
    insightsTitle: 'Continue the research',
    insights: [
      { label: 'Data residency, sovereignty and hosting location', href: '/insights/data-residency-sovereignty-hosting-location' },
      { label: 'Cloud backup, sync and recovery are not the same', href: '/insights/cloud-backup-sync-recovery-differences' },
      { label: 'Who owns technology risk when you use an IT provider?', href: '/insights/it-provider-who-owns-risk' },
    ],
    finalTitle: 'Make sovereignty a testable technology requirement.',
    finalBody: 'Bring a cloud decision, sensitive-data concern, public-sector requirement, renewal, exit risk or post-quantum question. We will help identify the smallest useful review and the specialists needed.',
    finalCta: 'Start a sovereignty conversation',
  },
  fr: {
    metadataTitle: 'Conseil en souveraineté numérique canadienne | ROALLA',
    metadataDescription: 'Évaluez la résidence des données, la juridiction, le contrôle des fournisseurs, la résilience et la préparation postquantique avant tout engagement technologique.',
    eyebrow: 'Souveraineté numérique canadienne',
    title: 'Conserver un contrôle réel des données et technologies critiques.',
    intro: 'ROALLA aide les organisations canadiennes à transformer les préoccupations de souveraineté en exigences pratiques pour les données, l’identité, l’infrastructure, les fournisseurs, la continuité et la sortie—sans réduire la question à une région d’hébergement canadienne.',
    primaryCta: 'Discuter d’une revue de souveraineté',
    secondaryCta: 'Lire le guide sur l’emplacement des données',
    definitionTitle: 'La souveraineté est une question de contrôle, pas seulement de centre de données.',
    definitionBody: 'La résidence indique où les renseignements sont stockés. La souveraineté examine aussi les lois, organisations, administrateurs, sous-traitants et dépendances techniques qui peuvent les toucher—ainsi que la capacité d’exploiter, de rétablir et de quitter selon des conditions acceptables.',
    pillarsTitle: 'Les angles de décision appliqués',
    pillars: [
      { title: 'Données et juridiction', body: 'Cartographier stockage, traitement, sauvegardes et accès, y compris le soutien transfrontalier et les sous-traitants.', checks: ['Catégories et sensibilité des données', 'Lieux de stockage, traitement et sauvegarde', 'Autorités juridiques et engagements contractuels'] },
      { title: 'Contrôle opérationnel', body: 'Clarifier le contrôle des identités, clés de chiffrement, accès administratifs, reprises et preuves.', checks: ['Identités et accès privilégiés', 'Propriété des clés et dépendances cryptographiques', 'Journalisation, reprise et responsables'] },
      { title: 'Résilience des fournisseurs et sortie', body: 'Évaluer concentration, portabilité, interopérabilité, continuité et travail réel d’un changement de fournisseur.', checks: ['Dépendances fournisseurs et sous-traitants', 'Formats d’exportation et effort de migration', 'Continuité, soutien et conditions de sortie'] },
      { title: 'Options de livraison canadiennes', body: 'Comparer des options canadiennes, alliées et mondiales qualifiées selon les mêmes exigences.', checks: ['Capacités et couverture de service', 'Preuves de sécurité, confidentialité et conformité', 'Coût, soutien et compromis de mise en œuvre'] },
    ],
    pqTitle: 'La préparation postquantique commence par la découverte, pas par une promesse de produit.',
    pqBody: 'Les organisations qui conservent longtemps des renseignements sensibles ou exploitent des systèmes critiques devraient repérer où la cryptographie à clé publique est utilisée, la durée de protection requise et les fournisseurs responsables de la transition. Aujourd’hui, la préparation signifie inventaire, responsabilité, exigences d’agilité cryptographique et plan séquencé aligné sur les normes reconnues et des spécialistes qualifiés.',
    pqActions: ['Repérer les données sensibles à longue durée de vie et le risque « récolter maintenant, déchiffrer plus tard »', 'Inventorier certificats, clés, protocoles, code, appareils et dépendances fournisseurs', 'Ajouter l’agilité cryptographique et la transition postquantique aux achats et renouvellements', 'Séquencer essais et migration avec des fournisseurs qualifiés à mesure que normes et solutions mûrissent'],
    pqBoundary: 'ROALLA soutient la préparation, les exigences, la feuille de route et l’évaluation des fournisseurs. Nous ne certifions pas les implémentations cryptographiques, ne garantissons pas la sécurité quantique et ne remplaçons pas les spécialistes qualifiés en sécurité, confidentialité, droit ou cryptographie.',
    approachTitle: 'Une revue pratique de souveraineté',
    approach: [
      { title: 'Définir', body: 'Confirmer les services, renseignements, obligations, tolérance au risque et décisions visés.' },
      { title: 'Cartographier', body: 'Tracer données, accès, infrastructure, fournisseurs, juridictions, cryptographie et reprise.' },
      { title: 'Comparer', body: 'Appliquer une même matrice d’exigences aux options canadiennes et mondiales viables.' },
      { title: 'Séquencer', body: 'Créer une feuille de route avec responsables, preuves, décisions commerciales et étapes réalistes.' },
    ],
    deliverablesTitle: 'Ce que vous pouvez recevoir',
    deliverables: ['Une carte des données, systèmes, juridictions et dépendances fournisseurs', 'Une matrice d’exigences et de décision sur la souveraineté', 'Des constats sur les risques, contrôles, continuité et sortie avec responsables', 'Un inventaire de préparation postquantique et un chantier d’agilité cryptographique au besoin', 'Une feuille de route priorisée de recherche, remédiation et transition'],
    insightsTitle: 'Poursuivre la recherche',
    insights: [
      { label: 'Résidence, souveraineté et lieu d’hébergement des données', href: '/insights/data-residency-sovereignty-hosting-location' },
      { label: 'Sauvegarde infonuagique, synchronisation et reprise ne sont pas identiques', href: '/insights/cloud-backup-sync-recovery-differences' },
      { label: 'Qui possède le risque technologique avec un fournisseur TI?', href: '/insights/it-provider-who-owns-risk' },
    ],
    finalTitle: 'Faire de la souveraineté une exigence technologique vérifiable.',
    finalBody: 'Apportez une décision infonuagique, un enjeu de données sensibles, une exigence du secteur public, un renouvellement, un risque de sortie ou une question postquantique. Nous définirons la plus petite revue utile et les spécialistes requis.',
    finalCta: 'Commencer une conversation sur la souveraineté',
  },
}
