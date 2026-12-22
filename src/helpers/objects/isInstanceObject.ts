import isObject from './isObject'
import objectKeys from './objectKeys'

/**
 * Check if the current object has inherited properties. An object without a prototype, such as a regex match's groups, has
 * none.
 * @param object
 */
const isInstanceObject = (object: Array<any> | Object): boolean => {
  if (typeof object !== 'function' && !isObject(object)) {
    return false
  }
  // Ask the prototype: the object itself may have no constructor, or data under that name
  const prototype: any = Object.getPrototypeOf(object)
  const name: string | undefined = prototype === null ? 'Object' : prototype.constructor?.name
  if (!['Array', 'Function', 'Object'].includes(name)) {
    return true
  }
  return name !== 'Array' && objectKeys(object, true).length > objectKeys(object).length
}

export default isInstanceObject
