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

export default function useGuideVoice(language: string) {
  const recognition = useRef<Recognition | null>(null)
  const utterance = useRef<SpeechSynthesisUtterance | null>(null)
  const [canListen, setCanListen] = useState(false)
  const [canSpeak, setCanSpeak] = useState(false)
  const [listening, setListening] = useState(false)
  const [speaking, setSpeaking] = useState(false)

  useEffect(() => {
    setCanListen(Boolean(getRecognition()))
    setCanSpeak('speechSynthesis' in window)
    return () => {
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
    if (!canSpeak || !text) return
    stopListening()
    stopSpeaking()
    const response = new SpeechSynthesisUtterance(text)
    response.lang = language
    const voices = window.speechSynthesis.getVoices()
    response.voice = voices.find((item) => item.lang === language) ??
      voices.find((item) => item.lang.toLowerCase().startsWith(language.slice(0, 2).toLowerCase())) ??
      null
    response.onend = response.onerror = () => {
      if (utterance.current !== response) return
      utterance.current = null
      setSpeaking(false)
    }
    utterance.current = response
    setSpeaking(true)
    window.speechSynthesis.speak(response)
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
