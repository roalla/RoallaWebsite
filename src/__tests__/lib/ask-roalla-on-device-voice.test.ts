import { cleanTranscript, hasSpeechEnergy, speechLevel } from '@/lib/ask-roalla-on-device-voice'
import { pickPreferredVoice } from '@/components/ask-roalla/useGuideVoice'

const mockVoice = (name: string, lang: string) => ({ name, lang }) as SpeechSynthesisVoice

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

describe('pickPreferredVoice', () => {
  it('prefers natural female voices over default male voices for en-CA', () => {
    const voices = [
      mockVoice('Microsoft David - English (United States)', 'en-US'),
      mockVoice('Microsoft Zira - English (United States)', 'en-US'),
      mockVoice('Microsoft Liam Online (Natural) - English (Canada)', 'en-CA'),
      mockVoice('Microsoft Clara Online (Natural) - English (Canada)', 'en-CA'),
    ]
    expect(pickPreferredVoice(voices, 'en-CA')?.name).toBe('Microsoft Clara Online (Natural) - English (Canada)')
  })

  it('falls back to a local female voice when no natural voice is available', () => {
    const voices = [
      mockVoice('Microsoft David Desktop', 'en-US'),
      mockVoice('Microsoft Zira Desktop', 'en-US'),
    ]
    expect(pickPreferredVoice(voices, 'en-CA')?.name).toBe('Microsoft Zira Desktop')
  })

  it('prefers natural female French-Canadian voices for fr-CA', () => {
    const voices = [
      mockVoice('Microsoft Antoine Online (Natural) - French (Canada)', 'fr-CA'),
      mockVoice('Microsoft Sylvie Online (Natural) - French (Canada)', 'fr-CA'),
      mockVoice('Microsoft Paul - French (France)', 'fr-FR'),
    ]
    expect(pickPreferredVoice(voices, 'fr-CA')?.name).toBe('Microsoft Sylvie Online (Natural) - French (Canada)')
  })
})
