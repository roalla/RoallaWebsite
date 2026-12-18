/**
 * Customer-facing consultation / planning-report email copy (EN + FR).
 * The sales-desk email always uses English; the customer email follows the visitor's locale.
 */

export const CUSTOMER_EMAIL_LABELS_EN: Record<string, string> = {
  userDear: "Dear {name},",
  submissionId: "Reference",
  intent: "Request type",
  company: "Company",
  goal: "Note",
  userSubject: "We received your service inquiry",
  userPreheader:
    "Your inquiry is with the Roalla team. We reply within one business day.",
  userEyebrow: "Service inquiry",
  userHtmlHeading: "We received your inquiry",
  userGreeting: "Thank you for contacting Roalla Business Enablement Group.",
  userBody:
    "A member of our team will review your request and reply within one business day with a recommended next step.",
  userSummaryHeading: "Your inquiry",
  userNextHeading: "What happens next",
  userNext1: "A personal review by the Roalla team.",
  userNext2: "A recommended entry point and clear next steps.",
  userNext3: "A reply within one business day.",
  userUrgent:
    "If you would like to speak with us sooner, call (289) 838-5868 or reply to this email.",
  userSignoff: "Best regards,\nThe ROALLA Team",
  userDiscoveryEyebrow: "Optional next step",
  userDiscoveryBody:
    "When you're ready, you can start a short digital brief so we can prepare clearer recommendations. Completely optional — we'll still follow up either way.",
  userDiscoveryCta: "Start your digital brief",
  "engagementKind_visibility-estimate": "visibility estimate",
  "engagementKind_conversion-review-estimate": "Conversion Review estimate",
  "engagementKind_email-reach-estimate": "email reach estimate",
  "engagementKind_website-estimate": "website estimate",
  "engagementKind_workshop-estimate": "workshop estimate",
  "engagementKind_ai-business-team-estimate": "AI Business Team estimate",
  "engagementKind_pci-dss-estimate": "PCI DSS readiness estimate",
  evidenceTool: "Tool",
  evidenceUrl: "Checked URL",
  evidencePriorities: "Priorities",
  evidenceScores: "Scores",
  evidenceAsOf: "As of",
  estimateTotal: "Preliminary total",
  estimateRegion: "Region",
  estimateReferral: "Referral code",
  estimatePricingVersion: "Pricing version",
  estimateSummary: "Selections",
  planningUserSubject: "Your {kind} — {total} · ROALLA",
  planningUserHeading: "Your preliminary {kind}",
  planningUserPreheader:
    "{kind}: {total}. Your line items, what happens next, and a pre-filled project brief.",
  planningUserEyebrow: "Planning report",
  planningUserGreeting:
    "Thank you for building your estimate with ROALLA. Here is a copy for your records, along with what happens next.",
  planningUserBody:
    "A specialist will review your selections and reply within one business day to confirm scope, timing, and price in writing.",
  planningUserTotalLabel: "Preliminary total",
  planningUserItemsHeading: "What's included",
  planningUserEvidenceSection: "What we checked",
  planningUserEstimateSection: "Your preliminary estimate",
  planningUserPaybackHeading: "Payback planning",
  planningUserPayback:
    "At a client value of {value}, about {count} new client(s) would cover this investment.",
  planningUserMarket: "Market",
  planningUserNoteHeading: "Your note",
  planningUserNext1:
    "Within one business day: a specialist reviews your estimate and any tool results.",
  planningUserNext2:
    "You receive a written scope with confirmed price, timing, and deliverables.",
  planningUserNext3: "Work starts only once you approve the plan in writing.",
  planningUserBriefEyebrow: "Recommended next step",
  planningUserBriefBody:
    "Your project brief is already pre-filled with your estimate and contact details. Adding a few answers (5 minutes) lets us arrive with a sharper recommendation.",
  planningUserBriefCta: "Continue my project brief",
  planningUserCta:
    "Questions about the estimate? Reply to this email or call (289) 838-5868 — you'll reach the team directly.",
  reminderSubject: "Your project brief is ready when you are",
  reminderBody:
    "Your project brief is pre-filled and waiting. A few quick answers help us prepare a clearer recommendation for our follow-up — it's optional, and we'll still reach out either way.",
  reminderCta: "Continue my project brief",
  reminderFooter:
    "If you've already started or spoken with us, you can ignore this message.",
  reminderPreheader: "Your pre-filled project brief is ready whenever you are.",
  reminderEyebrow: "Service inquiry",
};

