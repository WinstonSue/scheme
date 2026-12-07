const { execFileSync } = require('node:child_process')
const { readFileSync, writeFileSync } = require('node:fs')
const path = require('node:path')

const root = path.resolve(__dirname, '..')
const target = process.argv[2]
if (target !== 'npm' && target !== 'aliyun') {
  throw new Error('Usage: node scripts/publish-ci.cjs <npm|aliyun>')
}
const scope = target === 'npm' ? '@w-sue/schema-' : '@designable/'

const workspaces = JSON.parse(
  execFileSync('pnpm', ['list', '-r', '--depth', '-1', '--json'], {
    cwd: root,
    encoding: 'utf8',
  })
)
const publishable = workspaces.filter((workspace) => !workspace.private)
if (!publishable.some(({ name }) => name.startsWith(scope))) {
  throw new Error('No publishable packages found for ' + scope)
}

const originals = new Map()
try {
  // Changesets publishes every non-private workspace. Keep all workspaces
  // available to pnpm so it can resolve workspace dependencies when packing.
  for (const workspace of publishable) {
    if (workspace.name.startsWith(scope)) continue

    const manifestPath = path.join(workspace.path, 'package.json')
    const original = readFileSync(manifestPath, 'utf8')
    const manifest = JSON.parse(original)
    manifest.private = true
    originals.set(manifestPath, original)
    writeFileSync(manifestPath, JSON.stringify(manifest, null, 2) + '\n')
  }

  execFileSync('pnpm', ['exec', 'changeset', 'publish'], {
    cwd: root,
    stdio: 'inherit',
  })
} finally {
  for (const [manifestPath, original] of originals) {
    writeFileSync(manifestPath, original)
  }
}
