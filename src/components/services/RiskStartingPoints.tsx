import { ArrowRight } from 'lucide-react'
import { Link } from '@/i18n/navigation'

const COPY = {
  en: {
    sovereigntyTitle: 'Canadian Digital Sovereignty',
    sovereigntyBody: 'If a critical service depends on a cloud or software provider, check where your data is stored and accessed, who controls it, and what it would take to recover or move it.',
    sovereigntyCta: 'Explore Canadian Digital Sovereignty',
    postQuantumTitle: 'Post-Quantum Readiness',
    postQuantumBody: 'If sensitive information needs to stay confidential for years, identify which systems rely on public-key cryptography and plan for supplier upgrades before your next renewal.',
    postQuantumCta: 'Explore Post-Quantum Readiness',
    supplierTitle: 'Critical Technology Supplier Review',
    supplierBody: 'Before you sign or renew, check one provider’s evidence on data access, recovery, exit options, and planned security upgrades.',
    supplierCta: 'Review a supplier before renewal',
    checkupTitle: 'Small Business Security & Privacy Checkup',
    checkupBody: 'Could you get back to work if you lost access to email or shared files tomorrow? Check your accounts, backups, and how you handle customer information, then get three clear priorities.',
    checkupCta: 'Start with a small-business checkup',
    billC8Title: 'Bill C-8 / CCSPA Readiness',
    billC8Body:
      'If customers or boards are asking about Bill C-8, or you sell into federally regulated vital sectors, map exposure, owners, and a 90-day plan before buying more tools.',
    billC8Cta: 'Start Bill C-8 readiness review',
  },
  fr: {
    sovereigntyTitle: 'Souveraineté numérique canadienne',
    sovereigntyBody: 'Si un service essentiel dépend d’un fournisseur de services infonuagiques ou de logiciels, vérifiez où vos données sont stockées et consultées, qui les contrôle et ce qu’il faudrait pour les restaurer ou les transférer.',
    sovereigntyCta: 'Explorer la souveraineté numérique canadienne',
    postQuantumTitle: 'Préparation postquantique',
    postQuantumBody: 'Si des renseignements sensibles doivent rester confidentiels pendant des années, repérez les systèmes qui utilisent la cryptographie à clé publique et planifiez les mises à niveau avec vos fournisseurs avant le prochain renouvellement.',
    postQuantumCta: 'Explorer la préparation postquantique',
    supplierTitle: 'Revue des fournisseurs technologiques critiques',
    supplierBody: 'Avant de signer ou de renouveler, vérifiez les preuves d’un fournisseur concernant l’accès aux données, la reprise, les options de sortie et les mises à niveau de sécurité prévues.',
    supplierCta: 'Évaluer un fournisseur avant le renouvellement',
    checkupTitle: 'Bilan de sécurité et de confidentialité pour petites entreprises',
    checkupBody: 'Pourriez-vous reprendre vos activités si vous perdiez l’accès à vos courriels ou à vos fichiers partagés demain? Faites le point sur vos comptes, vos sauvegardes et le traitement des renseignements clients, puis établissez trois priorités.',
    checkupCta: 'Commencer par un bilan pour petite entreprise',
    billC8Title: 'Préparation Bill C-8 / LSTPCCI',
    billC8Body:
      'Si des clients ou des conseils posent des questions sur C-8, ou si vous vendez aux secteurs vitaux réglementés fédéralement, cartographiez exposition, responsables et un plan de 90 jours avant d’acheter plus d’outils.',
    billC8Cta: 'Commencer la revue de préparation C-8',
  },
} as const

