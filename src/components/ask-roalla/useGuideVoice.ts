'use client'

import { useEffect, useRef, useState } from 'react'

interface Recognition {
  lang: string
  onresult: ((event: { results: ArrayLike<ArrayLike<{ transcript: string }>> }) => void) | null
  onerror: (() => void) | null
  onend: (() => void) | null
  start: () => void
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

  function listen(onResult: (text: string) => void, onError: () => void) {
    const Recognizer = getRecognition()
    if (!Recognizer || recognition.current) return
    stopSpeaking()
    try {
      const active = new Recognizer()
      recognition.current = active
      active.lang = language
      active.onresult = (event) => {
        const text = event.results[0]?.[0]?.transcript
        if (recognition.current === active && text) onResult(text)
      }
      active.onerror = () => {
        if (recognition.current === active) {
          stopListening()
          onError()
        }
      }
      active.onend = () => {
        if (recognition.current !== active) return
        recognition.current = null
        setListening(false)
      }
      active.start()
      setListening(true)
    } catch {
      recognition.current = null
      setListening(false)
      onError()
    }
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

  return { canListen, canSpeak, listening, speaking, listen, speak, stopListening, stopSpeaking }
}
