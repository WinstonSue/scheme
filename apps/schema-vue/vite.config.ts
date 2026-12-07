import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import vue from '@vitejs/plugin-vue'
import { defineConfig } from 'vite'

const appDir = path.dirname(fileURLToPath(import.meta.url))
const repoRoot = path.resolve(appDir, '../..')
const pkgRoot = path.join(repoRoot, 'packages')

function schemaCoreSrc(subdir: string) {
  return path.join(pkgRoot, 'core', subdir, 'src')
}

/** Rollup 对 path 包 src 循环依赖解析会失败；优先用已构建的 esm。 */
function schemaCorePathAlias() {
  const esm = path.join(pkgRoot, 'core', 'path', 'esm')
  if (fs.existsSync(path.join(esm, 'index.js'))) {
    return esm
  }
  return schemaCoreSrc('path')
}

export default defineConfig({
  plugins: [vue()],
  resolve: {
    dedupe: ['vue'],
    alias: {
      vue: path.join(appDir, 'node_modules/vue'),
      '@w-sue/schema-core': schemaCoreSrc('core'),
      '@w-sue/schema-core-engine': schemaCoreSrc('engine'),
      '@w-sue/schema-core-schema': schemaCoreSrc('schema'),
      '@w-sue/schema-core-reactive': schemaCoreSrc('reactive'),
      '@w-sue/schema-core-shared': schemaCoreSrc('shared'),
      '@w-sue/schema-core-validator': schemaCoreSrc('validator'),
      '@w-sue/schema-core-path': schemaCorePathAlias(),
      '@w-sue/schema-view-vue': path.join(pkgRoot, 'view/vue/src'),
      '@w-sue/schema-view-grid': path.join(pkgRoot, 'view/grid/src'),
      '@w-sue/schema-extend-vue': path.join(pkgRoot, 'extend/vue/src'),
    },
  },
  optimizeDeps: {
    include: [
      '@w-sue/schema-core',
      '@w-sue/schema-core-schema',
      '@w-sue/schema-core-shared',
      '@w-sue/schema-core-reactive',
      '@w-sue/schema-core-engine',
      '@w-sue/schema-view-vue',
      '@w-sue/schema-extend-vue',
      'vue',
    ],
  },
  server: {
    host: '127.0.0.1',
    port: Number(process.env.PORT) || 5174,
    open: true,
  },
})