export const CUSTOMER_EMAIL_LABELS_FR: Record<string, string> = {
  userDear: "Bonjour {name},",
  submissionId: "Référence",
  intent: "Type de demande",
  company: "Entreprise",
  goal: "Note",
  intent_consulting: "Programmes / services-conseils",
  intent_website: "Projet de site Web",
  intent_platform: "Plateforme sur mesure",
  intent_automation: "Intégrations et automatisation",
  "intent_ai-support": "Soutien IA",
  "intent_digital-events": "Événements numériques",
  intent_visibility: "Optimisation de la visibilité numérique",
  intent_workshop: "Ateliers et développement des compétences",
  intent_unsure: "Pas encore certain",
  userSubject: "Nous avons bien reçu votre demande de service",
  userPreheader:
    "Votre demande est entre les mains de l’équipe Roalla. Nous répondons en un jour ouvrable.",
  userEyebrow: "Demande de service",
  userHtmlHeading: "Nous avons bien reçu votre demande",
  userGreeting: "Merci d’avoir communiqué avec Roalla Business Enablement Group.",
  userBody:
    "Un membre de notre équipe examinera votre demande et vous répondra en un jour ouvrable avec une prochaine étape recommandée.",
  userSummaryHeading: "Votre demande",
  userNextHeading: "Prochaines étapes",
  userNext1: "Un examen personnalisé par l’équipe Roalla.",
  userNext2: "Un point de départ recommandé et des étapes claires.",
  userNext3: "Une réponse en un jour ouvrable.",
  userUrgent:
    "Pour nous parler plus tôt, appelez le (289) 838-5868 ou répondez à ce courriel.",
  userSignoff: "Cordialement,\nL’équipe ROALLA",
  userDiscoveryEyebrow: "Prochaine étape facultative",
  userDiscoveryBody:
    "Quand vous serez prêt, vous pourrez remplir un court dossier numérique pour nous aider à préparer des recommandations plus précises. C’est facultatif — nous ferons le suivi de toute façon.",
  userDiscoveryCta: "Commencer mon dossier numérique",
  "engagementKind_visibility-estimate": "estimation de visibilité",
  "engagementKind_conversion-review-estimate": "estimation de revue de conversion",
  "engagementKind_email-reach-estimate": "estimation de portée courriel",
  "engagementKind_website-estimate": "estimation de site Web",
  "engagementKind_workshop-estimate": "estimation d’atelier",
  "engagementKind_ai-business-team-estimate": "estimation de l’équipe IA ROALLA",
  "engagementKind_pci-dss-estimate": "estimation de préparation PCI DSS",
  evidenceTool: "Outil",
  evidenceUrl: "URL vérifiée",
  evidencePriorities: "Priorités",
  evidenceScores: "Scores",
  evidenceAsOf: "En date du",
  estimateTotal: "Total préliminaire",
  estimateRegion: "Région",
  estimateReferral: "Code de recommandation",
  estimatePricingVersion: "Version des prix",
  estimateSummary: "Sélections",
  planningUserSubject: "Votre {kind} — {total} · ROALLA",
  planningUserHeading: "Votre {kind} préliminaire",
  planningUserPreheader:
    "{kind} : {total}. Le détail, les prochaines étapes et un dossier de projet prérempli.",
  planningUserEyebrow: "Rapport de planification",
  planningUserGreeting:
    "Merci d’avoir préparé votre estimation avec ROALLA. Voici une copie pour vos dossiers, ainsi que les prochaines étapes.",
  planningUserBody:
    "Un spécialiste examinera vos sélections et vous répondra en un jour ouvrable pour confirmer par écrit la portée, l’échéancier et le prix.",
  planningUserTotalLabel: "Total préliminaire",
  planningUserItemsHeading: "Ce qui est inclus",
  planningUserEvidenceSection: "Ce que nous avons vérifié",
  planningUserEstimateSection: "Votre estimation préliminaire",
  planningUserPaybackHeading: "Rentabilité",
  planningUserPayback:
    "Avec une valeur client de {value}, environ {count} nouveau(x) client(s) couvriraient cet investissement.",
  planningUserMarket: "Marché",
  planningUserNoteHeading: "Votre note",
  planningUserNext1:
    "En un jour ouvrable : un spécialiste examine votre estimation et les résultats des outils.",
  planningUserNext2:
    "Vous recevez une portée écrite avec prix, échéancier et livrables confirmés.",
  planningUserNext3: "Le travail commence seulement après votre approbation écrite.",
  planningUserBriefEyebrow: "Prochaine étape recommandée",
  planningUserBriefBody:
    "Votre dossier de projet est déjà prérempli avec votre estimation et vos coordonnées. Quelques réponses (5 minutes) nous permettent d’arriver avec une recommandation plus précise.",
  planningUserBriefCta: "Continuer mon dossier de projet",
  planningUserCta:
    "Des questions sur l’estimation? Répondez à ce courriel ou appelez le (289) 838-5868 — vous joindrez directement l’équipe.",
  reminderSubject: "Votre dossier de projet vous attend",
  reminderBody:
    "Votre dossier de projet est prérempli et vous attend. Quelques réponses rapides nous aident à préparer une recommandation plus claire — c’est facultatif, et nous ferons le suivi de toute façon.",
  reminderCta: "Continuer mon dossier de projet",
  reminderFooter:
    "Si vous avez déjà commencé ou nous avez parlé, vous pouvez ignorer ce message.",
  reminderPreheader: "Votre dossier de projet prérempli vous attend.",
  reminderEyebrow: "Demande de service",
};

/** Merge customer copy for a locale on top of a base (English) label map. */
export function customerEmailLabels(
  base: Record<string, string>,
  locale?: string | null,
): Record<string, string> {
  const merged = { ...base, ...CUSTOMER_EMAIL_LABELS_EN };
  return locale === "fr" ? { ...merged, ...CUSTOMER_EMAIL_LABELS_FR } : merged;
}

export function fillLabel(template: string, values: Record<string, string>): string {
  return template.replace(/\{(\w+)\}/g, (match, key: string) => values[key] ?? match);
}
