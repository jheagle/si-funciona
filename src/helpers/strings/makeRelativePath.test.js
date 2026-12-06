import makeRelativePath from './makeRelativePath'

describe('makeRelativePath', () => {
  test('creates correct relative path', () => {
    const relativePath = makeRelativePath(
      'test-relative-path/node_modules/globby/gitignore.js',
      'test-relative-path/node_modules/ignore/index.js'
    )
    expect(relativePath).toEqual('../ignore/index.js')
  })

  test('if no matching base paths, return original path', () => {
    const relativePath = makeRelativePath(
      'test-relative-path/node_modules/globby/gitignore.js',
      'ignore'
    )
    expect(relativePath).toEqual('ignore')
  })

  test('shares whole folders only, not the start of a name', () => {
    const relativePath = makeRelativePath(
      'test-relative-path/node_modules/vfile/lib/index.js',
      'test-relative-path/node_modules/vfile-message/index.js'
    )
    expect(relativePath).toEqual('../../vfile-message/index.js')
  })
})
