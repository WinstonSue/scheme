# 表达式编译器

Schema 数据表达式（`{{ ... }}`）**默认安全**。使用 Acorn 解析，并仅在传入的 scope 上求值。

## 支持

- 字面量、算术/逻辑运算、三元表达式
- 成员访问与可选链
- 模板字符串
- 受控赋值
- 箭头函数 / `function()` 回调
- 调用 scope 上已有的函数（`$self.query()`、`reduce`、外部可信函数）

## 禁止

- `globalThis` / `window` / `document` / `eval` / `Function`
- `constructor` / `prototype` / `__proto__`
- `call` / `apply` / `bind`
- 不支持的 AST 节点直接失败

可通过 `Schema.setCompileErrorHandler` 观察 silent 模式下的编译错误。

## 迁移任意 JavaScript

如果旧 Schema 需要任意 JS，必须显式选择并承担 CSP/信任风险：

```ts
import { Schema, unsafeCompiler } from '@w-sue/schema-core-schema'

Schema.registerCompiler(unsafeCompiler)
```

向 `registerCompiler` 传入非函数（例如 `null`）会恢复安全编译器。
