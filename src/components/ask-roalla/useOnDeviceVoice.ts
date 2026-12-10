'use client'

import { useEffect, useRef, useState } from 'react'
import {
  hasSpeechEnergy,
  listAudioInputs,
  loadOnDeviceTranscriber,
  onDeviceVoiceSupported,
  OnDeviceVoiceError,
  startOnDeviceRecording,
  transcribeOnDevice,
  type AudioInputDevice,
  type OnDeviceLanguage,
  type OnDeviceRecording,
} from '@/lib/ask-roalla-on-device-voice'
import type { VoiceErrorCode } from './useGuideVoice'

const MIC_STORAGE_KEY = 'ask_roalla_mic_id'

export type OnDevicePhase = 'idle' | 'recording' | 'transcribing'

type Handlers = {
  onText: (text: string) => void
  onError: (code: VoiceErrorCode, detail: string) => void
}

/**
 * Free fallback voice input that records from the system default microphone and
 * transcribes on the device. Used when browser speech recognition is missing or
 * picks the wrong microphone.
 */
export default function useOnDeviceVoice(language: OnDeviceLanguage) {
  const [supported, setSupported] = useState(false)
  const [phase, setPhase] = useState<OnDevicePhase>('idle')
  const [modelPercent, setModelPercent] = useState<number | null>(null)
  const [devices, setDevices] = useState<AudioInputDevice[]>([])
  const [selectedDeviceId, setSelectedDeviceId] = useState<string>('')
  const recording = useRef<OnDeviceRecording | null>(null)
  const handlers = useRef<Handlers | null>(null)
  const session = useRef(0)

  async function refreshDevices() {
    const found = await listAudioInputs()
    setDevices(found)
  }

  function selectDevice(deviceId: string) {
    setSelectedDeviceId(deviceId)
    try {
      if (deviceId) window.localStorage.setItem(MIC_STORAGE_KEY, deviceId)
      else window.localStorage.removeItem(MIC_STORAGE_KEY)
    } catch {
      // Storage may be unavailable in private browsing.
    }
  }

  useEffect(() => {
    const ok = onDeviceVoiceSupported()
    setSupported(ok)
    if (ok) {
      try {
        const saved = window.localStorage.getItem(MIC_STORAGE_KEY)
        if (saved) setSelectedDeviceId(saved)
      } catch {
        // Ignore storage errors.
      }
      void refreshDevices()
    }
    return () => {
      session.current += 1
      recording.current?.cancel()
      recording.current = null
    }
  }, [])

  function cancel() {
    session.current += 1
    recording.current?.cancel()
    recording.current = null
    handlers.current = null
    setPhase('idle')
    setModelPercent(null)
  }

  function fail(code: VoiceErrorCode, detail: string) {
    const active = handlers.current
    handlers.current = null
    setPhase('idle')
    setModelPercent(null)
    active?.onError(code, detail)
  }

  async function start(onText: Handlers['onText'], onError: Handlers['onError']) {
    // handlers is set synchronously, so a second click before the mic opens is ignored.
    if (handlers.current || !supported) return
    const current = ++session.current
    handlers.current = { onText, onError }

    try {
      const active = await startOnDeviceRecording(() => {
        // Reached the time limit: transcribe what was captured.
        void finish(current)
      }, selectedDeviceId || undefined)
      if (current !== session.current) {
        active.cancel()
        return
      }
      recording.current = active
      setPhase('recording')
      void refreshDevices()
      // Start loading the model during recording so the first use is not delayed.
      loadOnDeviceTranscriber((percent) => setModelPercent(percent)).catch(() => {
        // Reported when the recording is transcribed.
      })
    } catch (error) {
      const code = error instanceof OnDeviceVoiceError ? error.code : 'unknown'
      console.warn('[Ask ROALLA on-device voice] could not start recording:', code, error)
      fail(code, code)
    }
  }

  async function finish(expected: number) {
    const active = recording.current
    if (!active || expected !== session.current) return
    recording.current = null
    setPhase('transcribing')
    try {
      const samples = await active.stop()
      if (expected !== session.current) return
      if (!hasSpeechEnergy(samples)) {
        fail('no-speech', 'no-speech')
        return
      }
      const text = await transcribeOnDevice(samples, language, (percent) => setModelPercent(percent))
      if (expected !== session.current) return
      const pending = handlers.current
      handlers.current = null
      setPhase('idle')
      setModelPercent(null)
      if (text) pending?.onText(text)
      else pending?.onError('no-speech', 'no-speech')
    } catch (error) {
      if (expected !== session.current) return
      const code = error instanceof OnDeviceVoiceError ? error.code : 'unknown'
      console.warn('[Ask ROALLA on-device voice] transcription failed:', code, error instanceof OnDeviceVoiceError ? error.detail : error)
      fail(code, code)
    }
  }

  /** Stops recording and transcribes. */
  function stop() {
    void finish(session.current)
  }

  return {
    supported,
    phase,
    modelPercent,
    devices,
    selectedDeviceId,
    selectDevice,
    start,
    stop,
    cancel,
  }
}
