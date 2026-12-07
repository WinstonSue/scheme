import path from 'path'
import resolve from 'rollup-plugin-node-resolve'
import commonjs from '@rollup/plugin-commonjs'
import externalGlobals from 'rollup-plugin-external-globals'
import injectProcessEnv from 'rollup-plugin-inject-process-env'
import dts from 'rollup-plugin-dts'
import { terser } from 'rollup-plugin-terser'

const presets = () => {
  const externals = {
    vue: 'Vue',
    react: 'React',
    'react-is': 'ReactIs',
    'react-dom': 'ReactDOM',
    '@w-sue/design-web-react': 'SueDesignWebReact',
    '@w-sue/design-web-vue': 'SueDesignWebVue',
    '@w-sue/design-spec': 'SueDesignSpec',
    '@w-sue/schema-extend-react': 'Sue.Schema.ReactAdapter',
    '@w-sue/schema-extend-vue': 'Sue.Schema.VueAdapter',
    '@w-sue/schema-core-reactive': 'Sue.Schema.Reactive',
    '@w-sue/schema-core-path': 'Sue.Schema.Path',
    '@w-sue/schema-core-shared': 'Sue.Schema.Shared',
    '@w-sue/schema-core-validator': 'Sue.Schema.Validator',
    '@w-sue/schema-core': 'Sue.Schema.Core',
    '@w-sue/schema-core-engine': 'Sue.Schema.CoreEngine',
    '@w-sue/schema-core-schema': 'Sue.Schema.JSONSchema',
    '@w-sue/schema-view-react': 'Sue.Schema.React',
    '@w-sue/schema-view-vue': 'Sue.Schema.Vue',
    'vue-demi': 'VueDemi'
  }
  return [
    resolve({
      extensions: ['.mjs', '.js', '.json', '.node'],
    }),
    commonjs(),
    externalGlobals(externals, {
      exclude: ['**/*.{less,sass,scss,ts,tsx}'],
    }),
  ]
}

const createEnvPlugin = (env) => {
  return injectProcessEnv(
    {
      NODE_ENV: env,
    },
    {
      exclude: '**/*.{css,less,sass,scss}',
      verbose: false,
    }
  )
}

const inputFilePath = path.join(process.cwd(), 'esm/index.js')

const noUIDtsPackages = [
  'schema.core',
  'schema.validator',
  'schema.shared',
  'schema.path',
  'schema.json-schema',
  'schema.reactive',
]

export const removeImportStyleFromInputFilePlugin = () => ({
  name: 'remove-import-style-from-input-file',
  transform(code, id) {
    // 样式由 build:style 进行打包，所以要删除入口文件上的 `import './style'`
    if (inputFilePath === id) {
      return code.replace(`import './style';`, '')
    }

    return code
  },
})

export default (filename, targetName, ...plugins) => {
  const base = [
    {
      input: 'esm/index.js',
      output: {
        format: 'umd',
        file: `dist/${filename}.umd.development.js`,
        name: targetName,
        sourcemap: true,
        amd: {
          id: filename,
        },
        globals: {
          '@w-sue/schema-core-schema': 'Sue.Schema.JSONSchema',
        },
      },
      external: ['react', 'react-dom', 'react-is', '@w-sue/schema-core-schema'],
      plugins: [...presets(), ...plugins, createEnvPlugin('development')],
    },
    {
      input: 'esm/index.js',
      output: {
        format: 'umd',
        file: `dist/${filename}.umd.production.js`,
        name: targetName,
        sourcemap: true,
        amd: {
          id: filename,
        },
        globals: {
          '@w-sue/schema-core-schema': 'Sue.Schema.JSONSchema',
        },
      },
      external: ['react', 'react-dom', 'react-is', '@w-sue/schema-core-schema'],
      plugins: [
        ...presets(),
        terser(),
        ...plugins,
        createEnvPlugin('production'),
      ],
    },
  ]

  if (noUIDtsPackages.includes(filename)) {
    base.push({
      input: 'esm/index.d.ts',
      output: {
        format: 'es',
        file: `dist/${filename}.d.ts`,
      },
      plugins: [dts(), ...plugins],
    })
    base.push({
      input: 'esm/index.d.ts',
      output: {
        format: 'es',
        file: `dist/${filename}.all.d.ts`,
      },
      plugins: [
        dts({
          respectExternal: true,
        }),
        ...plugins,
      ],
    })
  }

  return base
}
