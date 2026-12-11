/**
 * @jest-environment jsdom
 */
import onBodyLoad from './onBodyLoad'

describe('onBodyLoad', () => {
  test('runs the callback when the body already exists (scripts at the end of the body, defer, modules)', done => {
    expect.assertions(2)
    onBodyLoad(
      () => {
        expect(document.head).not.toBeNull()
        expect(document.body).not.toBeNull()
        done()
      }
    )
  })

  test('runs every callback, in the order given', done => {
    expect.assertions(1)
    const order = []
    onBodyLoad(() => { order.push('first') })
    onBodyLoad(() => { order.push('second') })
    onBodyLoad(
      () => {
        order.push('third')
        expect(order).toEqual(['first', 'second', 'third'])
        done()
      }
    )
  })

  test('waits for the body when there is none yet, then runs the callbacks in order', done => {
    expect.assertions(3)
    document.documentElement.removeChild(document.body)
    const order = []
    onBodyLoad(() => { order.push('first') })
    onBodyLoad(
      () => {
        order.push('second')
        expect(document.body).not.toBeNull()
        expect(order).toEqual(['first', 'second'])
        done()
      }
    )
    // Not yet: there's no body to run against
    expect(order).toEqual([])
    document.documentElement.appendChild(document.createElement('body'))
  })
})
