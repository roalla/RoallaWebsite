type OutcomeTile = {
  en: readonly [title: string, summary: string];
  fr: readonly [title: string, summary: string];
  image: string;
  capabilities: readonly number[];
};

export const serviceOutcomeTiles = {
  automation: [
    { en: ["Speed up handoffs", "Send work to the right person at the right time."], fr: ["Accélérez les transferts", "Acheminez le travail à la bonne personne au bon moment."], image: "/images/services/automation-hero.opt.webp", capabilities: [0] },
    { en: ["Enter information once", "Keep forms, CRM and internal tools in sync."], fr: ["Saisissez l’information une seule fois", "Synchronisez formulaires, CRM et outils internes."], image: "/images/executive-insights/post-merger-technology-integration.webp", capabilities: [1] },
    { en: ["Give your team time back", "Reduce repetitive reporting, drafting and data entry."], fr: ["Libérez du temps pour votre équipe", "Réduisez les rapports, la rédaction et la saisie répétitifs."], image: "/images/services/digital-outcome-operations.opt.webp", capabilities: [2, 3] },
  ],
  "managed-optimization": [
    { en: ["Know what to fix first", "Keep one list of priorities with clear ownership."], fr: ["Sachez quoi corriger en premier", "Gérez les priorités dans une liste commune avec un responsable."], image: "/images/services/digital-outcome-operations.opt.webp", capabilities: [0] },
    { en: ["Keep useful improvements shipping", "Use agreed delivery capacity on the changes that matter."], fr: ["Livrez des améliorations utiles", "Consacrez la capacité convenue aux changements prioritaires."], image: "/images/services/digital-outcome-launch.opt.webp", capabilities: [2] },
    { en: ["See what changed", "Compare results month to month and adjust priorities."], fr: ["Voyez ce qui a changé", "Comparez les résultats chaque mois et ajustez les priorités."], image: "/images/services/digital-outcome-growth.opt.webp", capabilities: [1, 3] },
  ],
  security: [
    { en: ["Address the biggest risks", "Identify gaps and choose what to fix first."], fr: ["Traitez les risques prioritaires", "Repérez les lacunes et choisissez les premières corrections."], image: "/images/executive-insights/cybersecurity.webp", capabilities: [0] },
    { en: ["Be ready to show your evidence", "Assign control owners and organize the records customers ask for."], fr: ["Préparez vos preuves", "Attribuez les contrôles et organisez les documents demandés par vos clients."], image: "/images/services/technology-advisory-hero.opt.webp", capabilities: [1] },
    { en: ["Keep critical work running", "Plan response, recovery and the support your team needs."], fr: ["Maintenez les activités essentielles", "Planifiez la réponse, la reprise et le soutien nécessaire."], image: "/images/insights/library/cloud-backup-sync-recovery-differences.opt.webp", capabilities: [2, 3] },
  ],
} satisfies Record<string, readonly OutcomeTile[]>;
