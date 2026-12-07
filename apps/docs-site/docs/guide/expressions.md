# Expression compiler

Schema data expressions (`{{ ... }}`) are **safe by default**. They are parsed with Acorn and evaluated against the provided scope only.

## Allowed

- literals, arithmetic and logical operators, ternary
- member access and optional chaining
- template strings
- controlled assignment
- arrow functions / `function()` callbacks
- calling functions that already exist on the scope (`$self.query()`, `reduce`, trusted helpers)

## Blocked

- `globalThis` / `window` / `document` / `eval` / `Function`
- `constructor` / `prototype` / `__proto__`
- `call` / `apply` / `bind`
- unsupported AST nodes fail closed

Silent compile errors can be observed with `Schema.setCompileErrorHandler`.

## Migrating arbitrary JavaScript

If an existing Schema needs unrestricted JavaScript, explicitly opt in and accept the CSP/trust risk:

```ts
import { Schema, unsafeCompiler } from '@w-sue/schema-core-schema'

Schema.registerCompiler(unsafeCompiler)
```

Passing a non-function to `registerCompiler` (for example `null`) restores the safe compiler.
