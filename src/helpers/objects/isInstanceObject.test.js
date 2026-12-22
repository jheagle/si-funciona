import isInstanceObject from './isInstanceObject'

describe('isInstanceObject', () => {
  test('standard object has no inherited properties', () => {
    const someObject = { one: 'first', two: 'second' }
    expect(isInstanceObject(someObject)).toBe(false)
  })

  test('created object from another object will have inherited properties', () => {
    const someObject = { one: 'first', two: 'second' }
    const newObject = Object.create(someObject)
    expect(isInstanceObject(newObject)).toBe(true)
  })

  test('declared class is an instance object', () => {
    class SampleClass {
      construct () {
        this.one = 'first'
        this.two = 'second'
      }
    }

    expect(isInstanceObject(SampleClass)).toBe(true)
  })

  test('instatiated object is an instance object', () => {
    class SampleClass {
      construct () {
        this.one = 'first'
        this.two = 'second'
      }
    }

    const newObject = new SampleClass()
    expect(isInstanceObject(newObject)).toBe(true)
  })

  test('arrays are not instance objects', () => {
    const someArray = ['first', 'second']
    expect(isInstanceObject(someArray)).toBe(false)
  })

  test('an object without a prototype is not an instance object', () => {
    expect(isInstanceObject(Object.create(null))).toBe(false)
    expect(isInstanceObject('2024-06'.match(/(?<year>\d+)-(?<month>\d+)/).groups)).toBe(false)
  })

  test('data under the name constructor makes no difference', () => {
    expect(isInstanceObject({ constructor: null })).toBe(false)
    expect(isInstanceObject({ constructor: 'Acme' })).toBe(false)
    const date = Object.assign(new Date(), { constructor: Object })
    expect(isInstanceObject(date)).toBe(true)
  })
})
