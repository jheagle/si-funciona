import queueManager from './queueManager'

const queue: Array<Function> = []
const manager = queueManager()
manager.start()
let observer: MutationObserver | null = null
const doReset = (): void => { observer = null }
const initializeObserver = async () => {
  observer = new MutationObserver(
    () => {
      if (document.body) {
        while (queue.length) {
          manager.push(queue.shift())
        }
        observer.disconnect()
        doReset()
      }
    }
  )
  observer.observe(document.documentElement, {
    childList: true
  })
  return observer
}

/**
 * Prepare functions to be called once the body is available: straight away when it already is (a script at the end
 * of the body, a defer or module script), else once it is added. Callbacks run in the order given.
 * @param callback
 * @param reset
 */
const onBodyLoad = (callback: Function, reset: boolean = false): Array<Function> => {
  if (reset) {
    doReset()
  }
  queue.push(callback)
  if (document.body) {
    // The observer only sees the body being added, which has already happened: run now, after any still waiting
    while (queue.length) {
      manager.push(queue.shift())
    }
    return queue
  }
  if (observer === null) {
    initializeObserver()
  }
  return queue
}

export default onBodyLoad
