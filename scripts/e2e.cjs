#!/usr/bin/env node
if (!process.env.E2E_BASE_URL) {
  console.log('E2E_BASE_URL is not set; skipping Playwright smoke tests.')
  process.exit(0)
}

const { spawnSync } = require('child_process')
const result = spawnSync('pnpm', ['exec', 'playwright', 'test'], {
  stdio: 'inherit',
  env: process.env,
})
process.exit(result.status || 0)
