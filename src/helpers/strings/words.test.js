import words from './words'

describe('words', () => {
  test('finds all grouped strings', () => {
    const results = words('The quick87 red_fox, 123 jumpedOver the lazy-brown DOG')
    expect(results.length).toBe(12)
    expect(results[0]).toBe('The')
    expect(results[1]).toBe('quick')
    expect(results[2]).toBe('87')
    expect(results[3]).toBe('red')
    expect(results[4]).toBe('fox')
    expect(results[5]).toBe('123')
    expect(results[6]).toBe('jumped')
    expect(results[7]).toBe('Over')
    expect(results[8]).toBe('the')
    expect(results[9]).toBe('lazy')
    expect(results[10]).toBe('brown')
    expect(results[11]).toBe('DOG')
  })

  test.each([
    ['parseJSONResponse', ['parse', 'JSON', 'Response']],
    ['XMLHttpRequest', ['XML', 'Http', 'Request']],
    ['getHTTPSUrl', ['get', 'HTTPS', 'Url']],
    ['IOError', ['IO', 'Error']],
    ['userID', ['user', 'ID']],
    ['iPhoneApp', ['i', 'Phone', 'App']],
    ['version2Beta', ['version', '2', 'Beta']],
    ['ABC', ['ABC']],
    ['my-API_key now', ['my', 'API', 'key', 'now']]
  ])('an acronym is a word of its own, also straight before the next word: %s', (input, expected) => {
    expect(words(input)).toEqual(expected)
  })

  test('a plural acronym is ambiguous, as in lodash and change-case: MyAPIs is My / AP / Is', () => {
    expect(words('MyAPIs')).toEqual(['My', 'AP', 'Is'])
  })

  test.each(['', '   ', '--__'])('a blank or separator-only string has no words: "%s"', input => {
    expect(words(input)).toEqual([])
  })

  test.each([
    ['crèmeBrûlée', ['crème', 'Brûlée']],
    ['ÉCOLEPublique', ['ÉCOLE', 'Publique']],
    ['año-nuevo', ['año', 'nuevo']],
    ['Straße_name', ['Straße', 'name']],
    ['ПриветМир', ['Привет', 'Мир']],
    ['日本語 テスト', ['日本語', 'テスト']],
    ['コーヒー', ['コーヒー']],
    ['हिन्दी भाषा', ['हिन्दी', 'भाषा']],
    ['مرحبا ١٢٣', ['مرحبا', '١٢٣']]
  ])('letters of any language count, accents included: %s', (input, expected) => {
    expect(words(input)).toEqual(expected)
  })

  test('an accent stored as its own character stays with its letter', () => {
    expect(words('cafe\u0301Noir E\u0301COLE')).toEqual(['cafe\u0301', 'Noir', 'E\u0301COLE'])
  })
})
