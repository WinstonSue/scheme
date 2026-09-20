import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import path from 'node:path'
import fs from 'node:fs'

function getAlias() {
  const packagesDir = path.resolve(__dirname, '../../packages/designable')
  const packages = fs.readdirSync(packagesDir)

  const alias = packages
    .map((v) => path.join(packagesDir, v))
    .filter((p) => !fs.statSync(p).isFile())
    .reduce<Record<string, string>>((buf, p) => {
      const name = path.basename(p)
      buf[`@designable/${name}`] = `${p}/src`
      return buf
    }, {})

  // 自动为所有 @ylib workspace 包添加源码别名（包均未预先构建）
  const ylibDirs = ['core', 'view', 'extend']
  const pkgRoot = path.resolve(__dirname, '../../packages')
  for (const dir of ylibDirs) {
    const subDir = path.join(pkgRoot, dir)
    if (!fs.existsSync(subDir)) continue
    for (const sub of fs.readdirSync(subDir)) {
      const pkgJsonPath = path.join(subDir, sub, 'package.json')
      if (!fs.existsSync(pkgJsonPath)) continue
      const pkgJson = JSON.parse(fs.readFileSync(pkgJsonPath, 'utf-8'))
      const pkgName: string | undefined = pkgJson.name
      if (!pkgName?.startsWith('@sue/')) continue
      const srcPath = path.join(subDir, sub, 'src')
      if (fs.existsSync(srcPath)) {
        alias[pkgName] = srcPath
      }
    }
  }

  return alias
}

export default defineConfig({
  base: './',
  plugins: [react()],
  resolve: {
    alias: getAlias(),
    dedupe: ['react', 'react-dom'],
  },
  css: {
    preprocessorOptions: {
      less: {
        javascriptEnabled: true,
      },
    },
  },
  server: {
    host: '127.0.0.1',
    open: true,
    port: Number(process.env.PORT) || 3003,
  },
  build: {
    rollupOptions: {
      input: {
        main: path.resolve(__dirname, 'index.html'),
        sandbox: path.resolve(__dirname, 'sandbox.html'),
      },
      output: {
        entryFileNames: 'assets/[name].bundle.js',
      },
    },
  },
})
