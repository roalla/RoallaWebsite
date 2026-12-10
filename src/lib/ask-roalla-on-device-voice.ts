/**
 * Free, on-device speech input for Ask ROALLA.
 *
 * Browser speech recognition picks its own microphone and sends audio to the
 * browser vendor. This engine records from the system default microphone and
 * transcribes locally with an open-source Whisper model running in WebAssembly.
 * Nothing is billed per minute, and audio does not leave the visitor's device.
 * The model (about 80 MB) downloads once and is cached by the browser.
 */

export const ON_DEVICE_MODEL_ID = 'Xenova/whisper-base'
export const ON_DEVICE_MAX_SECONDS = 45
const SAMPLE_RATE = 16000
/** Below this RMS level the clip is treated as silence, which Whisper would otherwise hallucinate text for. */
const MIN_SPEECH_RMS = 0.006

export type OnDeviceLanguage = 'en' | 'fr'

export type OnDeviceErrorCode = 'not-allowed' | 'audio-capture' | 'no-speech' | 'model-unavailable' | 'unknown'

export class OnDeviceVoiceError extends Error {
  constructor(readonly code: OnDeviceErrorCode, readonly detail?: unknown) {
    super(code)
    this.name = 'OnDeviceVoiceError'
  }
}

type Transcriber = (
  audio: Float32Array,
  options: Record<string, unknown>,
) => Promise<{ text?: string } | Array<{ text?: string }>>

type TransformersModule = {
  pipeline: (task: string, model: string, options: Record<string, unknown>) => Promise<unknown>
  env: { allowLocalModels: boolean; useBrowserCache?: boolean; backends: { onnx: { wasm?: { wasmPaths?: string; numThreads?: number } } } }
}

let transcriberPromise: Promise<Transcriber> | null = null

/** True when this browser can record audio and run WebAssembly. Firefox and Safari both qualify. */
export function onDeviceVoiceSupported(): boolean {
  if (typeof window === 'undefined' || typeof navigator === 'undefined') return false
  const media = navigator.mediaDevices as MediaDevices | undefined
  return Boolean(
    media?.getUserMedia &&
      typeof MediaRecorder !== 'undefined' &&
      typeof AudioContext !== 'undefined' &&
      typeof WebAssembly !== 'undefined',
  )
}

/** Downloads (once) and initializes the speech model. Safe to call repeatedly. */
export function loadOnDeviceTranscriber(onProgress?: (percent: number) => void): Promise<Transcriber> {
  if (!transcriberPromise) {
    transcriberPromise = (async () => {
      const transformers = (await import('@huggingface/transformers')) as unknown as TransformersModule
      const { env } = transformers
      env.allowLocalModels = false
      env.useBrowserCache = true
      const wasm = env.backends.onnx.wasm
      if (wasm) {
        // Served from public/ort (copied at build time), so no third-party runtime is loaded.
        wasm.wasmPaths = '/ort/'
        wasm.numThreads = 1
      }
      const asr = await transformers.pipeline('automatic-speech-recognition', ON_DEVICE_MODEL_ID, {
        dtype: 'q8',
        device: 'wasm',
        progress_callback: (info: { status?: string; progress?: number }) => {
          if (info.status === 'progress' && typeof info.progress === 'number') {
            onProgress?.(Math.min(100, Math.round(info.progress)))
          }
        },
      })
      return asr as Transcriber
    })().catch((error: unknown) => {
      transcriberPromise = null
      throw new OnDeviceVoiceError('model-unavailable', error)
    })
  }
  return transcriberPromise
}

/** Root-mean-square level of a clip. Used to skip silent recordings. */
export function speechLevel(samples: Float32Array): number {
  if (samples.length === 0) return 0
  let sum = 0
  for (let i = 0; i < samples.length; i++) sum += samples[i] * samples[i]
  return Math.sqrt(sum / samples.length)
}

export function hasSpeechEnergy(samples: Float32Array): boolean {
  return speechLevel(samples) >= MIN_SPEECH_RMS
}

/** Removes Whisper's bracketed non-speech tags such as [BLANK_AUDIO] and collapses whitespace. */
export function cleanTranscript(text: string): string {
  return text
    .replace(/\[[^\]]*\]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim()
}

export type AudioInputDevice = {
  deviceId: string
  label: string
}

