# 核心 API

安装 `@w-sue/schema-core`。运行时要求 Node.js `>=20.19`。

## createForm

```ts
import { createForm } from '@w-sue/schema-core'

const form = createForm({
  values: {},
  initialValues: {},
  effects() {},
})
```

`updateFieldProps` 是幂等的：同一地址会保留用户值和交互状态，同时更新 component、decorator、validator、reactions 与 display。

`form.submit()` 在校验失败时抛出 `FormValidateError`，并重新抛出意外异常。

## 表达式

`{{ }}` 默认使用安全编译器。只有在 Schema 必须执行任意 JavaScript 时才注册 `unsafeCompiler`。

```ts
import { registerCompiler, unsafeCompiler } from '@w-sue/schema-core-schema'

registerCompiler(unsafeCompiler)
```

## uniqueItems

JSON Schema `uniqueItems` 会比较基本值和深对象。`uniqueItems: false` 关闭该规则。

## 路径

`FormPath` 会拒绝 `__proto__`、`prototype`、`constructor` 片段，避免原型链污染。
