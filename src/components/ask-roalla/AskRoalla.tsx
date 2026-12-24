'use client'

import { useEffect, useRef, useState, type FormEvent } from 'react'
import Image from 'next/image'
import { ArrowRight, Mic, MicOff, Volume2, VolumeX, X } from 'lucide-react'
import { Link, type AppHref } from '@/i18n/navigation'
import { trackAnalyticsEvent } from '@/lib/analytics'
import { ASK_ROALLA_TOGGLE_EVENT } from '@/lib/ask-roalla-events'
import {
  demoSteps, guideInputLimit, guideRoutes, isGuideRoute,
  type GuideLanguage, type GuideRoute,
} from '@/lib/ask-roalla'
import {
  demoPriority, emptyGuideContext, guideResponse,
  isGuideSource, matchGuideTurn, type GuideSourceId,
} from '@/lib/ask-roalla-knowledge'
import { seedAskRoallaPublished } from '@/lib/ask-roalla-seed'
import type { AskRoallaPublishedKnowledge } from '@/lib/ask-roalla-types'
import { guideSummaryLimit, storeGuideHandoff } from '@/lib/ask-roalla-handoff'
import type { OnDeviceLanguage } from '@/lib/ask-roalla-on-device-voice'
import useGuideVoice, { type VoiceErrorCode } from './useGuideVoice'
import useOnDeviceVoice from './useOnDeviceVoice'

