'use client'

import { useEffect, useRef, useState, type FormEvent } from 'react'
import Image from 'next/image'
import { ArrowRight, Mic, MicOff, Volume2, VolumeX, X } from 'lucide-react'
import { Link } from '@/i18n/navigation'
import { trackAnalyticsEvent } from '@/lib/analytics'
import {
  classifyGuideQuestion, demoSteps, guideInputLimit, guideRoutes, isGuideRoute,
  type GuideLanguage, type GuideRoute,
} from '@/lib/ask-roalla'
import useGuideVoice from './useGuideVoice'

const copy = {
  en: {
    title: 'Ask ROALLA', identity: 'AI website guide', close: 'Close Ask ROALLA',
    intro: 'Tell me what you’d like to improve. I can point you to a relevant ROALLA service or review.',
    explore: 'Find a service', demo: 'Try a service call', field: 'Your message', send: 'Send message',
    voice: 'Speak', stopListening: 'Stop listening', listen: 'Play latest reply', stopSpeaking: 'Stop reply',
    listening: 'Listening…', transcribed: 'Check your transcript, then send it.',
    micError: 'The microphone could not be used. You can still type your reply.',
    voiceUnavailable: 'Microphone input is unavailable in this browser. You can still type.',
    voicePrivacy: 'Your browser may send audio to its speech service. Review the transcript before sending.',
    privacy: 'Use general business details. Leave out names, account numbers, and confidential information.',
    gatewayPrivacy: 'Unmatched questions may be processed by our AI service for routing.',
    clarify: 'Which is the bigger issue for your team: answering calls or following up after them?',
    unknown: 'I couldn’t confidently match that to a ROALLA service. Choose a topic below or talk to our team.',
    thinking: 'Checking the best starting point…',
    contact: 'Talk to ROALLA', handoff: 'Review what to share', handoffNote: 'This is the only summary that goes to the inquiry form. You can edit it there.',
    generalGoal: 'I’d like help choosing a starting point with ROALLA.',
    demoGoal: 'I’d like to discuss a service intake and dispatch handoff like the Ask ROALLA demo.',
    demoIntro: 'Play the caller using fictional details or the sample replies. This exercise stays here.',
    useSample: 'Use sample reply', summary: 'Sample dispatcher handoff',
    demoComplete: 'Here’s what the dispatcher would receive. No service request has been sent.',
    nextAction: 'Next action', review: 'Dispatcher reviews the request and confirms availability.',
    restart: 'Restart demo', you: 'You', promptCalls: 'Answering calls', promptAutomation: 'Following up',
    starters: ['What does ROALLA do?', 'We miss calls', 'Explore an AI Employee'],
  },
  fr: {
    title: 'Demandez à ROALLA', identity: 'Guide IA du site', close: 'Fermer le guide ROALLA',
    intro: 'Dites-moi ce que vous souhaitez améliorer. Je peux vous orienter vers un service ou une revue de ROALLA.',
    explore: 'Trouver un service', demo: 'Simuler un appel de service', field: 'Votre message', send: 'Envoyer le message',
    voice: 'Parler', stopListening: 'Arrêter l’écoute', listen: 'Écouter la dernière réponse', stopSpeaking: 'Arrêter la réponse',
    listening: 'À l’écoute…', transcribed: 'Vérifiez la transcription, puis envoyez-la.',
    micError: 'Le microphone n’a pas pu être utilisé. Vous pouvez saisir votre réponse.',
    voiceUnavailable: 'Le microphone est indisponible dans ce navigateur. Vous pouvez saisir votre réponse.',
    voicePrivacy: 'Votre navigateur peut transmettre l’audio à son service vocal. Vérifiez la transcription avant l’envoi.',
    privacy: 'Décrivez vos besoins en termes généraux, sans noms, numéros de compte ni renseignements confidentiels.',
    gatewayPrivacy: 'Notre service IA peut traiter les questions non reconnues pour vous orienter.',
    clarify: 'Quel est votre principal problème : répondre aux appels ou en assurer le suivi?',
    unknown: 'Je n’ai pas trouvé de service correspondant avec certitude. Choisissez un sujet ci-dessous ou parlez à notre équipe.',
    thinking: 'Recherche du meilleur point de départ…',
    contact: 'Parler à ROALLA', handoff: 'Vérifier le résumé à transmettre', handoffNote: 'Seul ce résumé sera ajouté au formulaire. Vous pourrez le modifier.',
    generalGoal: 'J’aimerais que ROALLA m’aide à trouver un point de départ.',
    demoGoal: 'J’aimerais discuter d’un processus de réception et de répartition comme dans la démonstration ROALLA.',
    demoIntro: 'Jouez le rôle de la personne qui appelle avec des détails fictifs ou les réponses suggérées. L’exercice reste ici.',
    useSample: 'Utiliser la réponse suggérée', summary: 'Exemple de transfert à la répartition',
    demoComplete: 'Voici ce que recevrait la répartition. Aucune demande de service n’a été envoyée.',
    nextAction: 'Prochaine action', review: 'La répartition examine la demande et confirme la disponibilité.',
    restart: 'Recommencer la démonstration', you: 'Vous', promptCalls: 'Répondre aux appels', promptAutomation: 'Faire le suivi',
    starters: ['Que fait ROALLA?', 'Nous avons des appels manqués', 'Explorer un employé IA'],
  },
} as const

