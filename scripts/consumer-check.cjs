#!/usr/bin/env node
const fs = require('fs')
const path = require('path')

const root = path.resolve(__dirname, '..')
const coreDir = path.join(root, 'packages/core/core')
const cjsEntry = path.join(coreDir, 'lib/index.js')
const esmEntry = path.join(coreDir, 'esm/index.js')
const sharedUmd = path.join(
  root,
  'packages/core/shared/dist/schema.shared.umd.production.js'
)
const gridUmd = path.join(
  root,
  'packages/view/grid/dist/schema.grid.umd.production.js'
)

const built = fs.existsSync(cjsEntry) && fs.existsSync(esmEntry)
if (!built)
  throw new Error('Package builds are missing. Run pnpm build:packages first.')

let cjs
try {
  cjs = require(cjsEntry)
} catch (error) {
  throw new Error(`Built CJS artifacts are invalid: ${error.message}`)
}
if (typeof cjs.createForm !== 'function') {
  throw new Error('CJS consumer fixture failed: createForm is not exported')
}

const form = cjs.createForm({ values: { title: 'ok' } })
if (form.values.title !== 'ok') {
  throw new Error('CJS consumer fixture failed: form values were not applied')
}

const umdMissing = [sharedUmd, gridUmd].filter((file) => !fs.existsSync(file))
if (umdMissing.length) {
  throw new Error(
    `UMD consumer fixtures are missing:\n${umdMissing.join('\n')}`
  )
}

const viteReact = path.join(root, 'tests/consumers/vite-react/main.tsx')
const viteVue = path.join(root, 'tests/consumers/vite-vue/main.ts')
for (const file of [viteReact, viteVue]) {
  if (!fs.existsSync(file)) {
    throw new Error(`Vite consumer fixture missing: ${file}`)
  }
}

const npmrc = fs.readFileSync(path.join(root, '.npmrc'), 'utf8')
if (
  !npmrc.split(/\r?\n/).includes('@w-sue:registry=https://registry.npmjs.org/')
) {
  throw new Error('@w-sue packages must resolve from the official npm registry')
}

const esmSource = fs.readFileSync(esmEntry, 'utf8')
if (!esmSource.includes("export * from '@w-sue/schema-core-engine'")) {
  throw new Error(
    'ESM consumer fixture failed: core barrel does not re-export the engine'
  )
}

console.log(
  'consumer-check passed (CJS runtime, ESM exports, UMD artifacts, Vite fixtures)'
)

// Exercise the new SDK from real archives rather than workspace aliases.
const { execFileSync } = require('node:child_process')
const os = require('node:os')
const settingsArtifacts = fs.mkdtempSync(
  path.join(os.tmpdir(), 'schema-settings-ci-')
)
execFileSync(
  process.execPath,
  [path.join(root, 'scripts/pack-settings.cjs'), settingsArtifacts],
  { stdio: 'inherit' }
)
execFileSync(
  process.execPath,
  [
    path.join(root, 'scripts/settings-consumer-check.cjs'),
    path.join(settingsArtifacts, 'manifest.json'),
  ],
  { stdio: 'inherit' }
)
