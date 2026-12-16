export type BillC8YesNo = 'yes' | 'no' | 'unsure'

export type BillC8RelevanceInput = {
  /** Sells into federally regulated finance, telecom, energy, or transportation */
  vitalSectorCustomer: BillC8YesNo
  /** Critical supplier / privileged access to those customers' systems */
  criticalSupplier: BillC8YesNo
  /** Ops or data touchpoints that could affect a vital-sector service */
  opsTouchpoint: BillC8YesNo
  /** Customer security questionnaires already arriving */
  questionnaires: BillC8YesNo
  /** Board, insurer, or customer asking for cyber evidence now */
  pressureNow: BillC8YesNo
  /** Named owners for cyber program / incident escalation */
  ownershipClear: BillC8YesNo
}

export type BillC8RelevanceBand = 'low' | 'possible' | 'high'

export type BillC8RelevanceResult = {
  band: BillC8RelevanceBand
  score: number
  headline: string
  summary: string
  priorities: string[]
  primaryHref: '/bill-c8-readiness-review' | '/services/security-risk-compliance'
  primaryLabel: string
  secondaryHref: '/contact' | '/services/critical-technology-supplier-review'
  secondaryLabel: string
  offer: 'bill-c8-readiness-analysis' | null
}

function points(answer: BillC8YesNo, yes = 2, unsure = 1): number {
  if (answer === 'yes') return yes
  if (answer === 'unsure') return unsure
  return 0
}

export function scoreBillC8Relevance(input: BillC8RelevanceInput): number {
  return (
    points(input.vitalSectorCustomer) +
    points(input.criticalSupplier) +
    points(input.opsTouchpoint) +
    points(input.questionnaires) +
    points(input.pressureNow, 2, 1) +
    (input.ownershipClear === 'no' ? 2 : input.ownershipClear === 'unsure' ? 1 : 0)
  )
}

export function bandFromScore(score: number): BillC8RelevanceBand {
  if (score >= 7) return 'high'
  if (score >= 3) return 'possible'
  return 'low'
}

export function buildBillC8RelevanceResult(
  input: BillC8RelevanceInput,
  locale: 'en' | 'fr' = 'en',
): BillC8RelevanceResult {
  const score = scoreBillC8Relevance(input)
  const band = bandFromScore(score)
  const fr = locale === 'fr'

  if (band === 'high') {
    return {
      band,
      score,
      headline: fr
        ? 'Priorité élevée : l’exposition ou la pression client est probable'
        : 'High priority: exposure or customer pressure is likely',
      summary: fr
        ? 'Vos réponses indiquent un lien probable avec des secteurs vitaux, une cascade fournisseur ou une pression d’évidence déjà active. La prochaine étape utile est une analyse de préparation ROALLA—pas une autre autoévaluation générique.'
        : 'Your answers point to a likely vital-sector link, supplier flow-down, or active evidence pressure. The useful next step is a ROALLA readiness analysis—not another generic self-assessment.',
      priorities: fr
        ? [
            'Cartographier clients, systèmes et dépendances qui créent l’exposition.',
            'Nommer les responsables exécutif, juridique/conformité et technologique.',
            'Lister les preuves disponibles versus ce que les questionnaires demandent déjà.',
          ]
        : [
            'Map customers, systems, and dependencies that create exposure.',
            'Name executive, legal/compliance, and technology owners.',
            'List evidence on hand versus what questionnaires already ask for.',
          ],
      primaryHref: '/bill-c8-readiness-review',
      primaryLabel: fr ? 'Voir la revue de préparation C-8' : 'See the Bill C-8 readiness review',
      secondaryHref: '/contact',
      secondaryLabel: fr ? 'Demander une analyse ROALLA' : 'Request ROALLA analysis',
      offer: 'bill-c8-readiness-analysis',
    }
  }

  if (band === 'possible') {
    return {
      band,
      score,
      headline: fr
        ? 'Exposition possible : clarifiez la cascade et les preuves'
        : 'Possible exposure: clarify flow-down and evidence',
      summary: fr
        ? 'Vous n’êtes peut-être pas désigné, mais une connexion commerciale ou une pression stratégique est plausible. Une revue courte évite d’attendre une certitude réglementaire parfaite.'
        : 'You may not be designated, but a commercial connection or strategic pressure is plausible. A short review beats waiting for perfect regulatory certainty.',
      priorities: fr
        ? [
            'Confirmer quels clients ou secteurs créent un risque de cascade.',
            'Vérifier si les questionnaires clients se durcissent déjà.',
            'Décider qui possède l’inventaire des systèmes critiques et des fournisseurs.',
          ]
        : [
            'Confirm which customers or sectors create flow-down risk.',
            'Check whether customer questionnaires are already hardening.',
            'Decide who owns the critical-system and vendor inventory.',
          ],
      primaryHref: '/bill-c8-readiness-review',
      primaryLabel: fr ? 'Voir la revue de préparation C-8' : 'See the Bill C-8 readiness review',
      secondaryHref: '/contact',
      secondaryLabel: fr ? 'Demander une analyse ROALLA' : 'Request ROALLA analysis',
      offer: 'bill-c8-readiness-analysis',
    }
  }

  return {
    band,
    score,
    headline: fr
      ? 'Exposition directe faible—gardez une posture de sécurité utile'
      : 'Direct exposure looks low—keep a useful security posture',
    summary: fr
      ? 'Rien n’indique une pression C-8 immédiate. Continuez avec une revue sécurité/conformité ou une revue fournisseur si les questionnaires clients ou les renouvellements restent le vrai frein.'
      : 'Nothing here points to immediate C-8 pressure. Continue with a security/compliance review or supplier review if customer questionnaires or renewals are still the real friction.',
    priorities: fr
      ? [
          'Maintenir un inventaire simple des systèmes et fournisseurs critiques.',
          'Répondre aux questionnaires clients avec des preuves actuelles.',
          'Revoir C-8 si un client de secteur vital ou un renouvellement critique apparaît.',
        ]
      : [
          'Keep a simple inventory of critical systems and vendors.',
          'Answer customer questionnaires with current evidence.',
          'Revisit C-8 if a vital-sector customer or critical renewal appears.',
        ],
    primaryHref: '/services/security-risk-compliance',
    primaryLabel: fr ? 'Explorer sécurité et conformité' : 'Explore security & compliance',
    secondaryHref: '/services/critical-technology-supplier-review',
    secondaryLabel: fr ? 'Revue d’un fournisseur critique' : 'Review a critical supplier',
    offer: null,
  }
}
