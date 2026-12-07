module.exports = {
  collectCoverage: true,
  verbose: true,
  testEnvironment: 'jsdom',
  preset: 'ts-jest',
  moduleNameMapper: {
    '^vue$': '<rootDir>/node_modules/vue/dist/vue.cjs.js',
    '\\.(css|less|scss)$': '<rootDir>/scripts/style-mock.js',
    '^@w-sue/schema-settings-(.*)$': '<rootDir>/packages/settings/$1/src',
    '^@w-sue/schema-core$': '<rootDir>/packages/core/core/src',
    '^@w-sue/schema-core-(.*)$': '<rootDir>/packages/core/$1/src',
    '^@w-sue/schema-view-(.*)$': '<rootDir>/packages/view/$1/src',
    '^@w-sue/schema-extend-(.*)$': '<rootDir>/packages/extend/$1/src',
    '^@designable/(.*)$': '<rootDir>/packages/designable/$1/src',
    '^@w-sue/design-web-react$':
      '<rootDir>/node_modules/@w-sue/design-web-react/dist/design-web-react.js',
    '^@w-sue/design-web-vue$':
      '<rootDir>/scripts/sue-design-web-vue-mock.js',
  },
  testMatch: ['**/__tests__/**/*.spec.[jt]s?(x)'],
  collectCoverageFrom: [
    'packages/**/src/**/*.{ts,tsx}',
    '!packages/**/src/**/__tests__/**',
    '!packages/**/src/**/*.d.ts',
  ],
  coverageThreshold: {
    global: {
      statements: 10,
      branches: 8,
      functions: 10,
      lines: 10,
    },
  },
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
