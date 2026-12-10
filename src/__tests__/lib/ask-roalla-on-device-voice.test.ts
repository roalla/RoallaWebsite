import { cleanTranscript, hasSpeechEnergy, speechLevel } from '@/lib/ask-roalla-on-device-voice'

describe('on-device voice helpers', () => {
  it('treats silence and room noise as no speech', () => {
    expect(hasSpeechEnergy(new Float32Array(0))).toBe(false)
    expect(hasSpeechEnergy(new Float32Array(16000).fill(0))).toBe(false)
    expect(hasSpeechEnergy(new Float32Array(16000).fill(0.002))).toBe(false)
  })

  it('accepts a clip with clear speech energy', () => {
    const speech = new Float32Array(16000).map((_, i) => 0.2 * Math.sin(i / 10))
    expect(speechLevel(speech)).toBeGreaterThan(0.05)
    expect(hasSpeechEnergy(speech)).toBe(true)
  })

  it('removes Whisper non-speech tags and tidies whitespace', () => {
    expect(cleanTranscript('  [BLANK_AUDIO]  We miss   calls. ')).toBe('We miss calls.')
    expect(cleanTranscript('[Music]')).toBe('')
    expect(cleanTranscript('Nous avons des appels manqués.')).toBe('Nous avons des appels manqués.')
  })
})
