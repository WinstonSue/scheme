import { defineConfig } from '@playwright/test'
import fs from 'node:fs'
import path from 'node:path'
import os from 'node:os'
const dir =
  process.env.SCHEMA_SUE_CONSUMER_DIR ??
  JSON.parse(
    fs.readFileSync(
      path.join(os.tmpdir(), 'schema-sue02-consumer.json'),
      'utf8'
    )
  ).dir
export default defineConfig({
  testDir: './tests/sue-design',
  workers: 1,
  retries: 0,
  timeout: 30_000,
  use: {
    browserName: 'chromium',
    viewport: { width: 1280, height: 1600 },
    trace: 'retain-on-failure',
  },
  webServer: [
    ...['react', 'vue', 'sandbox'].map((framework, index) => ({
      command: `node "${path.join(dir, 'node_modules/vite/bin/vite.js')}" ${
        process.env.SCHEMA_SUE_DEBUG ? '' : 'preview'
      } "${path.join(dir, `vite-${framework}`)}" --host 127.0.0.1 --port ${
        index === 2 ? 5193 : 5190 + index
      } --strictPort`,
      port: index === 2 ? 5193 : 5190 + index,
      reuseExistingServer: false,
    })),
    {
      command:
        'pnpm --dir apps/designable exec vite preview --host 127.0.0.1 --port 5192 --strictPort',
      port: 5192,
      reuseExistingServer: false,
    },
  ],
})
