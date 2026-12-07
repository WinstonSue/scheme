const fs = require('node:fs')
const path = require('node:path')
const os = require('node:os')
const crypto = require('node:crypto')
const { execFileSync } = require('node:child_process')
const root = path.resolve(__dirname, '..')
const output = path.resolve(
  process.argv[2] || fs.mkdtempSync(path.join(os.tmpdir(), 'schema-settings-'))
)
fs.mkdirSync(output, { recursive: true })
const packages = new Map()
for (const layer of ['core', 'view', 'settings']) {
  for (const folder of fs.readdirSync(path.join(root, 'packages', layer))) {
    const directory = path.join(root, 'packages', layer, folder)
    const file = path.join(directory, 'package.json')
    if (fs.existsSync(file)) {
      const pkg = JSON.parse(fs.readFileSync(file))
      packages.set(pkg.name, { pkg, directory })
    }
  }
}
const selected = new Set()
function include(name) {
  if (selected.has(name)) return
  if (!packages.has(name)) throw new Error(`Missing runtime package ${name}`)
  selected.add(name)
  for (const dependency of Object.keys(
    packages.get(name).pkg.dependencies || {}
  ))
    if (dependency.startsWith('@w-sue/schema-')) include(dependency)
}
include('@w-sue/schema-settings-react')
const result = []
function targets(value) {
  return typeof value === 'string'
    ? [value]
    : Object.values(value || {}).flatMap(targets)
}
for (const name of selected) {
  const { pkg, directory } = packages.get(name)
  execFileSync('corepack', ['pnpm', 'pack', '--pack-destination', output], {
    cwd: directory,
    stdio: 'pipe',
  })
  const archive = path.join(
    output,
    `${name.replace('@', '').replace('/', '-')}-${pkg.version}.tgz`
  )
  const unpacked = fs.mkdtempSync(path.join(os.tmpdir(), 'schema-pack-check-'))
  try {
    execFileSync('tar', ['-xzf', archive, '-C', unpacked])
    const manifest = JSON.parse(
      fs.readFileSync(path.join(unpacked, 'package/package.json'))
    )
    for (const target of targets(manifest.exports)) {
      if (
        !target.includes('*') &&
        !fs.existsSync(path.join(unpacked, 'package', target))
      )
        throw new Error(`${name}: missing export ${target}`)
    }
    for (const value of Object.values(manifest.dependencies || {}))
      if (/^(workspace:|file:|link:)/.test(value))
        throw new Error(`${name}: unpublished dependency ${value}`)
  } finally {
    fs.rmSync(unpacked, { recursive: true, force: true })
  }
  result.push({
    name,
    version: pkg.version,
    archive: path.basename(archive),
    sha256: crypto
      .createHash('sha256')
      .update(fs.readFileSync(archive))
      .digest('hex'),
  })
}
const manifest = {
  source: execFileSync('git', ['rev-parse', 'HEAD'], {
    cwd: root,
    encoding: 'utf8',
  }).trim(),
  worktreeSha256: crypto
    .createHash('sha256')
    .update(result.map((pkg) => pkg.sha256).join(''))
    .digest('hex'),
  packages: result,
}
fs.writeFileSync(
  path.join(output, 'manifest.json'),
  JSON.stringify(manifest, null, 2) + '\n'
)
console.log(path.join(output, 'manifest.json'))
