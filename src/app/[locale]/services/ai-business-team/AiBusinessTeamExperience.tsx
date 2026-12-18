"use client";

import { useRef, useState } from "react";
import { ArrowDown, ArrowRight, CheckCircle2, ClipboardList, FileText, Handshake, ListChecks, Megaphone, RotateCcw, UserCheck } from "lucide-react";
import { aiBusinessTeamContent } from "@/lib/ai-business-team-content";
import { useInViewOnce } from "@/hooks/useInViewOnce";
import { usePrefersReducedMotion } from "@/hooks/usePrefersReducedMotion";
import styles from "./page.module.css";

const assistantStyles = [
  { icon: ClipboardList, colour: styles.coordinator },
  { icon: Megaphone, colour: styles.marketing },
  { icon: Handshake, colour: styles.sales },
  { icon: ListChecks, colour: styles.operations },
];

const examples = {
  en: {
    heading: "See your AI Business Team in action",
    instructions: "Choose a scenario to see how a request can become a useful draft.",
    sample: "Illustrative example",
    request: "Your request",
    draft: "Assistant’s draft",
    review: "You review & decide",
    example: "See example",
    replay: "Replay example",
    cases: [
      {
        label: "Plan my week",
        request: "I have two client deadlines, an invoice to send and a networking event on Thursday. Help me plan the week.",
        output: ["Monday: finish the first client deliverable", "Tuesday: send invoice and confirm the second deadline", "Thursday: attend networking event and capture follow-ups"],
        review: "Check deadlines, adjust your priorities and confirm the plan.",
      },
      {
        label: "Create a marketing campaign",
        request: "We’re launching a new service next week. Draft a simple campaign in our friendly, professional brand voice.",
        output: ["Monday: announce the service with a short social post", "Wednesday: share a practical customer use case", "Friday: send an email inviting people to inquire"],
        review: "Verify the offer details and approve or revise each draft before publishing.",
      },
      {
        label: "Follow up with a prospect",
        request: "I met a prospect yesterday who asked about our services. Draft a friendly follow-up.",
        output: ["Hi Alex, it was great speaking with you yesterday.", "You mentioned wanting to simplify your follow-up process. I’d be happy to discuss a practical starting point.", "Would a brief call next week be helpful?"],
        review: "Confirm the recipient, the conversation details and the message before sending it yourself.",
      },
      {
        label: "Document a business process",
        request: "Write a checklist for onboarding a new client using our usual steps.",
        output: ["Confirm scope and contact details", "Send welcome materials and schedule kickoff", "Create a client folder and assign next steps"],
        review: "Check each step against your process and share the approved checklist with your team.",
      },
      {
        label: "Review weekly progress",
        request: "Here are my weekly notes. Summarize progress and help me decide what needs attention next.",
        output: ["Completed: two client deliverables", "Open: confirm a prospect meeting and check an outstanding invoice", "Next focus: prepare next week’s delivery schedule"],
        review: "Verify the summary and choose which next actions to prioritize.",
      },
    ],
  },
  fr: {
    heading: "Voyez votre équipe IA en action",
    instructions: "Choisissez un scénario pour voir comment une demande peut devenir une ébauche utile.",
    sample: "Exemple illustratif",
    request: "Votre demande",
    draft: "Ébauche de l’assistant",
    review: "Vous validez et décidez",
    example: "Voir un exemple",
    replay: "Rejouer l’exemple",
    cases: [
      {
        label: "Planifier ma semaine",
        request: "J’ai deux échéances clients, une facture à envoyer et un événement de réseautage jeudi. Aidez-moi à planifier ma semaine.",
        output: ["Lundi : terminer le premier livrable client", "Mardi : envoyer la facture et confirmer la deuxième échéance", "Jeudi : participer au réseautage et noter les suivis"],
        review: "Vérifiez les échéances, ajustez vos priorités et confirmez le plan.",
      },
      {
        label: "Créer une campagne marketing",
        request: "Nous lançons un nouveau service la semaine prochaine. Préparez une campagne simple dans le ton chaleureux et professionnel de notre marque.",
        output: ["Lundi : annoncer le service dans une courte publication", "Mercredi : présenter un exemple concret pour un client", "Vendredi : envoyer une invitation à en savoir plus par courriel"],
        review: "Vérifiez les détails de l’offre et approuvez ou révisez chaque ébauche avant publication.",
      },
      {
        label: "Faire le suivi d’un prospect",
        request: "J’ai rencontré un prospect hier qui s’intéresse à nos services. Rédigez un message de suivi chaleureux.",
        output: ["Bonjour Alex, j’ai été ravi de discuter avec vous hier.", "Vous avez mentionné vouloir simplifier vos suivis. Je serais heureux d’échanger sur un premier pas concret.", "Un court appel la semaine prochaine vous conviendrait-il ?"],
        review: "Confirmez le destinataire, les détails de la conversation et le message avant de l’envoyer vous-même.",
      },
      {
        label: "Documenter un processus d’affaires",
        request: "Rédigez une liste d’étapes pour accueillir un nouveau client selon nos pratiques habituelles.",
        output: ["Confirmer la portée et les coordonnées", "Envoyer les documents d’accueil et planifier le démarrage", "Créer le dossier client et attribuer les prochaines étapes"],
        review: "Vérifiez chaque étape selon vos pratiques et partagez la liste approuvée avec votre équipe.",
      },
      {
        label: "Faire le bilan de la semaine",
        request: "Voici mes notes de la semaine. Résumez les progrès et aidez-moi à déterminer ce qui mérite mon attention.",
        output: ["Terminé : deux livrables clients", "À faire : confirmer une rencontre et vérifier une facture en attente", "Priorité suivante : préparer le calendrier de livraison"],
        review: "Vérifiez le bilan et choisissez les prochaines actions prioritaires.",
      },
    ],
  },
};