const copy = {
  en: {
    title: 'Ask ROALLA', identity: 'AI website guide', close: 'Close Ask ROALLA',
    intro: 'Tell me what you’d like to improve. I can point you to a relevant ROALLA service or review.',
    explore: 'Find a service', demo: 'Try a service call', field: 'Your message', send: 'Send message',
    voice: 'Speak', stopListening: 'Stop listening', listen: 'Play latest reply', stopSpeaking: 'Stop reply',
    listening: 'Listening…', transcribed: 'Check your transcript, then send it.',
    micError: 'The microphone could not be used. You can still type your reply.',
    micErrors: {
      'not-allowed': 'Microphone permission was blocked. Allow microphone access in your browser settings, or type your reply.',
      'service-not-allowed': 'Speech recognition is blocked by this browser. You can still type your reply.',
      'no-speech': 'No speech was detected. Click Speak and try again, or type your reply.',
      'audio-capture': 'No microphone was found. Check your audio input device, or type your reply.',
      network: 'The browser speech service could not be reached. Check your connection or try Chrome/Edge, or type your reply.',
      'model-unavailable': 'The on-device speech model could not load. Check your connection, or type your reply.',
      unknown: 'The microphone could not be used. You can still type your reply.',
    } satisfies Record<VoiceErrorCode, string>,
    onDeviceVoice: 'Speak on this device',
    micLabel: 'Microphone',
    micDefault: 'System default',
    onDeviceNote: 'Free on-device voice: it uses your system default microphone, and audio is transcribed in this browser without a speech service. The first use downloads a speech model of about 80 MB.',
    modelLoading: (percent: number | null) => percent === null ? 'Preparing the on-device speech model…' : `Downloading the on-device speech model… ${percent}%`,
    transcribing: 'Transcribing on this device…',
    voiceUnavailable: 'Microphone input is unavailable in this browser. You can still type.',
    voicePrivacy: 'Your browser may send audio to its speech service. Review the transcript before sending.',
    privacy: 'Use general business details. Leave out names, account numbers, and confidential information.',
    gatewayPrivacy: 'Unmatched questions may be processed by our AI service for routing and stored without your identity to improve reviewed answers.',
    clarify: 'Which is the bigger issue for your team: answering calls or following up after them?',
    unknown: 'I couldn’t confidently match that to a ROALLA service. Choose a topic below or talk to our team.',
    thinking: 'Checking the best starting point…',
    contact: 'Talk to ROALLA', handoff: 'Review what to share', handoffNote: 'This is the only summary that goes to the inquiry form. You can edit it there.',
    generalGoal: 'I’d like help choosing a starting point with ROALLA.',
    demoGoal: 'I’d like to discuss a service intake and dispatch handoff like the Ask ROALLA demo.',
    demoIntro: 'Play the caller using fictional details or the sample replies. This exercise stays here.',
    useSample: 'Use sample reply', summary: 'Sample dispatcher handoff',
    demoComplete: 'Here’s what the dispatcher would receive. No service request has been sent.',
    nextAction: 'Next action', urgentSample: 'Use urgent sample',
    urgency: {
      urgent: 'Flag for prompt dispatcher review because water is still flowing. The dispatcher confirms availability.',
      routine: 'Queue a routine visit because the water has stopped. The dispatcher confirms availability.',
      review: 'Ask whether water is still flowing before deciding how to queue the request.',
    },
    goalLabel: 'Goal', constraintLabel: 'Constraint', openInquiry: 'Continue to inquiry',
    industryLead: 'Industry context', resetGuide: 'Start over',
    restart: 'Restart demo', you: 'You', promptCalls: 'Answering calls', promptAutomation: 'Following up',
    privacyDetails: 'Privacy and voice notes',
    starters: ['What does ROALLA do?', 'We miss calls', 'Explore an AI Employee'],
  },
  fr: {
    title: 'Demandez à ROALLA', identity: 'Guide IA du site', close: 'Fermer le guide ROALLA',
    intro: 'Dites-moi ce que vous souhaitez améliorer. Je peux vous orienter vers un service ou une revue de ROALLA.',
    explore: 'Trouver un service', demo: 'Simuler un appel de service', field: 'Votre message', send: 'Envoyer le message',
    voice: 'Parler', stopListening: 'Arrêter l’écoute', listen: 'Écouter la dernière réponse', stopSpeaking: 'Arrêter la réponse',
    listening: 'À l’écoute…', transcribed: 'Vérifiez la transcription, puis envoyez-la.',
    micError: 'Le microphone n’a pas pu être utilisé. Vous pouvez saisir votre réponse.',
    micErrors: {
      'not-allowed': 'L’accès au microphone a été bloqué. Autorisez le microphone dans votre navigateur ou saisissez votre réponse.',
      'service-not-allowed': 'La reconnaissance vocale est bloquée par ce navigateur. Vous pouvez saisir votre réponse.',
      'no-speech': 'Aucune voix n’a été détectée. Cliquez sur Parler et réessayez, ou saisissez votre réponse.',
      'audio-capture': 'Aucun microphone n’a été détecté. Vérifiez votre périphérique audio ou saisissez votre réponse.',
      network: 'Le service vocal du navigateur est inaccessible. Vérifiez votre connexion ou saisissez votre réponse.',
      'model-unavailable': 'Le modèle vocal local n’a pas pu se charger. Vérifiez votre connexion ou saisissez votre réponse.',
      unknown: 'Le microphone n’a pas pu être utilisé. Vous pouvez saisir votre réponse.',
    } satisfies Record<VoiceErrorCode, string>,
    onDeviceVoice: 'Parler sur cet appareil',
    micLabel: 'Microphone',
    micDefault: 'Par défaut du système',
    onDeviceNote: 'Voix locale gratuite : elle utilise le microphone par défaut de votre système, et l’audio est transcrit dans ce navigateur sans service vocal. La première utilisation télécharge un modèle vocal d’environ 80 Mo.',
    modelLoading: (percent: number | null) => percent === null ? 'Préparation du modèle vocal local…' : `Téléchargement du modèle vocal local… ${percent} %`,
    transcribing: 'Transcription sur cet appareil…',
    voiceUnavailable: 'Le microphone est indisponible dans ce navigateur. Vous pouvez saisir votre réponse.',
    voicePrivacy: 'Votre navigateur peut transmettre l’audio à son service vocal. Vérifiez la transcription avant l’envoi.',
    privacy: 'Décrivez vos besoins en termes généraux, sans noms, numéros de compte ni renseignements confidentiels.',
    gatewayPrivacy: 'Notre service IA peut traiter les questions non reconnues pour vous orienter et les conserver sans votre identité afin d’améliorer les réponses révisées.',
    clarify: 'Quel est votre principal problème : répondre aux appels ou en assurer le suivi?',
    unknown: 'Je n’ai pas trouvé de service correspondant avec certitude. Choisissez un sujet ci-dessous ou parlez à notre équipe.',
    thinking: 'Recherche du meilleur point de départ…',
    contact: 'Parler à ROALLA', handoff: 'Vérifier le résumé à transmettre', handoffNote: 'Seul ce résumé sera ajouté au formulaire. Vous pourrez le modifier.',
    generalGoal: 'J’aimerais que ROALLA m’aide à trouver un point de départ.',
    demoGoal: 'J’aimerais discuter d’un processus de réception et de répartition comme dans la démonstration ROALLA.',
    demoIntro: 'Jouez le rôle de la personne qui appelle avec des détails fictifs ou les réponses suggérées. L’exercice reste ici.',
    useSample: 'Utiliser la réponse suggérée', summary: 'Exemple de transfert à la répartition',
    demoComplete: 'Voici ce que recevrait la répartition. Aucune demande de service n’a été envoyée.',
    nextAction: 'Prochaine action', urgentSample: 'Utiliser un exemple urgent',
    urgency: {
      urgent: 'Signaler la demande à la répartition pour un examen rapide, car l’eau coule encore. La disponibilité reste à confirmer.',
      routine: 'Prévoir une visite standard, car l’eau ne coule plus. La disponibilité reste à confirmer.',
      review: 'Vérifier si l’eau coule toujours avant de décider comment traiter la demande.',
    },
    goalLabel: 'Objectif', constraintLabel: 'Contrainte', openInquiry: 'Ouvrir le formulaire',
    industryLead: 'Contexte sectoriel', resetGuide: 'Recommencer',
    restart: 'Recommencer la démonstration', you: 'Vous', promptCalls: 'Répondre aux appels', promptAutomation: 'Faire le suivi',
    privacyDetails: 'Confidentialité et notes vocales',
    starters: ['Que fait ROALLA?', 'Nous avons des appels manqués', 'Explorer un employé IA'],
  },
} as const

