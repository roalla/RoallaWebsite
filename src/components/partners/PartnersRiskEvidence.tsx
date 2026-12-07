import { CheckCircle2 } from 'lucide-react'

const COPY = {
  en: {
    eyebrow: 'Evidence beneath the score',
    title: 'What we examine when risk is relevant',
    intro: 'The depth depends on the solution, information and operational impact. Supplier claims are distinguished from independently assessed evidence, and the scope and date of that evidence matter.',
    items: [
      ['Identity management', 'SSO, MFA, provisioning, privileged access, service accounts and timely access removal.'],
      ['Data protection', 'Encryption, location, collection, use, retention, deletion, portability and customer ownership.'],
      ['Supply chain', 'Subprocessors, hosting, critical dependencies, material changes and concentration risk.'],
      ['AI governance', 'Model and data providers, training use, permissions, human review, logging and safe suspension.'],
      ['Assurance and compliance', 'Relevant reports or certifications, exact scope, exceptions, dates and customer responsibilities.'],
      ['Incident management', 'Detection, escalation, notification commitments, customer communication and lessons learned.'],
      ['Resilience', 'Availability design, recovery objectives, backup testing, continuity exercises and manual alternatives.'],
      ['Contract and exit', 'Liability, audit rights, renewal terms, data return or destruction, transition support and lock-in.'],
    ],
  },
  fr: {
    eyebrow: 'Preuves derrière la note',
    title: 'Ce que nous examinons lorsque le risque est pertinent',
    intro: 'La profondeur dépend de la solution, de l’information et de l’impact opérationnel. Les affirmations du fournisseur sont distinguées des preuves évaluées indépendamment; la portée et la date de ces preuves comptent.',
    items: [
      ['Gestion des identités', 'Authentification unique, MFA, provisionnement, accès privilégié, comptes de service et retrait rapide des accès.'],
      ['Protection des données', 'Chiffrement, emplacement, collecte, utilisation, conservation, suppression, portabilité et propriété client.'],
      ['Chaîne d’approvisionnement', 'Sous-traitants, hébergement, dépendances critiques, changements importants et risque de concentration.'],
      ['Gouvernance de l’IA', 'Fournisseurs de modèles et données, usage pour l’entraînement, permissions, revue humaine, journaux et suspension sécuritaire.'],
      ['Assurance et conformité', 'Rapports ou certifications pertinents, portée exacte, exceptions, dates et responsabilités du client.'],
      ['Gestion des incidents', 'Détection, escalade, engagements de notification, communication client et leçons apprises.'],
      ['Résilience', 'Conception de disponibilité, objectifs de reprise, tests de sauvegarde, exercices de continuité et solutions manuelles.'],
      ['Contrat et sortie', 'Responsabilité, droits d’audit, renouvellement, retour ou destruction des données, transition et dépendance.'],
    ],
  },
} as const

export default function PartnersRiskEvidence({ locale }: { locale: string }) {
  const c = COPY[locale === 'fr' ? 'fr' : 'en']
  return <section className="mt-12 rounded-3xl bg-slate-950 p-6 text-white sm:p-10" aria-labelledby="supplier-risk-evidence-title">
    <p className="text-xs font-bold uppercase tracking-[.18em] text-primary-light">{c.eyebrow}</p>
    <h2 id="supplier-risk-evidence-title" className="mt-3 max-w-4xl font-serif text-3xl font-bold text-white">{c.title}</h2>
    <p className="mt-4 max-w-4xl leading-7 text-slate-300">{c.intro}</p>
    <ul className="mt-8 grid gap-4 md:grid-cols-2">{c.items.map(([title, body]) => <li key={title} className="rounded-2xl border border-white/15 bg-white/[.06] p-5"><div className="flex gap-3"><CheckCircle2 className="mt-1 h-5 w-5 shrink-0 text-primary-light" aria-hidden /><div><h3 className="font-bold text-white">{title}</h3><p className="mt-2 text-sm leading-6 text-slate-300">{body}</p></div></div></li>)}</ul>
  </section>
}
