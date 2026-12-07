[English](./README.md) | 简体中文

# Schema

面向 React 18/19 内核适配与 Vue 3.5+ 的 JSON Schema 表单方案，集成 Sue Design Web 组件。

## 背景

在 React 中，在受控模式下，表单的整树渲染问题非常明显。特别是对于数据联动的场景，很容易导致页面卡顿，为了解决这个问题，我们将每个表单字段的状态做了分布式管理，从而大大提升了表单操作性能。同时，我们深度整合了 JSON Schema 协议，可以帮助您快速解决后端驱动表单渲染的问题。

## 特性

- 可设计，借助 Form Builder 可以快速搭建表单
- 高性能，字段分布式渲染，大大减轻 React 渲染压力
- 支持 Sue Design Web 组件体系
- JSX 标签化写法/JSON Schema 数据驱动方案无缝迁移过渡
- 副作用逻辑独立管理，涵盖各种复杂联动校验逻辑
- 支持各种表单复杂布局方案

React/Vue 适配器均已同步 Sue Design 0.3，支持明暗主题、验证码、颜色/渐变和数组表格列宽拖拽。运行环境为 Node >=20.19.0。迁移说明见 apps/docs-site/docs/zh/guide/migration.md。

## Settings SDK

`@w-sue/schema-settings-core` and `@w-sue/schema-settings-react` provide typed, host-controlled configuration panels without the designer or Extend UI. See their package READMEs for draft, inheritance, mixed-value and transaction binding contracts. Build and pack the runtime closure with `corepack pnpm build:settings` and `node scripts/pack-settings.cjs /absolute/artifacts`; validate actual React 18/19 consumers with `node scripts/settings-consumer-check.cjs /absolute/artifacts/manifest.json`.