export async function listAudioInputs(): Promise<AudioInputDevice[]> {
  if (typeof navigator === 'undefined' || !navigator.mediaDevices?.enumerateDevices) return []
  try {
    const devices = await navigator.mediaDevices.enumerateDevices()
    return devices
      .filter((d) => d.kind === 'audioinput' && d.deviceId)
      .map((d, index) => ({
        deviceId: d.deviceId,
        label: d.label || `Microphone ${index + 1}`,
      }))
  } catch {
    return []
  }
}

async function openMicrophone(deviceId?: string): Promise<MediaStream> {
  if (deviceId) {
    try {
      return await navigator.mediaDevices.getUserMedia({
        audio: { deviceId: { exact: deviceId } },
      })
    } catch (error) {
      const name = (error as { name?: string } | null)?.name
      if (name !== 'OverconstrainedError' && name !== 'NotFoundError') throw error
    }
  }
  try {
    // 'default' asks for the system default input instead of the browser's own pick.
    return await navigator.mediaDevices.getUserMedia({
      audio: { deviceId: { ideal: 'default' } },
    })
  } catch (error) {
    const name = (error as { name?: string } | null)?.name
    if (name === 'OverconstrainedError' || name === 'NotFoundError') {
      return navigator.mediaDevices.getUserMedia({ audio: true })
    }
    throw error
  }
}

export type OnDeviceRecording = {
  /** Stops recording and resolves to 16 kHz mono samples. */
  stop: () => Promise<Float32Array>
  /** Stops recording and discards audio. */
  cancel: () => void
}

/**
 * Starts recording from the system default microphone. The recording stops itself
 * after ON_DEVICE_MAX_SECONDS and calls onMaxLength so the caller can transcribe it.
 */
export async function startOnDeviceRecording(
  onMaxLength?: () => void,
  deviceId?: string,
): Promise<OnDeviceRecording> {
  let stream: MediaStream
  try {
    stream = await openMicrophone(deviceId)
  } catch (error) {
    const name = (error as { name?: string } | null)?.name
    if (name === 'NotAllowedError' || name === 'SecurityError') throw new OnDeviceVoiceError('not-allowed', error)
    if (name === 'NotFoundError') throw new OnDeviceVoiceError('audio-capture', error)
    throw new OnDeviceVoiceError('unknown', error)
  }

  const chunks: Blob[] = []
  const recorder = new MediaRecorder(stream)
  recorder.ondataavailable = (event) => {
    if (event.data.size > 0) chunks.push(event.data)
  }
  const finished = new Promise<Blob>((resolve) => {
    recorder.onstop = () => resolve(new Blob(chunks, { type: recorder.mimeType || 'audio/webm' }))
  })
  recorder.start(250)

  let timer: number | undefined = window.setTimeout(() => {
    timer = undefined
    onMaxLength?.()
  }, ON_DEVICE_MAX_SECONDS * 1000)

  const release = () => {
    if (timer !== undefined) window.clearTimeout(timer)
    timer = undefined
    stream.getTracks().forEach((track) => track.stop())
  }

  return {
    async stop() {
      if (recorder.state !== 'inactive') recorder.stop()
      const blob = await finished
      release()
      return decodeToSamples(blob)
    },
    cancel() {
      if (recorder.state !== 'inactive') recorder.stop()
      release()
    },
  }
}

async function decodeToSamples(blob: Blob): Promise<Float32Array> {
  if (blob.size === 0) return new Float32Array(0)
  const context = new AudioContext({ sampleRate: SAMPLE_RATE })
  try {
    const decoded = await context.decodeAudioData(await blob.arrayBuffer())
    return new Float32Array(decoded.getChannelData(0))
  } finally {
    void context.close()
  }
}

/** Transcribes 16 kHz mono samples. Throws OnDeviceVoiceError when the model cannot load. */
export async function transcribeOnDevice(
  samples: Float32Array,
  language: OnDeviceLanguage,
  onProgress?: (percent: number) => void,
): Promise<string> {
  const transcriber = await loadOnDeviceTranscriber(onProgress)
  const output = await transcriber(samples, {
    language: language === 'fr' ? 'french' : 'english',
    task: 'transcribe',
    chunk_length_s: 30,
  })
  const text = Array.isArray(output) ? output[0]?.text : output.text
  return cleanTranscript(text ?? '')
}
