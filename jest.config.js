module.exports = {
  collectCoverage: true,
  verbose: true,
  testEnvironment: 'jsdom',
  preset: 'ts-jest',
  moduleNameMapper: {
    '^vue$': '<rootDir>/node_modules/vue/dist/vue.cjs.js',
    '\\.(css|less|scss)$': '<rootDir>/scripts/style-mock.js',
    '^@sue/schema-core$': '<rootDir>/packages/core/core/src',
    '^@sue/schema-core-(.*)$': '<rootDir>/packages/core/$1/src',
    '^@sue/schema-view-(.*)$': '<rootDir>/packages/view/$1/src',
    '^@sue/schema-extend-(.*)$': '<rootDir>/packages/extend/$1/src',
    '^@sue/schema-tools-(.*)$': '<rootDir>/packages/tools/$1/src',
    '^@sue/design-web-react$':
      '<rootDir>/node_modules/@sue/design-web-react/dist/design-web-react.js',
    '^@sue/design-web-vue$':
      '<rootDir>/scripts/sue-design-web-vue-mock.js',
  },
  testMatch: ['**/__tests__/**/*.spec.[jt]s?(x)'],
  setupFilesAfterEnv: [
    require.resolve('jest-dom/extend-expect'),
    './global.config.ts',
  ],
  // moduleNameMapper: process.env.TEST_ENV === 'production' ? undefined : alias,
  globals: {
    'ts-jest': {
      babelConfig: false,
      tsconfig: './tsconfig.jest.json',
      diagnostics: false,
      isolatedModules: true,
    },
  },
  coveragePathIgnorePatterns: [
    '/node_modules/',
    '/__tests__/',
    '/esm/',
    '/lib/',
    'package.json',
    '/demo/',
    '/packages/builder/src/__tests__/',
    '/packages/builder/src/components/',
    '/packages/builder/src/configs/',
    'package-lock.json',
  ],
}
