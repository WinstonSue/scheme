English | [简体中文](./README.zh-cn.md)

# Schema

JSON Schema driven form solution for React 18/19 runtime and Vue 3.5+, with Sue Design Web components.

## Background

In React, the whole tree rendering performance problem of the form is very obvious in the controlled mode. Especially for the scene of data linkage, it is easy to cause the page to be stuck. To solve this problem, we have distributed the management of the state of each form field, which significantly improves the performance of the form operations. At the same time, we deeply integrate the JSON Schema protocol to help you solve the problem of back-end driven form rendering quickly.

## Requirements

- **React:** 19.0.0 or higher
- **Vue:** 3.5.0 or higher
- **Node.js:** 20.19.0 or higher

> **Note:** This project requires React 18/19 runtime and Vue 3.5+. If you need to use older React versions, please use v0.0.1.

## Features

- Designable: quickly develop forms through Form Builder
- High performance: fields managed independently, rather than rerendering the whole tree
- Integrated Sue Design Web components work out of the box
- JSON Schema applied for BackEnd. JSchema applied for FrontEnd. Two paradigms can be converted to each other
- Side effects are managed independently, making form data linkages easier
- Override most complicated form layout use cases

Sue Design 0.3 is supported by both adapters, including light/dark themes, OTP, color and gradient values, and resizable array tables. See the migration guide in apps/docs-site/docs/guide/migration.md.

## Settings SDK

`@w-sue/schema-settings-core` and `@w-sue/schema-settings-react` provide typed, host-controlled configuration panels without the designer or Extend UI. See their package READMEs for draft, inheritance, mixed-value and transaction binding contracts. Build and pack the runtime closure with `corepack pnpm build:settings` and `node scripts/pack-settings.cjs /absolute/artifacts`; validate actual React 18/19 consumers with `node scripts/settings-consumer-check.cjs /absolute/artifacts/manifest.json`.