type Message = { role: 'guide' | 'visitor'; text: string }
type Mode = 'guide' | 'demo'
const pill = 'min-h-11 rounded-full border border-slate-300 px-3 py-2 text-sm font-semibold text-slate-800 hover:border-primary hover:bg-slate-50'
const control = 'inline-flex min-h-11 items-center justify-center gap-2 rounded-lg border border-slate-300 px-3 text-sm font-semibold text-slate-900 hover:bg-slate-50 disabled:opacity-50'

export default function AskRoalla({ language, placement, gatewayEnabled }: {
  language: GuideLanguage
  placement: 'home' | 'ai-employee'
  gatewayEnabled: boolean
}) {
  const c = copy[language]
  const steps = demoSteps[language]
  const dialog = useRef<HTMLDialogElement>(null)
  const launcher = useRef<HTMLButtonElement>(null)
  const input = useRef<HTMLInputElement>(null)
  const latest = useRef<HTMLDivElement>(null)
  const pendingRequest = useRef<AbortController | null>(null)
  const spokenReplies = useRef(false)
  const voice = useGuideVoice(language === 'fr' ? 'fr-CA' : 'en-CA')
  const [open, setOpen] = useState(false)
  const [mode, setMode] = useState<Mode>('guide')
  const [messages, setMessages] = useState<Message[]>([{ role: 'guide', text: c.intro }])
  const [draft, setDraft] = useState('')
  const [answers, setAnswers] = useState<string[]>([])
  const [recommended, setRecommended] = useState<GuideRoute | null>(null)
  const [clarifying, setClarifying] = useState(false)
  const [busy, setBusy] = useState(false)
  const [voiceStatus, setVoiceStatus] = useState('')
  const [handoff, setHandoff] = useState(false)
  const [showStarters, setShowStarters] = useState(true)

  const step = mode === 'demo' ? steps[answers.length] : undefined
  const complete = mode === 'demo' && answers.length === steps.length
  const lastReply = [...messages].reverse().find((entry) => entry.role === 'guide')?.text ?? ''
  const goal = mode === 'demo' ? c.demoGoal : recommended
    ? `${c.generalGoal} ${guideRoutes[recommended][language][0]}.`
    : c.generalGoal

  useEffect(() => {
    if (open) latest.current?.scrollIntoView({ block: 'nearest' })
  }, [messages, open])
  useEffect(() => () => pendingRequest.current?.abort(), [])

  function sendReply(text: string) {
    setMessages((current) => [...current, { role: 'guide' as const, text }].slice(-16))
    if (spokenReplies.current) voice.speak(text)
  }

  function switchMode(next: Mode) {
    pendingRequest.current?.abort()
    pendingRequest.current = null
    voice.stopListening()
    voice.stopSpeaking()
    setBusy(false)
    setDraft('')
    setVoiceStatus('')
    setAnswers([])
    setRecommended(null)
    setClarifying(false)
    setHandoff(false)
    setShowStarters(true)
    setMode(next)
    const text = next === 'demo' ? steps[0].question : c.intro
    setMessages([{ role: 'guide', text }])
    if (spokenReplies.current) voice.speak(text)
    if (next === 'demo') trackAnalyticsEvent('ask_roalla_demo_started', { placement, language })
  }

  function closePanel() {
    pendingRequest.current?.abort()
    pendingRequest.current = null
    voice.stopListening()
    voice.stopSpeaking()
    spokenReplies.current = false
    setOpen(false)
    setBusy(false)
    setVoiceStatus('')
    launcher.current?.focus()
  }

  async function send(text: string, selected?: GuideRoute) {
    const question = text.trim().slice(0, guideInputLimit)
    if (!question || busy || complete) return
    voice.stopListening()
    voice.stopSpeaking()
    setDraft('')
    setVoiceStatus('')
    setHandoff(false)
    setMessages((current) => [...current, { role: 'visitor' as const, text: question }].slice(-16))

    if (mode === 'demo') {
      const next = [...answers, question]
      setAnswers(next)
      sendReply(steps[next.length]?.question ?? c.demoComplete)
      if (next.length === steps.length) trackAnalyticsEvent('ask_roalla_demo_completed', { placement, language })
      return
    }

    setShowStarters(false)
    setRecommended(null)
    const match = selected ?? classifyGuideQuestion(question)
    if (match === 'clarify-calls') {
      setClarifying(true)
      sendReply(c.clarify)
      return
    }
    setClarifying(false)
    let route = match
    if (!route && gatewayEnabled) {
      const controller = new AbortController()
      pendingRequest.current = controller
      setBusy(true)
      try {
        const response = await fetch('/api/ask-roalla', {
          method: 'POST', headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ question }), signal: controller.signal,
        })
        const result = response.ok ? await response.json() : null
        if (isGuideRoute(result?.route)) route = result.route
      } catch {
        // The guide still offers curated choices when matching is unavailable.
      }
      if (controller.signal.aborted) return
      pendingRequest.current = null
      setBusy(false)
    }
    if (route) {
      setRecommended(route)
      sendReply(guideRoutes[route][language][1])
    } else {
      setShowStarters(true)
      sendReply(c.unknown)
    }
  }

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    void send(draft)
  }

  function useMicrophone() {
    if (voice.listening) {
      voice.stopListening()
      setVoiceStatus('')
      return
    }
    setVoiceStatus('')
    voice.listen((text) => {
      spokenReplies.current = true
      setDraft(text.slice(0, guideInputLimit))
      setVoiceStatus(c.transcribed)
      input.current?.focus()
    }, () => setVoiceStatus(c.micError))
  }

  return (
    <>
      <button ref={launcher} type="button" aria-haspopup="dialog" aria-label={c.title}
        onClick={() => {
          dialog.current?.showModal()
          setOpen(true)
          trackAnalyticsEvent('ask_roalla_opened', { placement, language })
        }}
        className="fixed bottom-24 right-4 z-30 flex min-h-12 items-center gap-2 rounded-full border border-white/20 bg-slate-950 py-1.5 pl-1.5 pr-4 text-sm font-bold text-white shadow-lg transition-colors hover:bg-slate-800 sm:right-6 xl:bottom-6">
        <Image src="/ask-roalla-avatar.webp" alt="" width={34} height={34} className="rounded-full object-cover" />
        {c.title}
      </button>
      <dialog ref={dialog} aria-labelledby="ask-roalla-title" onClose={closePanel}
        className="fixed bottom-0 left-auto right-0 top-auto m-0 max-h-[94dvh] w-full max-w-none overflow-y-auto rounded-t-2xl border border-slate-200 bg-white p-0 text-slate-950 shadow-2xl backdrop:bg-slate-950/55 sm:bottom-5 sm:right-5 sm:max-w-[28rem] sm:rounded-2xl">
        {open && (
          <>
            <header className="flex items-center gap-3 bg-slate-950 px-4 py-3 text-white">
              <span className={`rounded-full ring-2 ring-primary-light/60 ${voice.speaking || voice.listening ? 'motion-safe:animate-pulse' : ''}`}>
                <Image src="/ask-roalla-avatar.webp" alt="" width={58} height={58} className="rounded-full object-cover" />
              </span>
              <div className="min-w-0 flex-1">
                <h2 id="ask-roalla-title" className="font-serif text-xl font-bold text-white">{c.title}</h2>
                <p className="text-sm text-slate-300">{c.identity}</p>
              </div>
              <button type="button" aria-label={c.close} autoFocus onClick={() => dialog.current?.close()}
                className="flex h-11 w-11 items-center justify-center rounded-lg text-white hover:bg-white/15">
                <X className="h-5 w-5" aria-hidden />
              </button>
            </header>
            <div className="space-y-3 p-4">
              <div className="flex flex-wrap gap-2">
                {([['guide', c.explore], ['demo', c.demo]] as const).map(([value, label]) => (
                  <button key={value} type="button" aria-pressed={mode === value}
                    className={`${pill} aria-pressed:border-primary-dark aria-pressed:bg-primary/10`}
                    onClick={() => { if (mode !== value) switchMode(value) }}>
                    {label}
                  </button>
                ))}
              </div>
              {mode === 'demo' && <p className="text-xs leading-5 text-slate-700">{c.demoIntro}</p>}
              <div role="log" aria-label={c.title} className="max-h-[28dvh] space-y-2 overflow-y-auto text-sm leading-6">
                {messages.map(({ role, text }, index) => (
                  <p key={index} className={`break-words rounded-xl px-3 py-2 ${role === 'guide' ? 'mr-4 bg-slate-100' : 'ml-4 bg-primary/10'}`}>
                    <span className="sr-only">{role === 'guide' ? c.title : c.you}: </span>{text}
                  </p>
                ))}
                <div ref={latest} />
              </div>
              {busy && <p role="status" className="text-sm text-slate-700">{c.thinking}</p>}
              {clarifying && (
                <div className="flex flex-wrap gap-2">
                  <button type="button" className={pill} onClick={() => void send(c.promptCalls, 'calls')}>{c.promptCalls}</button>
                  <button type="button" className={pill} onClick={() => void send(c.promptAutomation, 'automation')}>{c.promptAutomation}</button>
                </div>
              )}
              {mode === 'guide' && showStarters && (
                <div className="flex flex-wrap gap-2">
                  {c.starters.map((prompt) => <button key={prompt} type="button" className={pill} onClick={() => void send(prompt)}>{prompt}</button>)}
                </div>
              )}
              {recommended && (
                <Link href={guideRoutes[recommended].href}
                  onClick={() => trackAnalyticsEvent('ask_roalla_resource_clicked', { placement, language, route: recommended })}
                  className="inline-flex min-h-11 items-center gap-2 text-sm font-bold text-primary-dark underline underline-offset-4">
                  {guideRoutes[recommended][language][0]}<ArrowRight className="h-4 w-4 shrink-0" aria-hidden />
                </Link>
              )}
              {step && <button type="button" className={pill} onClick={() => void send(step.sample)}>{c.useSample}</button>}
              {complete && (
                <section className="rounded-xl border border-primary/30 bg-primary/5 p-3">
                  <h3 className="font-bold">{c.summary}</h3>
                  <dl className="mt-2 space-y-2 break-words text-sm">
                    {steps.map(({ field }, i) => <div key={field}><dt className="font-semibold">{field}</dt><dd>{answers[i]}</dd></div>)}
                    <div><dt className="font-semibold">{c.nextAction}</dt><dd>{c.review}</dd></div>
                  </dl>
                  <button type="button" className="mt-2 min-h-11 text-sm font-semibold text-primary-dark underline" onClick={() => switchMode('demo')}>{c.restart}</button>
                </section>
              )}
              {!complete && (
                <form onSubmit={submit} className="flex items-end gap-2">
                  <label className="min-w-0 flex-1 text-sm font-semibold">
                    {c.field}
                    <input ref={input} value={draft} maxLength={guideInputLimit} onChange={(event) => setDraft(event.target.value)}
                      className="mt-1 block min-h-11 w-full rounded-lg border border-slate-400 px-3 text-base font-normal" />
                  </label>
                  <button className={control} type="submit" aria-label={c.send} disabled={!draft.trim() || busy}><ArrowRight className="h-4 w-4" aria-hidden /></button>
                </form>
              )}
              <div className="flex flex-wrap gap-2">
                {!complete && voice.canListen && <button type="button" className={control} onClick={useMicrophone} disabled={busy}>
                  {voice.listening ? <MicOff className="h-4 w-4" aria-hidden /> : <Mic className="h-4 w-4" aria-hidden />}
                  {voice.listening ? c.stopListening : c.voice}
                </button>}
                {voice.canSpeak && <button type="button" className={control} onClick={() => {
                  if (voice.speaking) { spokenReplies.current = false; voice.stopSpeaking() }
                  else voice.speak(lastReply)
                }}>
                  {voice.speaking ? <VolumeX className="h-4 w-4" aria-hidden /> : <Volume2 className="h-4 w-4" aria-hidden />}
                  {voice.speaking ? c.stopSpeaking : c.listen}
                </button>}
                <button type="button" aria-expanded={handoff} className={control} onClick={() => setHandoff((current) => !current)}>{c.contact}</button>
              </div>
              {(voice.listening || voiceStatus) && <p role="status" className="text-sm text-slate-700">{voice.listening ? c.listening : voiceStatus}</p>}
              {handoff && <div className="rounded-xl bg-slate-100 p-3 text-sm">
                <p className="font-semibold">{c.handoff}</p><p className="mt-1">{goal}</p>
                <p className="mt-1 text-xs text-slate-700">{c.handoffNote}</p>
                <Link href={{ pathname: '/contact', query: { goal, intent: 'unsure', quick: 'outcome', from_page: placement === 'home' ? '/' : '/ai-employee', conversion_source: 'ask_roalla', campaign: 'ask-roalla' } }}
                  onClick={() => trackAnalyticsEvent('ask_roalla_contact_clicked', { placement, language, mode })}
                  className="mt-2 inline-flex min-h-11 items-center font-bold text-primary-dark underline">{c.contact}<ArrowRight className="ml-2 h-4 w-4" aria-hidden /></Link>
              </div>}
              <p className="text-xs leading-5 text-slate-600">
                {mode === 'guide' && <>{c.privacy} {gatewayEnabled && c.gatewayPrivacy}{' '}</>}
                {voice.canListen ? c.voicePrivacy : c.voiceUnavailable}{' '}
                <Link href="/privacy" className="font-semibold underline">{language === 'fr' ? 'Confidentialité' : 'Privacy'}</Link>
              </p>
            </div>
          </>
        )}
      </dialog>
    </>
  )
}
