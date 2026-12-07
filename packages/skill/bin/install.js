#!/usr/bin/env node
'use strict'

const fs = require('fs')
const path = require('path')
const os = require('os')

const SKILL_DIR_NAME = 'schema数据生成'
const SOURCE_DIR = path.resolve(__dirname, '..', 'skill')

function parseArgs(argv) {
  const args = { target: null, global: false, help: false }
  for (let i = 0; i < argv.length; i++) {
    if (argv[i] === '--help' || argv[i] === '-h') {
      args.help = true
    } else if (argv[i] === '--global') {
      args.global = true
    } else if (argv[i] === '--target' && argv[i + 1]) {
      args.target = argv[++i]
    }
  }
  return args
}

function resolveTarget(args) {
  if (args.target) {
    return path.resolve(args.target)
  }
  if (args.global) {
    return path.join(os.homedir(), '.cursor', 'skills', SKILL_DIR_NAME)
  }
  return path.resolve(process.cwd(), '.cursor', 'skills', SKILL_DIR_NAME)
}

function copyDir(src, dest) {
  fs.mkdirSync(dest, { recursive: true })
  for (const entry of fs.readdirSync(src, { withFileTypes: true })) {
    const srcPath = path.join(src, entry.name)
    const destPath = path.join(dest, entry.name)
    if (entry.isDirectory()) {
      copyDir(srcPath, destPath)
    } else {
      fs.copyFileSync(srcPath, destPath)
    }
  }
}

function printHelp() {
  console.log(`
Usage: npx @w-sue/schema-skill [options]

Install the @w-sue/schema-* JSON Schema writing skill for AI agents.

Options:
  (none)            Install to .cursor/skills/${SKILL_DIR_NAME}/  in current directory (default)
  --global          Install to ~/.cursor/skills/${SKILL_DIR_NAME}/  for all projects
  --target <path>   Install to a custom directory (for other AI tools)
  --help, -h        Show this help message

Examples:
  npx @w-sue/schema-skill
  npx @w-sue/schema-skill --global
  npx @w-sue/schema-skill --target ~/.other-ai-tool/skills/
`)
}

function main() {
  const args = parseArgs(process.argv.slice(2))

  if (args.help) {
    printHelp()
    process.exit(0)
  }

  const target = resolveTarget(args)

  console.log(`Installing @w-sue/schema-* skill to:\n  ${target}\n`)

  try {
    copyDir(SOURCE_DIR, target)
    console.log('✓ Skill installed successfully.')
    console.log('\nNext steps:')
    if (!args.target) {
      console.log('  1. Restart Cursor (or reload the window) to activate the skill.')
      if (!args.global) {
        console.log('  Tip: commit .cursor/skills/ to Git to share the skill with your team.')
      }
    }
    console.log(`  2. The skill is now available at: ${target}`)
    console.log(
      '  3. Ask your AI agent to write @w-sue/schema-core JSON Schema and it will follow the correct protocol.\n'
    )
  } catch (err) {
    console.error('✗ Installation failed:', err.message)
    process.exit(1)
  }
}

main()
