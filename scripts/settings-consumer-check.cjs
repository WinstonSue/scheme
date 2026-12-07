const fs = require('node:fs')
const path = require('node:path')
const os = require('node:os')
const assert = require('node:assert/strict')
const { execFileSync } = require('node:child_process')
const { stripVTControlCharacters } = require('node:util')
const { chromium } = require('@playwright/test')
const root = path.resolve(__dirname, '..')
const { packageManager } = require(path.join(root, 'package.json'))
const manifestPath = process.argv[2]
if (!manifestPath)
  throw new Error(
    'Usage: node scripts/settings-consumer-check.cjs /absolute/path/manifest.json'
  )
const manifest = JSON.parse(fs.readFileSync(manifestPath))
const archives = Object.fromEntries(
  manifest.packages.map((pkg) => [pkg.name, `file:${path.resolve(path.dirname(manifestPath), pkg.archive)}`])
)
const temporary = fs.mkdtempSync(
  path.join(os.tmpdir(), 'schema-settings-consumers-')
)
function run(args, cwd) {
  return execFileSync('pnpm', args, {
    cwd,
    encoding: 'utf8',
    env: { ...process.env, pnpm_config_verify_deps_before_run: 'warn' },
    stdio: ['ignore', 'pipe', 'pipe'],
  })
}
async function main() {
  for (const major of ['18', '19']) {
    const directory = path.join(temporary, `react-${major}`)
    fs.mkdirSync(directory)
    fs.writeFileSync(
      path.join(directory, 'pnpm-workspace.yaml'),
      'packages: []\n'
    )
    fs.writeFileSync(
      path.join(directory, 'package.json'),
      JSON.stringify(
        {
          name: 'settings-consumer',
          private: true,
          type: 'module',
          packageManager,
          dependencies: {
            ...archives,
            react: major === '18' ? '18.3.1' : '19.2.0',
            'react-dom': major === '18' ? '18.3.1' : '19.2.0',
            'react-is': major === '18' ? '18.3.1' : '19.2.0',
          },
          devDependencies: {
            '@types/react': major === '18' ? '^18.3.12' : '19.2.2',
            '@types/react-dom': major === '18' ? '^18.3.1' : '19.2.2',
            typescript: '5.6.3',
            vite: '5.4.21',
          },
          pnpm: { overrides: archives },
        },
        null,
        2
      )
    )
    fs.writeFileSync(
      path.join(directory, 'tsconfig.json'),
      JSON.stringify({
        compilerOptions: {
          strict: true,
          skipLibCheck: false,
          noEmit: true,
          jsx: 'react-jsx',
          target: 'ES2022',
          module: 'ESNext',
          moduleResolution: 'Bundler',
          esModuleInterop: true,
          lib: ['ES2022', 'DOM'],
        },
        include: ['*.ts', '*.tsx'],
      })
    )
    fs.writeFileSync(
      path.join(directory, 'types.ts'),
      `import {defineSettings} from '@w-sue/schema-settings-core';
defineSettings<{width:number}>({fields:[
// @ts-expect-error unknown field
{key:'missing',editor:'number'}]});
defineSettings<{width:number}>({fields:[
// @ts-expect-error numeric field cannot use a checkbox
{key:'width',editor:'checkbox'}]});
defineSettings<{width:number}>({fields:[
// @ts-expect-error numeric widget props are checked
{key:'width',editor:'number',props:{min:'small'}}]});
defineSettings<{width:number},void,{custom:{unit:'px'}}>({fields:[
// @ts-expect-error custom widget props are checked
{key:'width',editor:'custom',props:{unit:'kg'}}]});
`
    )
    fs.writeFileSync(
      path.join(directory, 'main.tsx'),
      `import React,{useState} from 'react';
import {createRoot} from 'react-dom/client';
import {ConfigPanel,defineSettings} from '@w-sue/schema-settings-react';
const definition=defineSettings<{width:number}>({fields:[{key:'width',editor:'number',label:'Width',props:{min:1,max:1000}}]});
function App(){const [value,setValue]=useState({width:10});const [deny,setDeny]=useState(false);return <><button onClick={()=>setDeny(true)}>Reject</button><ConfigPanel definition={definition} values={value} identity="consumer" onCommit={({changes})=>{if(deny)return {status:'rejected',message:'Denied'};for(const change of changes)if(change.kind==='set')setValue({width:change.value});return {status:'accepted'};}}/><output>{value.width}</output></>}
createRoot(document.getElementById('root')!).render(<App/>);
`
    )
    fs.writeFileSync(
      path.join(directory, 'index.html'),
      '<div id="root"></div><script type="module" src="/main.tsx"></script>'
    )
    fs.writeFileSync(
      path.join(directory, 'vite.config.mjs'),
      `import fs from 'node:fs'; export default {plugins:[{name:'inspect-runtime',generateBundle(){const modules=[...this.getModuleIds()];if(modules.some(id=>/designable|monaco-editor|schema-extend|schema-view-vue|design-web|prettier/.test(id)))throw new Error('Unexpected settings runtime dependency');fs.writeFileSync('runtime-modules.json',JSON.stringify(modules));}}]};`
    )
    run(['install', '--ignore-scripts'], directory)
    for (const name of Object.keys(archives)) {
      execFileSync(
        process.execPath,
        ['--input-type=module', '-e', `await import(${JSON.stringify(name)})`],
        { cwd: directory, stdio: 'pipe' }
      )
      execFileSync(
        process.execPath,
        ['-e', `require(${JSON.stringify(name)})`],
        { cwd: directory, stdio: 'pipe' }
      )
    }
    run(['exec', 'tsc', '-p', 'tsconfig.json'], directory)
    run(['exec', 'vite', 'build'], directory)
    assert.equal(
      fs
        .readdirSync(path.join(directory, 'node_modules/.pnpm'))
        .filter((name) => /^react@/.test(name)).length,
      1
    )
    const browser = await chromium.launch({ headless: true })
    const { spawn } = require('node:child_process')
    const server = spawn(
      process.execPath,
      [
        path.join(directory, 'node_modules/vite/bin/vite.js'),
        'preview',
        '--host',
        '127.0.0.1',
        '--port',
        '0',
      ],
      { cwd: directory, stdio: ['ignore', 'pipe', 'pipe'] }
    )
    try {
      const url = await new Promise((resolve, reject) => {
        let previewOutput = ''
        const timer = setTimeout(
          () => reject(new Error(`Vite preview timeout\n${previewOutput}`)),
          15000
        )
        server.stdout.on('data', (chunk) => {
          previewOutput += String(chunk)
          const match = stripVTControlCharacters(previewOutput).match(
            /http:\/\/127\.0\.0\.1:\d+\//
          )
          if (match) {
            clearTimeout(timer)
            resolve(match[0])
          }
        })
        server.on('exit', (code) => {
          clearTimeout(timer)
          reject(new Error(`Vite preview exited ${code}`))
        })
      })
      const page = await browser.newPage()
      const errors = []
      page.on('pageerror', (error) => errors.push(error.message))
      await page.goto(url)
      await page.getByLabel('Width').fill('20')
      await page.getByLabel('Width').press('Enter')
      await page.waitForFunction(
        () => document.querySelector('output')?.textContent === '20'
      )
      await page.getByText('Reject', { exact: true }).click()
      await page.getByLabel('Width').fill('30')
      await page.getByLabel('Width').press('Enter')
      await page.getByRole('alert').waitFor()
      assert.equal(await page.getByLabel('Width').inputValue(), '20')
      assert.deepEqual(errors, [])
    } finally {
      server.kill()
      await browser.close()
    }
    console.log(
      `Settings tarballs: React ${major}, Node ESM/CJS, strict types, Vite and browser passed`
    )
  }
}
main().catch((error) => {
  const output = [error.stdout, error.stderr]
    .map((stream) => stream?.toString().trim())
    .filter(Boolean)
    .join('\n')
  console.error(output || error)
  process.exitCode = 1
})
