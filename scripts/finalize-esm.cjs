const fs = require('node:fs')
const path = require('node:path')
const root = path.resolve(process.cwd(), 'esm')
if (!fs.existsSync(root)) throw new Error(`Missing ESM output: ${root}`)
fs.writeFileSync(path.join(root, 'package.json'), '{"type":"module"}\n')
function walk(directory) {
  for (const item of fs.readdirSync(directory, { withFileTypes: true })) {
    const file = path.join(directory, item.name)
    if (item.isDirectory()) walk(file)
    else if (file.endsWith('.js')) {
      const source = fs.readFileSync(file, 'utf8')
      const output = source.replace(
        /((?:from\s*|import\s*(?:\(\s*)?|export\s*\*\s*from\s*)['"])(\.{1,2}\/[^'"]+)(['"])/g,
        (match, before, specifier, after) => {
          const target = path.resolve(directory, specifier)
          if (fs.existsSync(target) && fs.statSync(target).isFile())
            return match
          if (fs.existsSync(target + '.js'))
            return before + specifier + '.js' + after
          if (fs.existsSync(path.join(target, 'index.js')))
            return before + specifier + '/index.js' + after
          throw new Error(`Unresolved ESM specifier ${specifier} in ${file}`)
        }
      )
      fs.writeFileSync(file, output)
    }
  }
}
walk(root)