const exampleAssistants = [0, 1, 2, 3, 0];

export default function AiBusinessTeamExperience({ locale }: { locale: "en" | "fr" }) {
  const content = aiBusinessTeamContent[locale];
  const copy = examples[locale];
  const [selected, setSelected] = useState(0);
  const [revision, setRevision] = useState(0);
  const { ref: teamRef, inView } = useInViewOnce<HTMLElement>();
  const demoRef = useRef<HTMLElement>(null);
  const demoHeadingRef = useRef<HTMLHeadingElement>(null);
  const reducedMotion = usePrefersReducedMotion();
  const example = copy.cases[selected];
  const assistantIndex = exampleAssistants[selected];
  const { icon: AssistantIcon, colour } = assistantStyles[assistantIndex];

  function selectExample(index: number, moveToDemo = false) {
    setSelected(index);
    setRevision(value => value + 1);
    if (moveToDemo) {
      demoHeadingRef.current?.focus({ preventScroll: true });
      demoRef.current?.scrollIntoView({ behavior: reducedMotion ? "auto" : "smooth", block: "start" });
    }
  }

  return (
    <>
      <section ref={teamRef} aria-labelledby="team-heading" className={styles.teamSection} data-in-view={inView}>
        <h2 id="team-heading" className="font-serif text-3xl font-bold text-slate-950 sm:text-4xl">{content.teamTitle}</h2>
        <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {content.team.map((assistant, index) => {
            const { icon: Icon, colour: cardColour } = assistantStyles[index];
            return (
              <article key={assistant.title} className={`${styles.assistantCard} ${cardColour}`}>
                <div className={styles.assistantArtwork} aria-hidden>
                  <span className={styles.artworkOrbit} />
                  <span className={styles.artworkIcon}><Icon strokeWidth={1.65} /></span>
                  <span className={styles.artworkDot} />
                </div>
                <div className="flex flex-1 flex-col p-5 sm:p-6">
                  <h3 className="font-serif text-xl font-bold text-slate-950">{assistant.title}</h3>
                  <p className="mt-3 flex-1 text-sm leading-6 text-slate-700">{assistant.description}</p>
                  <button type="button" onClick={() => selectExample(index, true)} className={styles.exampleLink}>
                    {copy.example}<span className="sr-only"> – {assistant.title}</span><ArrowRight className="h-4 w-4" aria-hidden />
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      <section ref={demoRef} id="business-team-workflows" aria-labelledby="workflows-heading" className={styles.workflowSection}>
        <div className="grid gap-5 lg:grid-cols-[1fr_1.2fr] lg:items-end">
          <div>
            <p className="text-sm font-semibold text-cyan-200">{content.workflowsTitle}</p>
            <h2 ref={demoHeadingRef} tabIndex={-1} id="workflows-heading" className="mt-2 font-serif text-3xl font-bold text-white outline-none sm:text-4xl">{copy.heading}</h2>
            <p className="mt-3 leading-7 text-slate-300">{content.workflowsIntro} {copy.instructions}</p>
          </div>
          <div className={styles.scenarioPicker} role="group" aria-label={copy.instructions}>
            {copy.cases.map((scenario, index) => {
              const { icon: Icon, colour: optionColour } = assistantStyles[exampleAssistants[index]];
              return (
                <button key={scenario.label} type="button" aria-pressed={selected === index} onClick={() => selectExample(index)} className={`${styles.scenarioButton} ${optionColour}`}>
                  <Icon className="h-4 w-4 shrink-0" aria-hidden />{scenario.label}
                </button>
              );
            })}
          </div>
        </div>
        <div className={`${styles.demoPanel} ${colour}`}>
          <div className={styles.demoToolbar}>
            <div className="flex min-w-0 flex-wrap items-center gap-2">
              <span className={styles.sampleBadge}><span aria-hidden />{copy.sample}</span>
              <span className={styles.demoAssistantName}>{content.team[assistantIndex].title}</span>
            </div>
            <button type="button" onClick={() => setRevision(value => value + 1)} className={styles.replayButton}><RotateCcw className="h-4 w-4" aria-hidden />{copy.replay}</button>
          </div>
          <div aria-live="polite">
            <div key={revision} className={styles.demoStages} data-testid="ai-team-demo">
              <p className="col-span-full text-sm font-medium leading-6 text-slate-200">{content.workflows[selected]}</p>
              <article className={styles.demoStage}>
                <span className={styles.stageIcon}><FileText className="h-5 w-5" aria-hidden /></span>
                <h3>{copy.request}</h3>
                <p>“{example.request}”</p>
              </article>
              <span className={styles.stageArrow} aria-hidden><ArrowRight /><ArrowDown /></span>
              <article className={`${styles.demoStage} ${styles.draftStage}`}>
                <span className={styles.stageIcon}><AssistantIcon className="h-5 w-5" aria-hidden /></span>
                <h3>{copy.draft}</h3>
                <ul className="space-y-2">
                  {example.output.map(item => (
                    <li key={item} className="flex gap-2"><CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0" aria-hidden />{item}</li>
                  ))}
                </ul>
              </article>
              <span className={styles.stageArrow} aria-hidden><ArrowRight /><ArrowDown /></span>
              <article className={`${styles.demoStage} ${styles.reviewStage}`}>
                <span className={styles.stageIcon}><UserCheck className="h-5 w-5" aria-hidden /></span>
                <h3>{copy.review}</h3>
                <p>{example.review}</p>
              </article>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