type Message = { role: 'guide' | 'visitor'; text: string }
type Mode = 'guide' | 'demo'
const pill = 'min-h-11 rounded-full border border-slate-300 px-3 py-2 text-sm font-semibold text-slate-800 hover:border-primary hover:bg-slate-50'
const iconBtn = 'inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-slate-300 text-slate-900 hover:bg-slate-50 disabled:opacity-50'
const textAction = 'min-h-11 text-sm font-semibold text-primary-dark underline underline-offset-4 disabled:opacity-50'

export default function AskRoalla({ language, pagePath, gatewayEnabled }: {
  language: GuideLanguage
  pagePath: string
  gatewayEnabled: boolean
}) {
  const c = copy[language]
  const placement = pagePath === '/' ? 'home' : pagePath === '/ai-employee' ? 'ai-employee' : 'site'
  const analytics = { placement, page_path: pagePath, language }
  const steps = demoSteps[language]
  const dialog = useRef<HTMLDialogElement>(null)
  const launcher = useRef<HTMLButtonElement>(null)
  const returnFocus = useRef<HTMLElement | null>(null)
  const input = useRef<HTMLInputElement>(null)
  const latest = useRef<HTMLDivElement>(null)
  const pendingRequest = useRef<AbortController | null>(null)
  const spokenReplies = useRef(false)
  const context = useRef(emptyGuideContext)
  const knowledge = useRef<AskRoallaPublishedKnowledge>(seedAskRoallaPublished)
  const voice = useGuideVoice(language === 'fr' ? 'fr-CA' : 'en-CA')
  const onDeviceLanguage: OnDeviceLanguage = language === 'fr' ? 'fr' : 'en'
  const onDevice = useOnDeviceVoice(onDeviceLanguage)
  const [open, setOpen] = useState(false)
  const [mode, setMode] = useState<Mode>('guide')
  const [messages, setMessages] = useState<Message[]>([{ role: 'guide', text: c.intro }])
  const [draft, setDraft] = useState('')
  const [answers, setAnswers] = useState<string[]>([])
  const [recommended, setRecommended] = useState<GuideRoute | null>(null)
  const [sourceId, setSourceId] = useState<GuideSourceId | null>(null)
  const [clarifying, setClarifying] = useState(false)
  const [busy, setBusy] = useState(false)
  const [voiceStatus, setVoiceStatus] = useState('')
  const [handoff, setHandoff] = useState<{ id: string; text: string } | null>(null)
  const [showStarters, setShowStarters] = useState(true)

  const step = mode === 'demo' ? steps[answers.length] : undefined
  const complete = mode === 'demo' && answers.length === steps.length
  const priority = demoPriority(answers[2] ?? '')
  const resource = mode === 'guide' ? guideResponse(sourceId, recommended, language, knowledge.current) : null
  const lastReply = [...messages].reverse().find((entry) => entry.role === 'guide')?.text ?? ''
  const goal = mode === 'demo' ? c.demoGoal : context.current.route
    ? `${c.generalGoal} ${guideRoutes[context.current.route][language][0]}.`
    : c.generalGoal

  useEffect(() => {
    if (open) latest.current?.scrollIntoView({ block: 'nearest' })
  }, [messages, open, busy])
  useEffect(() => () => pendingRequest.current?.abort(), [])
  useEffect(() => {
    if (open) document.documentElement.dataset.askRoallaOpen = ''
    else delete document.documentElement.dataset.askRoallaOpen
    window.dispatchEvent(new CustomEvent(ASK_ROALLA_TOGGLE_EVENT, { detail: open }))
  }, [open])
  useEffect(() => {
    dialog.current?.close()
    setOpen(false)
  }, [pagePath])
  useEffect(() => {
    const controller = new AbortController()
    void fetch('/api/ask-roalla/knowledge', { signal: controller.signal })
      .then((response) => (response.ok ? response.json() : null))
      .then((payload) => {
        if (!payload?.sources || !Array.isArray(payload.sources)) return
        knowledge.current = {
          sources: payload.sources,
          routePhrases: Array.isArray(payload.routePhrases) ? payload.routePhrases : seedAskRoallaPublished.routePhrases,
        }
      })
      .catch(() => {
        // Bundled seed knowledge remains available offline.
      })
    return () => controller.abort()
  }, [])

  function sendReply(text: string) {
    setMessages((current) => [...current, { role: 'guide' as const, text }].slice(-16))
    if (spokenReplies.current) voice.speak(text)
  }

  function switchMode(next: Mode) {
    pendingRequest.current?.abort()
    pendingRequest.current = null
    voice.stopListening()
    onDevice.cancel()
    voice.stopSpeaking()
    setBusy(false)
    setDraft('')
    setVoiceStatus('')
    setAnswers([])
    setRecommended(next === 'guide' ? context.current.route : null)
    setSourceId(next === 'guide' ? context.current.source : null)
    setClarifying(false)
    setHandoff(null)
    setShowStarters(true)
    setMode(next)
    const text = next === 'demo' ? steps[0].question : c.intro
    setMessages([{ role: 'guide', text }])
    if (spokenReplies.current) voice.speak(text)
    if (next === 'demo') trackAnalyticsEvent('ask_roalla_demo_started', analytics)
  }

  function closePanel() {
    pendingRequest.current?.abort()
    pendingRequest.current = null
    voice.stopListening()
    onDevice.cancel()
    voice.stopSpeaking()
    spokenReplies.current = false
    setOpen(false)
    setBusy(false)
    setVoiceStatus('')
    const previousFocus = returnFocus.current
    returnFocus.current = null
    if (previousFocus?.isConnected) previousFocus.focus()
    else launcher.current?.focus()
  }

  function openPanel() {
    if (!dialog.current) return
    if (!dialog.current.open) {
      returnFocus.current = document.activeElement instanceof HTMLElement ? document.activeElement : null
      dialog.current.showModal()
      trackAnalyticsEvent('ask_roalla_opened', analytics)
    }
    setOpen(true)
  }

  useEffect(() => {
    function openDemo() {
      openPanel()
      if (mode !== 'demo') switchMode('demo')
    }

    window.addEventListener('ask-roalla:open-demo', openDemo)
    return () => window.removeEventListener('ask-roalla:open-demo', openDemo)
  })

  async function send(text: string, selected?: GuideRoute) {
    const question = text.trim().slice(0, guideInputLimit)
    if (!question || busy || complete) return
    voice.stopListening()
    onDevice.cancel()
    voice.stopSpeaking()
    setDraft('')
    setVoiceStatus('')
    setHandoff(null)
    setMessages((current) => [...current, { role: 'visitor' as const, text: question }].slice(-16))

    if (mode === 'demo') {
      const next = [...answers, question]
      setAnswers(next)
      const nextStep = steps[next.length]
      const currentPriority = demoPriority(next[2] ?? '')
      sendReply(nextStep?.question ?? `${c.demoComplete} ${c.urgency[currentPriority]}`)
      if (!nextStep) trackAnalyticsEvent('ask_roalla_demo_completed', { ...analytics, priority: currentPriority })
      return
    }

    setShowStarters(false)
    setRecommended(null)
    setSourceId(null)
    const catalog = knowledge.current
    const turn = matchGuideTurn(question, context.current, catalog)
    const match = selected ?? turn.route
    context.current = turn.context
    if (match === 'clarify-calls') {
      setClarifying(true)
      sendReply(c.clarify)
      return
    }
    setClarifying(false)
    let route = match
    let source = selected ? null : turn.source
    let assisted = false
    if (!source && !route && gatewayEnabled) {
      const controller = new AbortController()
      pendingRequest.current = controller
      setBusy(true)
      try {
        const response = await fetch('/api/ask-roalla', {
          method: 'POST', headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ question, route: context.current.route, source: context.current.source, industry: context.current.industry }),
          signal: controller.signal,
        })
        const result = response.ok ? await response.json() : null
        if (isGuideRoute(result?.route)) route = result.route
        if (isGuideSource(result?.source, catalog.sources)) source = result.source
        assisted = Boolean(route || source)
      } catch {
        // The guide still offers curated choices when matching is unavailable.
      }
      if (controller.signal.aborted) return
      pendingRequest.current = null
      setBusy(false)
    }
    const response = guideResponse(source, route, language, catalog)
    if (response) {
      context.current = { ...context.current, route: route ?? context.current.route, source }
      setRecommended(route)
      setSourceId(source)
      const industry = context.current.industry
      const sector = industry && route && !source ? guideResponse(industry, null, language, catalog) : null
      sendReply(sector ? `${response.text}\n\n${c.industryLead}. ${sector.text}` : response.text)
      trackAnalyticsEvent('ask_roalla_recommendation', { ...analytics, route: route ?? '', source: source ?? '', assisted })
    } else {
      setShowStarters(true)
      sendReply(c.unknown)
      trackAnalyticsEvent('ask_roalla_unresolved', analytics)
      void fetch('/api/ask-roalla/miss', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ question, language, pagePath }),
      }).catch(() => {
        // Miss logging is best-effort and must not block the visitor.
      })
    }
  }

  function toggleHandoff() {
    if (handoff) {
      setHandoff(null)
      return
    }
    const { goal: visitorGoal, constraint } = context.current
    const details = mode === 'demo' ? goal : [
      visitorGoal ? `${c.goalLabel}: ${visitorGoal}` : goal,
      constraint && constraint !== visitorGoal ? `${c.constraintLabel}: ${constraint}` : '',
    ].filter(Boolean).join('\n')
    setHandoff({ id: globalThis.crypto?.randomUUID?.() ?? '', text: details.slice(0, guideSummaryLimit) })
  }

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    void send(draft)
  }

  function useMicrophone() {
    if (voice.listening) {
      voice.finishListening()
      return
    }
    setVoiceStatus('')
    spokenReplies.current = true
    voice.listen((text, isFinal) => {
      spokenReplies.current = true
      setDraft(text.slice(0, guideInputLimit))
      if (isFinal) {
        setVoiceStatus('')
        void send(text)
      }
    }, (code, detail) => {
      setVoiceStatus(code === 'unknown' ? `${c.micErrors.unknown} (code: ${detail})` : c.micErrors[code])
    })
  }

  function useOnDeviceMicrophone() {
    if (onDevice.phase === 'recording') {
      onDevice.stop()
      return
    }
    if (onDevice.phase !== 'idle') return
    voice.stopListening()
    voice.stopSpeaking()
    setVoiceStatus('')
    spokenReplies.current = true
    void onDevice.start((text) => {
      setDraft(text.slice(0, guideInputLimit))
      setVoiceStatus('')
      void send(text)
    }, (code, detail) => setVoiceStatus(
      code === 'unknown' ? `${c.micErrors.unknown} (code: ${detail})` : c.micErrors[code],
    ))
  }

  // Prefer free on-device speech when supported so we always use the system default
  // microphone and work across browsers; fall back to Web Speech otherwise.
  const useOnDevice = onDevice.supported
  const showOnDevice = useOnDevice && !complete
  const chatting = messages.some((entry) => entry.role === 'visitor')
  const onDeviceStatus = onDevice.phase === 'recording'
    ? c.listening
    : onDevice.phase === 'transcribing'
      ? (onDevice.modelPercent !== null && onDevice.modelPercent < 100 ? c.modelLoading(onDevice.modelPercent) : c.transcribing)
      : ''
  const privacyBody = (
    <>
      {mode === 'guide' && <>{c.privacy} {gatewayEnabled && c.gatewayPrivacy}{' '}</>}
      {voice.canListen || onDevice.supported ? c.voicePrivacy : c.voiceUnavailable}{' '}
      {showOnDevice && <>{c.onDeviceNote}{' '}</>}
      <Link href="/privacy" onClick={() => dialog.current?.close()} className="font-semibold underline">{language === 'fr' ? 'Confidentialité' : 'Privacy'}</Link>
    </>
  )

  return (
    <>
      <button ref={launcher} type="button" aria-haspopup="dialog" aria-label={c.title}
        onClick={openPanel}
        className="fixed bottom-3 right-3 z-30 flex min-h-12 min-w-12 items-center justify-center gap-2 rounded-full border border-white/20 bg-slate-950 p-1.5 sm:bottom-24 sm:pr-4 text-sm font-bold text-white shadow-lg transition-colors hover:bg-slate-800 sm:right-6 xl:bottom-6">
        <Image src="/ask-roalla-avatar.webp" alt="" width={34} height={34} className="rounded-full object-cover" />
        {c.title}
      </button>
      <dialog ref={dialog} aria-labelledby="ask-roalla-title" onClose={closePanel}
        className="fixed bottom-0 left-auto right-0 top-auto m-0 max-h-[94dvh] w-full max-w-none overflow-hidden rounded-t-2xl border border-slate-200 bg-white p-0 text-slate-950 shadow-2xl backdrop:bg-slate-950/55 open:flex open:h-[min(94dvh,40rem)] open:flex-col sm:bottom-5 sm:right-5 sm:max-w-[28rem] sm:rounded-2xl sm:open:h-[min(85dvh,36rem)]">
          <>
            <header className="flex shrink-0 items-center gap-3 bg-slate-950 px-4 py-3 text-white">
              <span className={`rounded-full ring-2 ring-primary-light/60 ${voice.speaking || voice.listening || onDevice.phase === 'recording' ? 'motion-safe:animate-pulse' : ''}`}>
                <Image src="/ask-roalla-avatar.webp" alt="" width={chatting ? 40 : 58} height={chatting ? 40 : 58} className="rounded-full object-cover" />
              </span>
              <div className="min-w-0 flex-1">
                <h2 id="ask-roalla-title" className={`font-serif font-bold text-white ${chatting ? 'text-lg' : 'text-xl'}`}>{c.title}</h2>
                <p className="text-sm text-slate-300">{c.identity}</p>
              </div>
              <button type="button" aria-label={c.close} autoFocus={open} onClick={() => dialog.current?.close()}
                className="flex h-11 w-11 items-center justify-center rounded-lg text-white hover:bg-white/15">
                <X className="h-5 w-5" aria-hidden />
              </button>
            </header>

            <div className="flex min-h-0 flex-1 flex-col">
              {!chatting && (
                <div className="shrink-0 space-y-2 border-b border-slate-100 px-4 pt-3">
                  <div className="flex flex-wrap gap-2">
                    {([['guide', c.explore], ['demo', c.demo]] as const).map(([value, label]) => (
                      <button key={value} type="button" aria-pressed={mode === value}
                        className={`${pill} aria-pressed:border-primary-dark aria-pressed:bg-primary/10`}
                        onClick={() => { if (mode !== value) switchMode(value) }}>
                        {label}
                      </button>
                    ))}
                  </div>
                  {mode === 'demo' && <p className="pb-2 text-xs leading-5 text-slate-700">{c.demoIntro}</p>}
                </div>
              )}

              <div
                role="log"
                aria-label={c.title}
                aria-live="polite"
                className="min-h-0 flex-1 space-y-3 overflow-y-auto px-4 py-3 text-sm leading-6"
              >
                {messages.map(({ role, text }, index) => {
                  const guide = role === 'guide'
                  const showAvatar = guide && (index === 0 || messages[index - 1]?.role !== 'guide')
                  return (
                    <div key={index} className={`flex ${guide ? 'justify-start' : 'justify-end'}`}>
                      {guide && (
                        <span className={`mr-2 mt-1 shrink-0 ${showAvatar ? 'opacity-100' : 'opacity-0'}`} aria-hidden>
                          <Image src="/ask-roalla-avatar.webp" alt="" width={28} height={28} className="rounded-full object-cover" />
                        </span>
                      )}
                      <p className={`max-w-[85%] whitespace-pre-line break-words px-3.5 py-2.5 ${
                        guide
                          ? 'rounded-2xl rounded-bl-md bg-slate-100 text-slate-900'
                          : 'rounded-2xl rounded-br-md bg-primary text-white'
                      }`}>
                        <span className="sr-only">{guide ? c.title : c.you}: </span>{text}
                      </p>
                    </div>
                  )
                })}
                {busy && (
                  <div className="flex justify-start" role="status" aria-label={c.thinking}>
                    <span className="mr-2 mt-1 shrink-0" aria-hidden>
                      <Image src="/ask-roalla-avatar.webp" alt="" width={28} height={28} className="rounded-full object-cover" />
                    </span>
                    <div className="flex items-center gap-1 rounded-2xl rounded-bl-md bg-slate-100 px-4 py-3">
                      <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-slate-400 motion-safe:[animation-delay:0ms]" />
                      <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-slate-400 motion-safe:[animation-delay:150ms]" />
                      <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-slate-400 motion-safe:[animation-delay:300ms]" />
                      <span className="sr-only">{c.thinking}</span>
                    </div>
                  </div>
                )}
                {resource && (
                  <div className="flex justify-start pl-10">
                    <Link href={resource.href as AppHref}
                      onClick={() => {
                        trackAnalyticsEvent('ask_roalla_resource_clicked', { ...analytics, route: recommended ?? '', source: sourceId ?? '' })
                        dialog.current?.close()
                      }}
                      className="inline-flex min-h-11 items-center gap-2 text-sm font-bold text-primary-dark underline underline-offset-4">
                      {resource.sourceLabel}<ArrowRight className="h-4 w-4 shrink-0" aria-hidden />
                    </Link>
                  </div>
                )}
                {complete && (
                  <section className="rounded-xl border border-primary/30 bg-primary/5 p-3">
                    <h3 className="font-bold">{c.summary}</h3>
                    <dl className="mt-2 space-y-2 break-words text-sm">
                      {steps.map(({ field }, i) => <div key={field}><dt className="font-semibold">{field}</dt><dd>{answers[i]}</dd></div>)}
                      <div><dt className="font-semibold">{c.nextAction}</dt><dd>{c.urgency[priority]}</dd></div>
                    </dl>
                    <button type="button" className="mt-2 min-h-11 text-sm font-semibold text-primary-dark underline" onClick={() => switchMode('demo')}>{c.restart}</button>
                  </section>
                )}
                <div ref={latest} />
              </div>

              <div className="shrink-0 space-y-2 border-t border-slate-100 bg-white px-4 py-3">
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
                {step && (
                  <div className="flex flex-wrap gap-2">
                    <button type="button" className={pill} onClick={() => void send(step.sample)}>{c.useSample}</button>
                    {answers.length === 2 && (
                      <button type="button" className={pill} onClick={() => void send(language === 'fr' ? 'L’eau coule toujours.' : 'Water is still flowing.')}>{c.urgentSample}</button>
                    )}
                  </div>
                )}

                {!complete && (
                  <form onSubmit={submit} className="flex items-end gap-2">
                    <input
                      ref={input}
                      value={draft}
                      maxLength={guideInputLimit}
                      onChange={(event) => setDraft(event.target.value)}
                      aria-label={c.field}
                      placeholder={c.field}
                      className="block min-h-11 min-w-0 flex-1 rounded-full border border-slate-300 bg-slate-50 px-4 text-base font-normal text-slate-950 placeholder:text-slate-500 focus:border-primary focus:bg-white focus:outline-none focus:ring-2 focus:ring-primary/30"
                    />
                    <button className={`${iconBtn} border-primary bg-primary text-white hover:bg-primary-dark`} type="submit" aria-label={c.send} disabled={!draft.trim() || busy}>
                      <ArrowRight className="h-4 w-4" aria-hidden />
                    </button>
                  </form>
                )}

                <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
                  {showOnDevice && (
                    <button type="button" className={iconBtn} onClick={useOnDeviceMicrophone}
                      aria-label={onDevice.phase === 'recording' ? c.stopListening : c.voice}
                      title={onDevice.phase === 'recording' ? c.stopListening : c.voice}
                      disabled={busy || onDevice.phase === 'transcribing'}>
                      {onDevice.phase === 'recording' ? <MicOff className="h-4 w-4" aria-hidden /> : <Mic className="h-4 w-4" aria-hidden />}
                      <span className="sr-only">{onDevice.phase === 'recording' ? c.stopListening : c.voice}</span>
                    </button>
                  )}
                  {!complete && !useOnDevice && voice.canListen && (
                    <button type="button" className={iconBtn} onClick={useMicrophone} disabled={busy}
                      aria-label={voice.listening ? c.stopListening : c.voice}
                      title={voice.listening ? c.stopListening : c.voice}>
                      {voice.listening ? <MicOff className="h-4 w-4" aria-hidden /> : <Mic className="h-4 w-4" aria-hidden />}
                      <span className="sr-only">{voice.listening ? c.stopListening : c.voice}</span>
                    </button>
                  )}
                  {voice.canSpeak && (
                    <button type="button" className={iconBtn} onClick={() => {
                      if (voice.speaking) { spokenReplies.current = false; voice.stopSpeaking() }
                      else voice.speak(lastReply)
                    }}
                      aria-label={voice.speaking ? c.stopSpeaking : c.listen}
                      title={voice.speaking ? c.stopSpeaking : c.listen}>
                      {voice.speaking ? <VolumeX className="h-4 w-4" aria-hidden /> : <Volume2 className="h-4 w-4" aria-hidden />}
                      <span className="sr-only">{voice.speaking ? c.stopSpeaking : c.listen}</span>
                    </button>
                  )}
                  <button type="button" aria-expanded={Boolean(handoff)} className={textAction} onClick={toggleHandoff}>{c.contact}</button>
                  {mode === 'guide' && chatting && (
                    <button type="button" className={textAction} onClick={() => {
                      context.current = emptyGuideContext
                      switchMode('guide')
                    }}>{c.resetGuide}</button>
                  )}
                  {chatting && (
                    <button
                      type="button"
                      className={textAction}
                      onClick={() => switchMode(mode === 'guide' ? 'demo' : 'guide')}
                    >
                      {mode === 'guide' ? c.demo : c.explore}
                    </button>
                  )}
                </div>

                {showOnDevice && onDevice.devices.length > 1 && (
                  <details className="text-xs text-slate-700">
                    <summary className="cursor-pointer font-semibold">{c.micLabel}</summary>
                    <label className="mt-2 flex items-center gap-2 font-semibold">
                      <span className="sr-only">{c.micLabel}</span>
                      <select
                        value={onDevice.selectedDeviceId}
                        onChange={(event) => onDevice.selectDevice(event.target.value)}
                        disabled={onDevice.phase !== 'idle'}
                        className="min-h-9 min-w-0 flex-1 rounded-lg border border-slate-300 bg-white px-2 text-xs font-normal text-slate-900"
                      >
                        <option value="">{c.micDefault}</option>
                        {onDevice.devices.map((device) => (
                          <option key={device.deviceId} value={device.deviceId}>{device.label}</option>
                        ))}
                      </select>
                    </label>
                  </details>
                )}

                {(voice.listening || onDeviceStatus || voiceStatus) && (
                  <p role="status" className="text-sm text-slate-700">{voice.listening ? c.listening : onDeviceStatus || voiceStatus}</p>
                )}

                {handoff && (
                  <div className="rounded-xl bg-slate-100 p-3 text-sm">
                    <label className="block font-semibold">{c.handoff}
                      <textarea rows={3} maxLength={guideSummaryLimit} value={handoff.text}
                        onChange={(event) => setHandoff({ ...handoff, text: event.target.value })}
                        className="mt-1 block w-full rounded-lg border border-slate-400 px-3 py-2 text-base font-normal" />
                    </label>
                    <p className="mt-1 text-xs text-slate-700">{c.handoffNote}</p>
                    <Link href={{ pathname: '/contact', query: { goal, handoff: handoff.id, intent: 'unsure', quick: 'outcome', from_page: pagePath, conversion_source: 'ask_roalla', campaign: 'ask-roalla' } }}
                      onClick={() => {
                        storeGuideHandoff(handoff.id, handoff.text)
                        trackAnalyticsEvent('ask_roalla_contact_clicked', { ...analytics, mode })
                        dialog.current?.close()
                      }}
                      className="mt-2 inline-flex min-h-11 items-center font-bold text-primary-dark underline">{c.openInquiry}<ArrowRight className="ml-2 h-4 w-4" aria-hidden /></Link>
                  </div>
                )}

                {chatting ? (
                  <details className="text-xs leading-5 text-slate-600">
                    <summary className="cursor-pointer font-semibold text-slate-700">{c.privacyDetails}</summary>
                    <p className="mt-2">{privacyBody}</p>
                  </details>
                ) : (
                  <p className="text-xs leading-5 text-slate-600">{privacyBody}</p>
                )}
              </div>
            </div>
          </>
      </dialog>
    </>
  )
}
