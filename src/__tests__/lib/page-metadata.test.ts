import { fitSearchDescription, fitSearchTitle } from '@/lib/page-metadata'

describe('fitSearchTitle', () => {
  it('keeps short titles and normalizes the brand suffix', () => {
    expect(fitSearchTitle('Retail technology | Roalla')).toBe('Retail technology | ROALLA')
  })

  it('drops the brand suffix when the title is too long for search results', () => {
    const title = 'Technologie pour les entreprises de transport et de logistique | Roalla'
    expect(fitSearchTitle(title)).toBe('Technologie pour les entreprises de transport et de logistique')
  })
})

describe('fitSearchDescription', () => {
  it('keeps descriptions that already fit', () => {
    expect(fitSearchDescription('Short and clear.')).toBe('Short and clear.')
  })

  it('ends on the last full sentence that fits', () => {
    const first = 'ROALLA builds websites, AI agents and automation for Canadian organizations of every size.'
    const result = fitSearchDescription(`${first} ${'Each engagement starts with a short fit call and a written plan '.repeat(3)}`)
    expect(result).toBe(first)
  })

  it('falls back to a whole-word cut with an ellipsis', () => {
    const result = fitSearchDescription('word '.repeat(60))
    expect(result.length).toBeLessThanOrEqual(160)
    expect(result.endsWith('word…')).toBe(true)
  })
})