export default function RiskStartingPoints({ locale, onSecurityPage = false }: { locale: string; onSecurityPage?: boolean }) {
  const fr = locale === 'fr'
  const c = COPY[fr ? 'fr' : 'en']
  const situations = {
    '/services/security-risk-compliance': fr ? 'Un client nous demande notre politique de confidentialité ou des preuves de sécurité.' : 'A customer is asking for our privacy policy or security evidence.',
    '/bill-c8-readiness-review': fr
      ? 'Des clients ou le conseil posent des questions sur le projet de loi C-8.'
      : 'Customers or the board are asking about Bill C-8.',
    '/services/canadian-digital-sovereignty': fr ? 'Où sont nos données et qui peut y accéder?' : 'Where is our data and who can access it?',
    '/services/critical-technology-supplier-review': fr ? 'Que vérifier avant de renouveler notre contrat?' : 'What should we check before renewing our contract?',
    '/services/post-quantum-readiness': fr ? 'Nos dossiers doivent rester confidentiels longtemps.' : 'Our records need to stay confidential for years.',
  }
  return (
    <section id="risk-starting-points" className="mx-auto w-full max-w-7xl scroll-mt-28 px-4 py-8 sm:px-6" aria-labelledby="risk-starting-title">
      <h2 id="risk-starting-title" className="font-serif text-2xl font-bold text-slate-950 sm:text-3xl">{fr ? 'Choisissez selon votre situation' : 'Find the right review for your situation'}</h2>
    <section aria-labelledby="risk-small-business-title" className="mt-5">
      <div className="flex flex-col gap-5 rounded-2xl border border-primary/25 bg-cyan-50/60 p-6 sm:p-8 lg:flex-row lg:items-center lg:justify-between">
        <div className="max-w-3xl">
          <p className="mb-2 text-sm font-bold text-primary-dark">{fr ? "Nous sommes une petite équipe." : "We’re a small team."}</p>
          <h3 id="risk-small-business-title" className="font-serif text-2xl font-bold text-slate-950">{c.checkupTitle}</h3>
          <p className="mt-2 leading-7 text-slate-700">{c.checkupBody}</p>
        </div>
        <Link href="/services/small-business-security-privacy-checkup" className="inline-flex min-h-12 shrink-0 items-center gap-2 self-start rounded-lg bg-primary-dark px-5 py-3 text-sm font-bold text-white hover:bg-primary-darker lg:self-auto">
          {c.checkupCta}<ArrowRight className="h-4 w-4 shrink-0" aria-hidden />
        </Link>
      </div>
    </section>
    <div className="mt-5 grid gap-5 md:grid-cols-2">
      {([
        ['/services/security-risk-compliance', 'risk-privacy-title', fr ? 'Politiques de confidentialité et conformité' : 'Privacy policies & compliance', fr ? 'Faites le point sur vos politiques, les preuves disponibles et les lacunes à corriger en priorité.' : 'Review your policies, the evidence you can share today, and which gaps to address first.', fr ? 'Examiner nos politiques et nos preuves' : 'Review our policies and evidence'],
        ['/bill-c8-readiness-review', 'risk-bill-c8-title', c.billC8Title, c.billC8Body, c.billC8Cta],
        ['/services/canadian-digital-sovereignty', 'risk-sovereignty-title', c.sovereigntyTitle, c.sovereigntyBody, c.sovereigntyCta],
        ['/services/critical-technology-supplier-review', 'risk-critical-supplier-title', c.supplierTitle, c.supplierBody, c.supplierCta],
        ['/services/post-quantum-readiness', 'risk-post-quantum-title', c.postQuantumTitle, c.postQuantumBody, c.postQuantumCta],
      ] as const).map(([href, id, title, body, label]) => (
        <section key={href} aria-labelledby={id} className="flex flex-col gap-5 rounded-2xl border border-primary/20 bg-slate-50 p-6 sm:p-8">
          <div className="flex-1">
            <p className="mb-2 text-sm font-bold text-primary-dark">{situations[href]}</p>
            <h3 id={id} className="font-serif text-2xl font-bold text-slate-950">{title}</h3>
            <p className="mt-2 leading-7 text-slate-700">{body}</p>
          </div>
          <Link href={onSecurityPage && href === '/services/security-risk-compliance' ? { pathname: '/contact', query: { offer: 'security-compliance-readiness', intent: 'security', from_page: href, goal: situations[href] } } : href} className="inline-flex min-h-12 items-center gap-2 self-start rounded-lg bg-primary-dark px-5 py-3 text-sm font-bold text-white hover:bg-primary-darker">
            {label}<ArrowRight className="h-4 w-4 shrink-0" aria-hidden />
          </Link>
        </section>
      ))}
    </div>
    </section>
  )
}
