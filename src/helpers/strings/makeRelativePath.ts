import strBefore from './strBefore'
import strAfter from './strAfter'

/**
 * Compare two file paths and simplify them to a relative path.
 * @param fromFile - The path of the file the resulting relative path will be used from.
 * @param toFile - The path of the file being referenced.
 * @returns `toFile` expressed relative to `fromFile`.
 */
export const makeRelativePath = (fromFile: string, toFile: string): string => {
  let relativePath = toFile
  let nextPart = fromFile
  let firstPart = strBefore(nextPart, '/')
  let hasMatches = false
  // Whole folders only: node_modules/vfile is not a parent of node_modules/vfile-message
  while (firstPart && relativePath.startsWith(`${firstPart}/`)) {
    relativePath = strAfter(relativePath, `${firstPart}/`)
    nextPart = strAfter(nextPart, `${firstPart}/`)
    firstPart = strBefore(nextPart, '/')
    hasMatches = true
  }
  if (!hasMatches) {
    // No similar base paths, use the path as-is
    return relativePath
  }
  let relativePrefix = ''
  const nextParts = nextPart.split('/')
  if (nextParts.length < 2) {
    relativePrefix = './'
  }
  for (let i = 1; i < nextParts.length; ++i) {
    relativePrefix += '../'
  }
  return relativePrefix + relativePath
}

export default makeRelativePath
