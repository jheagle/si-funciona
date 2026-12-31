import kabobCase from './kabobCase'

describe('kabobCase', () => {
  test('will convert snake_case to kabob-case', () => {
    expect(kabobCase('background_color')).toBe('background-color')
  })
  test('will convert camelCase to kabob-case', () => {
    expect(kabobCase('backgroundColor')).toBe('background-color')
  })
  test('will convert Title Case to kabob-case', () => {
    expect(kabobCase('Background Color')).toBe('background-color')
  })

  test('splits an acronym from the word after it (parseJSONResponse)', () => {
    expect(kabobCase('parseJSONResponse')).toBe('parse-json-response')
  })

  test.each(['', '   ', '--__'])('gives an empty string when there are no words: "%s"', input => {
    expect(kabobCase(input)).toBe('')
  })

  test('keeps accented letters', () => {
    expect(kabobCase('Élan naïveIdea')).toBe('élan-naïve-idea')
  })
})
