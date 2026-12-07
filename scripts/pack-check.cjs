const fs = require('fs')
const path = require('path')
const { spawnSync } = require('child_process')

const packagesRoot = path.resolve(__dirname, '../packages')

const collect = (dir, acc = []) => {
  const entries = fs.readdirSync(dir, { withFileTypes: true })
  for (const entry of entries) {
    const full = path.join(dir, entry.name)
    if (entry.isDirectory()) {
      if (entry.name === 'node_modules') continue
      const pkg = path.join(full, 'package.json')
      if (fs.existsSync(pkg)) {
        acc.push(full)
      } else {
        collect(full, acc)
      }
    }
  }
  return acc
}

const exportTargets = (target) =>
  typeof target === 'string'
    ? [target]
    : Object.values(target || {}).flatMap(exportTargets)
const temporary = fs.mkdtempSync(
  path.join(require('node:os').tmpdir(), 'schema-pack-')
)

const failures = []
for (const pkgDir of collect(packagesRoot)) {
  const json = JSON.parse(
    fs.readFileSync(path.join(pkgDir, 'package.json'), 'utf8')
  )
  if (json.private) continue
  const result = spawnSync(
    'corepack',
    ['pnpm', 'pack', '--pack-destination', temporary],
    {
      cwd: pkgDir,
      encoding: 'utf8',
    }
  )
  if (result.status !== 0) {
    failures.push({ name: json.name, output: result.stderr || result.stdout })
    continue
  }

  const archive = path.join(
    temporary,
    `${json.name.replace('@', '').replace('/', '-')}-${json.version}.tgz`
  )
  const unpacked = fs.mkdtempSync(path.join(temporary, 'unpacked-'))
  const extracted = spawnSync('tar', ['-xzf', archive, '-C', unpacked], {
    encoding: 'utf8',
  })
  if (extracted.status !== 0) {
    failures.push({ name: json.name, output: extracted.stderr })
    continue
  }
  const packed = JSON.parse(
    fs.readFileSync(path.join(unpacked, 'package/package.json'))
  )
  for (const target of exportTargets(packed.exports)) {
    if (
      !target.includes('*') &&
      !fs.existsSync(path.join(unpacked, 'package', target))
    )
      failures.push({
        name: json.name,
        output: `Missing packed export ${target}`,
      })
  }
  for (const value of Object.values(packed.dependencies || {})) {
    if (/^(workspace:|file:|link:)/.test(value))
      failures.push({
        name: json.name,
        output: `Unpublished dependency ${value}`,
      })
  }
}

if (failures.length) {
  failures.forEach((item) => {
    console.error(`pack failed: ${item.name}\n${item.output}`)
  })
  process.exit(1)
}

console.log('pack:check passed')
