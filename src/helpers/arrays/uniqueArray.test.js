import uniqueArray from './uniqueArray'

describe('uniqueArray', () => {
  test('removes duplicates from array', () => {
    expect(uniqueArray(
      ['match1', 'match2', 'secondMismatch1', 'badMatch1', 'badMatch1']
    )).toEqual(['match1', 'match2', 'secondMismatch1', 'badMatch1'])
  })

  test('keeps the first of each value, in order, without changing the array', () => {
    const object = { id: 1 }
    const array = [object, 1, '1', object, { id: 1 }, null, undefined, null, 1]
    expect(uniqueArray(array)).toEqual([object, 1, '1', { id: 1 }, null, undefined])
    expect(array.length).toBe(9)
  })

  test('keeps one NaN', () => {
    expect(uniqueArray([NaN, 1, NaN])).toEqual([NaN, 1])
  })
})
