import ServiceVisualTiles from '@/components/services/ServiceVisualTiles'

type Translation = readonly [title: string, summary: string, detail: string]
type Highlight = { en: Translation; fr: Translation; image: string }

const access = '/images/partners/partner-outcome-access.webp'
const evaluate = '/images/partners/partner-outcome-evaluate.webp'
const disclose = '/images/partners/partner-outcome-disclose.webp'

const highlights = {
  'evaluation-standard': [
    {
      en: ['Start with your requirements', 'Agree on what the solution needs to do.', 'Define the business goal, technical requirements and integration needs before comparing providers.'],
      fr: ['Partez de vos exigences', 'Définissez ce que la solution doit accomplir.', 'Précisez l’objectif d’affaires, les exigences techniques et les intégrations avant de comparer les fournisseurs.'],
      image: access,
    },
    {
      en: ['Compare evidence', 'Check security, migration and support.', 'Use the same criteria for each option. Ask how it handles privacy, implementation, service levels and adoption.'],
      fr: ['Comparez les preuves', 'Examinez la sécurité, la migration et le soutien.', 'Appliquez les mêmes critères à chaque option. Vérifiez la confidentialité, la mise en œuvre, les niveaux de service et l’adoption.'],
      image: evaluate,
    },
    {
      en: ['Look beyond the price', 'Review total cost, contract terms and exit options.', 'Compare the ongoing cost and commitments, including how the solution can scale or be replaced later.'],
      fr: ['Regardez au-delà du prix', 'Examinez le coût total, le contrat et les options de sortie.', 'Comparez les coûts récurrents et les engagements, y compris la capacité d’évoluer ou de remplacer la solution.'],
      image: disclose,
    },
  ],
  compensation: [
    {
      en: ['Supplier compensation', 'A referral fee or commission may apply.', 'ROALLA may receive compensation when a client purchases an eligible solution through ROALLA. Recommendations are assessed against the client’s requirements.'],
      fr: ['Rémunération par un fournisseur', 'Des frais de recommandation ou une commission peuvent s’appliquer.', 'ROALLA peut être rémunérée lorsqu’un client achète une solution admissible par son intermédiaire. Les recommandations sont évaluées selon les exigences du client.'],
      image: '/images/partners/partner-hero-compensation.jpg',
    },
    {
      en: ['Separate project fees', 'Some work has its own written proposal.', 'Advisory, implementation, migration, adoption or ongoing optimization work may be billed separately under a written proposal.'],
      fr: ['Honoraires de projet distincts', 'Certains travaux font l’objet d’une proposition écrite.', 'Le conseil, la mise en œuvre, la migration, l’adoption ou l’optimisation continue peuvent être facturés séparément selon une proposition écrite.'],
      image: evaluate,
    },
    {
      en: ['Disclosure before commitment', 'You retain the purchasing decision.', 'ROALLA discloses material commercial interests before you commit. You decide whether to proceed.'],
      fr: ['Divulgation avant l’engagement', 'Vous conservez la décision d’achat.', 'ROALLA divulgue les intérêts commerciaux importants avant votre engagement. Vous décidez de la suite.'],
      image: disclose,
    },
  ],
  'strategic-relationships': [
    {
      en: ['Access more options', 'Explore qualified suppliers through Telarus.', 'ROALLA uses verified advisor access through Telarus to help broaden the field for your requirements.'],
      fr: ['Accédez à plus d’options', 'Explorez des fournisseurs qualifiés grâce à Telarus.', 'ROALLA utilise son accès vérifié de conseiller auprès de Telarus pour élargir les options selon vos exigences.'],
      image: access,
    },
    {
      en: ['Bring in specialists', 'Tap the Alliance Network when delivery needs expand.', 'Specialists may help with implementation or ongoing delivery. Their role depends on the scope of the engagement.'],
      fr: ['Faites appel à des spécialistes', 'Mobilisez le réseau d’alliances selon les besoins du projet.', 'Des spécialistes peuvent participer à la mise en œuvre ou à la prestation continue. Leur rôle dépend de la portée du mandat.'],
      image: '/images/partners/partner-hero-strategic.jpg',
    },
    {
      en: ['Keep ownership of the decision', 'Set your criteria and approve the purchase.', 'You retain the requirements, evaluation criteria and purchasing decision. Material commercial interests are disclosed before commitment.'],
      fr: ['Gardez la maîtrise de la décision', 'Fixez vos critères et approuvez l’achat.', 'Vous conservez les exigences, les critères d’évaluation et la décision d’achat. Les intérêts commerciaux importants sont divulgués avant l’engagement.'],
      image: disclose,
    },
  ],
  'delivery-platforms': [
    {
      en: ['Fill a delivery gap', 'Find help for implementation or ongoing operations.', 'Start with the work, skills and support you need. Consult each listing for its specific role and relationship.'],
      fr: ['Comblez un besoin de réalisation', 'Trouvez du soutien pour la mise en œuvre ou l’exploitation.', 'Partez des travaux, des compétences et du soutien nécessaires. Consultez chaque fiche pour connaître son rôle et sa relation avec ROALLA.'],
      image: '/images/partners/partner-hero-delivery.jpg',
    },
    {
      en: ['Plan the handoff', 'Clarify who implements, supports and owns the work.', 'Agree on delivery responsibilities, escalation and support as part of the scope.'],
      fr: ['Planifiez le transfert', 'Précisez qui met en œuvre, soutient et prend en charge le travail.', 'Convenez des responsabilités, des recours et du soutien dans la portée du mandat.'],
      image: access,
    },
    {
      en: ['Compare delivery options', 'Review each listing’s fit and relationship details.', 'Use the directory and relationship matrix to distinguish implementation support, managed services and platform capabilities.'],
      fr: ['Comparez les options de réalisation', 'Vérifiez la pertinence et le type de relation de chaque option.', 'Utilisez le répertoire et la matrice pour distinguer le soutien à la mise en œuvre, les services gérés et les capacités des plateformes.'],
      image: evaluate,
    },
  ],
  'technology-providers': [
    {
      en: ['Find a starting shortlist', 'Search or filter by the business need.', 'Browse suppliers whose capabilities may fit your requirements, then open a listing for its relationship and coverage details.'],
      fr: ['Préparez une première sélection', 'Recherchez ou filtrez selon le besoin d’affaires.', 'Repérez les fournisseurs qui pourraient répondre à vos exigences, puis ouvrez une fiche pour vérifier la relation et la couverture.'],
      image: '/images/partners/partner-hero-providers.jpg',
    },
    {
      en: ['Check fit before choosing', 'Compare options against the same requirements.', 'Check security, integration, delivery, support and total cost for your situation. A listing identifies an option to evaluate.'],
      fr: ['Vérifiez la pertinence avant de choisir', 'Comparez les options selon les mêmes exigences.', 'Examinez la sécurité, l’intégration, la mise en œuvre, le soutien et le coût total dans votre contexte. Une fiche présente une option à évaluer.'],
      image: evaluate,
    },
    {
      en: ['Understand the relationship', 'See how access and compensation may work.', 'Check the listing and relationship matrix for access, coverage and compensation information.'],
      fr: ['Comprenez la relation', 'Voyez comment l’accès et la rémunération peuvent fonctionner.', 'Consultez la fiche et la matrice pour les renseignements sur l’accès, la couverture et la rémunération.'],
      image: disclose,
    },
  ],
} satisfies Record<string, readonly Highlight[]>

export default function PartnersHighlights({ page, locale }: {
  page: keyof typeof highlights
  locale: string
}) {
  const language = locale === 'fr' ? 'fr' : 'en'

  return (
    <section aria-labelledby="partner-highlights-title">
      <h2 id="partner-highlights-title" className="mb-4 font-serif text-2xl font-bold text-slate-950 sm:text-3xl">
        {language === 'fr' ? 'L’essentiel' : 'At a glance'}
      </h2>
      <ServiceVisualTiles tiles={highlights[page].map(({ image, [language]: [title, summary, detail] }) => ({
        title,
        summary,
        image,
        children: <p>{detail}</p>,
      }))} />
    </section>
  )
}
