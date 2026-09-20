import SideEffectsFlagPlugin from 'webpack/lib/optimize/SideEffectsFlagPlugin'
// eslint-disable-next-line @typescript-eslint/no-var-requires
const { sideEffects, name: baseName } = require('../package.json')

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
    SideEffectsFlagPlugin.moduleHasSideEffects('dist/sue.css', 'dist/*')
  ).toBeTruthy()
  expect(
    SideEffectsFlagPlugin.moduleHasSideEffects(
      'dist/schema.react.adapter.umd.development.js',
      'dist/*'
    )
  ).toBeTruthy()
  expect(
    SideEffectsFlagPlugin.moduleHasSideEffects(
      'dist/schema.react.adapter.umd.production.js',
      'dist/*'
    )
  ).toBeTruthy()
})

test('esm/*.js & lib/*.js', () => {
  expect(
    SideEffectsFlagPlugin.moduleHasSideEffects('esm/index.js', 'esm/*.js')
  ).toBeTruthy()
  expect(
    SideEffectsFlagPlugin.moduleHasSideEffects('lib/index.js', 'lib/*.js')
  ).toBeTruthy()
  expect(
    SideEffectsFlagPlugin.moduleHasSideEffects('esm/input/index.js', 'esm/*.js')
  ).toBeFalsy()
  expect(
    SideEffectsFlagPlugin.moduleHasSideEffects(
      'esm/array-base/index.js',
      'esm/*.js'
    )
  ).toBeFalsy()
  expect(
    SideEffectsFlagPlugin.moduleHasSideEffects('lib/input/index.js', 'lib/*.js')
  ).toBeFalsy()
})

test('*.less', () => {
  expect(
    SideEffectsFlagPlugin.moduleHasSideEffects(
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
    const hasSideEffects = SideEffectsFlagPlugin.moduleHasSideEffects(
      modulePath,
      '**/*/style.js'
    )
    expect(hasSideEffects).toBeTruthy()
  })
})
