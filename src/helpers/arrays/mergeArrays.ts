import uniqueArray from './uniqueArray'

/**
 * Take multiple arrays and then filter all these into one unique array.
 * @param arrays - Provide multiple arrays to create one unique array
 */
const mergeArrays = (...arrays: Array<Array<any>>): Array<any> => uniqueArray(arrays.flat())

export default mergeArrays
