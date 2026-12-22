/**
 * Remove duplicate values from an array, keeping the first of each, in order. Values are compared with `===`, except
 * that every NaN counts as the same value.
 * @param array - The array to make unique
 */
const uniqueArray = (array: Array<any>): Array<any> => [...new Set(array)]

export default uniqueArray
