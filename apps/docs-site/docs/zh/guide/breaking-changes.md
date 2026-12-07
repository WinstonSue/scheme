# 破坏性变更

## 安全表达式

`{{ }}` 表达式不再使用 `new Function`。只有在仍需任意 JavaScript 时才注册 `unsafeCompiler`。

## `uniqueItems`

JSON Schema `uniqueItems` 在 `false` 时关闭校验，用 `isEqual` 比较基本值与深对象，并正确报告重复项。

## Node.js

运行时基线为 Node.js `>=20.19` 与 pnpm 9。

## 包导出

Schema 发布包使用 `exports` 和 `files`，以 `@w-sue` scope 发布到 npm 官方仓库。将依赖和导入中的 `@sue/schema-*` 更新为 `@w-sue/schema-*`。
