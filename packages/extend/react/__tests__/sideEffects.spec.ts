import SideEffectsFlagPlugin from 'webpack/lib/optimize/SideEffectsFlagPlugin'
// eslint-disable-next-line @typescript-eslint/no-var-requires
const { sideEffects, name: baseName } = require('../package.json')

const cache = new Map()
const hasSideEffects = (moduleName: string, flagValue: any) =>
  SideEffectsFlagPlugin.moduleHasSideEffects(moduleName, flagValue, cache)

test('sideEffects should be controlled manually', () => {
  expect(sideEffects).toStrictEqual([
    'dist/*',
    'esm/*.js',
    'lib/*.js',
    'src/*.ts',
    '*.less',
    '**/*/style.js',
  ])
})

test('dist/*', () => {
  expect(
    hasSideEffects('dist/sue.css', 'dist/*')
  ).toBeTruthy()
  expect(
    hasSideEffects(
      'dist/schema.react.adapter.umd.development.js',
      'dist/*'
    )
  ).toBeTruthy()
  expect(
    hasSideEffects(
      'dist/schema.react.adapter.umd.production.js',
      'dist/*'
    )
  ).toBeTruthy()
})

test('esm/*.js & lib/*.js', () => {
  expect(
    hasSideEffects('esm/index.js', 'esm/*.js')
  ).toBeTruthy()
  expect(
    hasSideEffects('lib/index.js', 'lib/*.js')
  ).toBeTruthy()
  expect(
    hasSideEffects('esm/input/index.js', 'esm/*.js')
  ).toBeFalsy()
  expect(
    hasSideEffects(
      'esm/array-base/index.js',
      'esm/*.js'
    )
  ).toBeFalsy()
  expect(
    hasSideEffects('lib/input/index.js', 'lib/*.js')
  ).toBeFalsy()
})

test('*.less', () => {
  expect(
    hasSideEffects(
      `${baseName}/lib/input/style.less`,
      '*.less'
    )
  ).toBeTruthy()
})

test('**/*/style.js', () => {
  const modulePathArr = [
    'lib/input/style.js',
    `${baseName}/lib/input/style.js`,
    `./node_modules/${baseName}/style.js`,
  ]

  modulePathArr.forEach((modulePath) => {
    expect(hasSideEffects(modulePath, '**/*/style.js')).toBeTruthy()
  })
})
