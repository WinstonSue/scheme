const vueEslintParser = require('vue-eslint-parser')

module.exports = [
  {
    ignores: [
      '**/node_modules/**',
      '**/lib/**',
      '**/esm/**',
      '**/dist/**',
      '**/type-artefacts/**',
      '**/coverage/**',
      '**/.turbo/**',
      '**/.vitepress/cache/**',
      '**/.vitepress/dist/**',
      'apps/docs-site/dist/**',
      'package/**',
      '**/*.min.js',
    ],
  },
  {
    files: ['**/*.{js,cjs,mjs,ts,tsx,vue}'],
    languageOptions: {
      ecmaVersion: 2020,
      sourceType: 'module',
      parser: require('@typescript-eslint/parser'),
      parserOptions: {
        ecmaFeatures: { jsx: true },
      },
      globals: {
        sleep: 'readonly',
        prettyFormat: 'readonly',
        window: 'readonly',
        document: 'readonly',
        navigator: 'readonly',
        console: 'readonly',
        process: 'readonly',
        module: 'readonly',
        require: 'readonly',
        __dirname: 'readonly',
        exports: 'writable',
      },
    },
    plugins: {
      '@typescript-eslint': require('@typescript-eslint/eslint-plugin'),
      react: require('eslint-plugin-react'),
      'react-hooks': require('eslint-plugin-react-hooks'),
      prettier: require('eslint-plugin-prettier'),
    },
    settings: {
      react: { version: 'detect' },
    },
    rules: {
      '@typescript-eslint/explicit-module-boundary-types': 'off',
      '@typescript-eslint/no-var-requires': 'off',
      '@typescript-eslint/no-explicit-any': 'off',
      '@typescript-eslint/no-unused-vars': [
        'warn',
        { argsIgnorePattern: '^_', varsIgnorePattern: '^_' },
      ],
      '@typescript-eslint/ban-ts-comment': 'off',
      '@typescript-eslint/ban-types': 'off',
      '@typescript-eslint/no-empty-function': 'off',
      '@typescript-eslint/no-namespace': 'off',
      'react/no-unescaped-entities': 'off',
      'react/prop-types': 'off',
      'react/display-name': 'off',
      'react/react-in-jsx-scope': 'off',
      'react-hooks/rules-of-hooks': 'warn',
      'react-hooks/exhaustive-deps': 'off',
      'no-console': ['warn', { allow: ['warn', 'error', 'info'] }],
      'prettier/prettier': 'off',
    },
  },
  {
    files: [
      'packages/view/vue/**/*.{ts,tsx}',
      'packages/extend/vue/**/*.{ts,tsx}',
      'apps/schema-vue/**/*.{ts,tsx,vue}',
    ],
    rules: {
      'react/react-in-jsx-scope': 'off',
      'react/no-unknown-property': 'off',
      'react/display-name': 'off',
      'react-hooks/rules-of-hooks': 'off',
    },
  },
  {
    files: ['**/*.vue'],
    languageOptions: {
      parser: vueEslintParser,
      parserOptions: {
        parser: require('@typescript-eslint/parser'),
        extraFileExtensions: ['.vue'],
        ecmaFeatures: { jsx: true },
      },
    },
    plugins: {
      vue: require('eslint-plugin-vue'),
    },
    rules: {
      'react/react-in-jsx-scope': 'off',
      'react/no-unknown-property': 'off',
    },
  },
  {
    files: ['**/*.{spec,test}.{js,ts,tsx}', '**/__tests__/**/*.{js,ts,tsx}'],
    languageOptions: {
      globals: {
        jest: 'readonly',
        describe: 'readonly',
        it: 'readonly',
        test: 'readonly',
        expect: 'readonly',
        beforeEach: 'readonly',
        afterEach: 'readonly',
        beforeAll: 'readonly',
        afterAll: 'readonly',
      },
    },
    rules: {
      'no-console': 'off',
    },
  },
]
