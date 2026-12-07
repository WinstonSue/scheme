const fs = require('node:fs')
const path = require('node:path')
const os = require('node:os')
const { execFileSync } = require('node:child_process')
const root = path.resolve(__dirname, '..')
const dir = fs.realpathSync(
  fs.mkdtempSync(path.join(os.tmpdir(), 'schema-sue02-consumer-'))
)
const artifacts = path.join(dir, 'artifacts')
fs.mkdirSync(artifacts)
const dependencies = {},
  overrides = {}
const packages = [
  'core/core',
  'core/engine',
  'core/path',
  'core/reactive',
  'core/schema',
  'core/shared',
  'core/validator',
  'view/grid',
  'view/react',
  'view/vue',
  'extend/react',
  'extend/vue',
  'designable/core',
  'designable/shared',
  'designable/react',
  'designable/react-sandbox',
]
for (const pkg of packages) {
  const cwd = path.join(root, 'packages', pkg)
  const manifest = JSON.parse(fs.readFileSync(path.join(cwd, 'package.json')))
  execFileSync('pnpm', ['pack', '--pack-destination', artifacts], {
    cwd,
    stdio: 'pipe',
  })
  const file = path.join(
    artifacts,
    `${manifest.name.replace('@', '').replace('/', '-')}-${
      manifest.version
    }.tgz`
  )
  dependencies[manifest.name] = `file:${file}`
  overrides[manifest.name] = `file:${file}`
}
Object.assign(dependencies, {
  '@w-sue/design-spec': '0.3.0',
  '@w-sue/design-web-react': '0.3.0',
  '@w-sue/design-web-vue': '0.3.0',
  react: '19.3.0',
  'react-dom': '19.3.0',
  vue: '3.5.43',
})
fs.cpSync(path.join(root, 'tests/consumers'), dir, { recursive: true })
fs.writeFileSync(
  path.join(dir, 'package.json'),
  JSON.stringify(
    {
      name: 'schema-sue02-archive-consumer',
      private: true,
      type: 'module',
      packageManager: 'pnpm@9.15.0',
      dependencies,
      devDependencies: { vite: '7.3.1', less: '4.6.4', sass: '^1.77.0' },
      pnpm: { overrides },
    },
    null,
    2
  )
)
fs.writeFileSync(path.join(dir, 'pnpm-workspace.yaml'), 'packages: []\n')
fs.writeFileSync(
  path.join(dir, '.npmrc'),
  'registry=https://registry.npmjs.org/\n@w-sue:registry=https://registry.npmjs.org/\n'
)
const env = {
  ...process.env,
  npm_config_cache: path.join(os.tmpdir(), 'schema-release-npm-cache'),
  npm_config_store_dir: path.join(os.tmpdir(), 'schema-sue02-consumer-store'),
}
execFileSync('pnpm', ['install', '--ignore-workspace', '--ignore-scripts'], {
  cwd: dir,
  env,
  stdio: 'inherit',
})
for (const framework of ['react', 'vue', 'sandbox']) {
  execFileSync(
    process.execPath,
    [
      path.join(dir, 'node_modules/vite/bin/vite.js'),
      'build',
      path.join(dir, `vite-${framework}`),
    ],
    { cwd: dir, env, stdio: 'inherit' }
  )
}
fs.writeFileSync(
  path.join(os.tmpdir(), 'schema-sue02-consumer.json'),
  JSON.stringify({ dir })
)
console.log(`Built archive consumers: ${dir}`)
if (!process.argv.includes('--prepare-only')) {
  execFileSync(
    'pnpm',
    ['exec', 'playwright', 'test', '--config=playwright.sue-design.config.ts'],
    {
      cwd: root,
      env: { ...env, SCHEMA_SUE_CONSUMER_DIR: dir },
      stdio: 'inherit',
    }
  )
}
