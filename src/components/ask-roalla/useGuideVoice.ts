'use client'

import { useEffect, useRef, useState } from 'react'

export type VoiceErrorCode =
  | 'not-allowed'
  | 'service-not-allowed'
  | 'no-speech'
  | 'audio-capture'
  | 'network'
  | 'model-unavailable'
  | 'unknown'

interface RecognitionResultEvent {
  results: ArrayLike<ArrayLike<{ transcript: string }> & { isFinal?: boolean }>
}

interface Recognition {
  lang: string
  interimResults?: boolean
  onresult: ((event: RecognitionResultEvent) => void) | null
  onerror: ((event?: { error?: string }) => void) | null
  onend: (() => void) | null
  start: () => void
  stop?: () => void
  abort: () => void
}
type RecognitionConstructor = new () => Recognition

const getRecognition = () => {
  const browser = window as Window & {
    SpeechRecognition?: RecognitionConstructor
    webkitSpeechRecognition?: RecognitionConstructor
  }
  return browser.SpeechRecognition ?? browser.webkitSpeechRecognition
}

function toErrorCode(code?: string): VoiceErrorCode {
  if (
    code === 'not-allowed' ||
    code === 'service-not-allowed' ||
    code === 'no-speech' ||
    code === 'audio-capture' ||
    code === 'network'
  ) {
    return code
  }
  return 'unknown'
}

function languageFallbacks(language: string): string[] {
  const base = language.slice(0, 2).toLowerCase()
  const regionFallback = base === 'fr' ? 'fr-FR' : base === 'en' ? 'en-US' : null
  const candidates = [language, regionFallback, base, ''].filter((v): v is string => v !== null)
  return Array.from(new Set(candidates))
}

const FEMALE_VOICE_NAMES =
  /\b(clara|aria|jenny|ava|emma|sonia|libby|natasha|michelle|zira|samantha|victoria|karen|moira|tessa|fiona|susan|hazel|linda|heather|sylvie|denise|brigitte|am[eé]lie|audrey|marie|julie|hortense|caroline|l[eé]a|celine|c[eé]line|female|woman)\b/i

const MALE_VOICE_NAMES =
  /\b(david|mark|george|liam|guy|ryan|andrew|brian|christopher|eric|roger|steffan|richard|james|daniel|alex|fred|antoine|jean|henri|paul|thomas|claude|alain|male|man)\b/i

const NATURAL_VOICE_HINT = /\b(natural|neural|online|enhanced|premium|google)\b/i

export function pickPreferredVoice(
  voices: readonly SpeechSynthesisVoice[],
  language: string,
): SpeechSynthesisVoice | null {
  const target = language.toLowerCase()
  const base = target.slice(0, 2)
  const matching = voices.filter((v) => v.lang.toLowerCase().startsWith(base))
  if (matching.length === 0) return null

  const score = (voice: SpeechSynthesisVoice): number => {
    const lang = voice.lang.toLowerCase()
    const name = voice.name
    let points = 0
    if (lang === target) points += 20
    if (NATURAL_VOICE_HINT.test(name)) points += 30
    if (FEMALE_VOICE_NAMES.test(name)) points += 40
    if (MALE_VOICE_NAMES.test(name)) points -= 50
    // Chrome's "Google US English" and "Google français" are female even without a first name.
    if (/^google\b/i.test(name) && !MALE_VOICE_NAMES.test(name)) points += 25
    return points
  }

  return [...matching].sort((a, b) => score(b) - score(a))[0] ?? null
}

