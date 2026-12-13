import { Link } from '@/i18n/navigation'

const copy = {
  en: {
    title: 'Who you work with and what we’ve built',
    founder: 'Work directly with Steven Robin, our founder and principal consultant. He brings 30+ years of experience in business transformation and technology, including more than two decades at Bell Canada.',
    about: 'Meet Steven',
    client: 'Client project',
    clientBody: 'Valentir needed to explain fleet telematics to Canadian operators. ROALLA built a live site where buyers can explore tracking, video and connected fleet tools before contacting sales.',
    project: 'ROALLA product',
    projectBody: 'Pitch Hotshots gives teams a way to rehearse a pitch before a live conversation. ROALLA built and launched a tool that records practice and returns structured feedback.',
    portfolio: 'See the client work',
    caseStudy: 'Read the case study',
    sample: 'Illustrative advisory deliverable',
    sampleBody: 'For a phone system replacement, a decision brief might compare options on call routing, integration, migration and total cost, then name the person responsible for the next decision.',
    brief: 'Build a sample decision brief',
  },
  fr: {
    title: 'Notre expérience et nos réalisations',
    founder: 'Travaillez directement avec Steven Robin, fondateur et consultant principal. Il compte plus de 30 ans d’expérience en transformation et en technologie, dont plus de deux décennies chez Bell Canada.',
    about: 'Faire connaissance avec Steven',
    client: 'Projet client',
    clientBody: 'Valentir devait expliquer la télématique aux exploitants de parcs canadiens. ROALLA a réalisé un site qui présente le suivi des véhicules, la vidéo et les outils connectés avant le premier échange avec les ventes.',
    project: 'Produit ROALLA',
    projectBody: 'Pitch Hotshots permet aux équipes de répéter une présentation avant une rencontre. ROALLA a créé et lancé un outil qui enregistre les répétitions et fournit une rétroaction structurée.',
    portfolio: 'Voir le projet client',
    caseStudy: 'Lire l’étude de cas',
    sample: 'Exemple de livrable-conseil',
    sampleBody: 'Pour remplacer un système téléphonique, une fiche de décision pourrait comparer l’acheminement des appels, l’intégration, la migration et le coût total, puis nommer la personne responsable de la prochaine décision.',
    brief: 'Créer un exemple de fiche de décision',
  },
} as const

export default function HomeEvidence({ locale }: { locale: 'en' | 'fr' }) {
  const c = copy[locale]
  const linkClass = 'mt-3 inline-flex min-h-11 items-center font-bold text-primary-dark underline underline-offset-4'
  return (
    <section className="mx-auto max-w-7xl px-6 py-12 sm:px-10 lg:px-12" aria-labelledby="home-evidence-title">
      <h2 id="home-evidence-title" className="font-serif text-2xl font-bold text-slate-950 sm:text-3xl">{c.title}</h2>
      <p className="mt-3 max-w-3xl leading-7 text-slate-700">{c.founder}</p>
      <Link href="/about" className={linkClass}>{c.about}</Link>
      <div className="mt-5 grid gap-4 md:grid-cols-3">
        <article className="rounded-xl border border-slate-200 bg-slate-50 p-5">
          <p className="text-sm font-bold text-primary-dark">{c.client}</p>
          <h3 className="mt-2 text-lg font-bold text-slate-950">Valentir Green Tech</h3>
          <p className="mt-2 leading-7 text-slate-700">{c.clientBody}</p>
          <Link href="/services/portfolio/websites" className={linkClass}>{c.portfolio}</Link>
        </article>
        <article className="rounded-xl border border-slate-200 bg-slate-50 p-5">
          <p className="text-sm font-bold text-primary-dark">{c.project}</p>
          <h3 className="mt-2 text-lg font-bold text-slate-950">Pitch Hotshots</h3>
          <p className="mt-2 leading-7 text-slate-700">{c.projectBody}</p>
          <Link href={{ pathname: '/services/portfolio/[slug]', params: { slug: 'pitch-hotshots' } }} className={linkClass}>{c.caseStudy}</Link>
        </article>
        <article className="rounded-xl border border-slate-200 bg-slate-50 p-5">
          <h3 className="text-lg font-bold text-slate-950">{c.sample}</h3>
          <p className="mt-2 leading-7 text-slate-700">{c.sampleBody}</p>
          <Link href="/tools/technology-decision-brief" className={linkClass}>{c.brief}</Link>
        </article>
      </div>
    </section>
  )
}