export default function useGuideVoice(language: string) {
  const recognition = useRef<Recognition | null>(null)
  const utterance = useRef<SpeechSynthesisUtterance | null>(null)
  const voices = useRef<SpeechSynthesisVoice[]>([])
  const canSpeakRef = useRef(false)
  const [canListen, setCanListen] = useState(false)
  const [canSpeak, setCanSpeak] = useState(false)
  const [listening, setListening] = useState(false)
  const [speaking, setSpeaking] = useState(false)

  useEffect(() => {
    setCanListen(Boolean(getRecognition()))
    const hasSpeech = 'speechSynthesis' in window
    canSpeakRef.current = hasSpeech
    setCanSpeak(hasSpeech)
    if (!hasSpeech) {
      return () => {
        recognition.current?.abort()
      }
    }

    const refreshVoices = () => {
      voices.current = window.speechSynthesis.getVoices()
    }
    refreshVoices()
    // Chrome/Edge often return an empty list until voiceschanged fires.
    window.speechSynthesis.addEventListener?.('voiceschanged', refreshVoices)
    return () => {
      window.speechSynthesis.removeEventListener?.('voiceschanged', refreshVoices)
      recognition.current?.abort()
      if (utterance.current) window.speechSynthesis.cancel()
    }
  }, [])

  function stopSpeaking() {
    if (utterance.current) {
      utterance.current = null
      window.speechSynthesis.cancel()
    }
    setSpeaking(false)
  }

  function stopListening() {
    const active = recognition.current
    recognition.current = null
    active?.abort()
    setListening(false)
  }

  function finishListening() {
    const active = recognition.current
    if (!active) return
    if (typeof active.stop === 'function') {
      active.stop()
      setListening(false)
    } else {
      stopListening()
    }
  }

  function listen(
    onResult: (text: string, isFinal: boolean) => void,
    onError: (code: VoiceErrorCode, detail: string) => void,
  ) {
    const Recognizer = getRecognition()
    if (!Recognizer || recognition.current) return
    stopSpeaking()

    const candidates = languageFallbacks(language)

    const startWith = (index: number) => {
      try {
        const active = new Recognizer()
        recognition.current = active
        const lang = candidates[index] ?? ''
        if (lang) active.lang = lang
        active.interimResults = true
        active.onresult = (event) => {
          if (recognition.current !== active) return
          let transcript = ''
          let isFinal = true
          for (let i = 0; i < event.results.length; i++) {
            const item = event.results[i]
            const chunk = item?.[0]?.transcript
            if (chunk) transcript += chunk
            if (item?.isFinal === false) isFinal = false
          }
          const trimmed = transcript.trim()
          if (trimmed) onResult(trimmed, isFinal)
        }
        active.onerror = (event) => {
          if (recognition.current !== active) return
          if (event?.error === 'aborted') {
            recognition.current = null
            setListening(false)
            return
          }
          if (event?.error === 'language-not-supported' && index + 1 < candidates.length) {
            recognition.current = null
            active.abort()
            startWith(index + 1)
            return
          }
          const reported = event?.error ?? 'unknown'
          console.warn('[Ask ROALLA voice] recognition error:', reported)
          stopListening()
          onError(toErrorCode(reported), reported)
        }
        active.onend = () => {
          if (recognition.current !== active) return
          recognition.current = null
          setListening(false)
        }
        active.start()
        setListening(true)
      } catch (error) {
        if (index + 1 < candidates.length) {
          recognition.current = null
          startWith(index + 1)
          return
        }
        const name = (error as { name?: string } | null)?.name ?? 'unknown'
        console.warn('[Ask ROALLA voice] could not start recognition:', name, error)
        recognition.current = null
        setListening(false)
        onError(name === 'NotAllowedError' ? 'not-allowed' : 'unknown', name)
      }
    }

    startWith(0)
  }

  function speak(text: string) {
    if (!canSpeakRef.current || !text) return
    stopListening()
    stopSpeaking()

    const start = () => {
      if (!voices.current.length) voices.current = window.speechSynthesis.getVoices()
      const response = new SpeechSynthesisUtterance(text)
      response.lang = language
      const preferred = pickPreferredVoice(voices.current, language)
      if (preferred) {
        try {
          response.voice = preferred
        } catch {
          // Some test doubles and browsers reject non-native voice objects.
        }
      }
      // Slightly slower rate makes neural/desktop voices sound less abrupt.
      response.rate = 0.95
      response.pitch = 1.05
      response.onend = response.onerror = () => {
        if (utterance.current !== response) return
        utterance.current = null
        setSpeaking(false)
      }
      utterance.current = response
      setSpeaking(true)
      window.speechSynthesis.speak(response)
    }

    if (!voices.current.length) {
      // Wait briefly for the asynchronous voice list before speaking.
      let started = false
      const begin = () => {
        if (started) return
        started = true
        window.clearTimeout(wait)
        window.speechSynthesis.removeEventListener?.('voiceschanged', onReady)
        voices.current = window.speechSynthesis.getVoices()
        start()
      }
      const wait = window.setTimeout(begin, 150)
      const onReady = () => begin()
      window.speechSynthesis.addEventListener?.('voiceschanged', onReady)
      return
    }
    start()
  }

  return {
    canListen,
    canSpeak,
    listening,
    speaking,
    listen,
    speak,
    stopListening,
    finishListening,
    stopSpeaking,
  }
}
