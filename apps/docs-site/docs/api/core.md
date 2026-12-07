# Core API

Install `@w-sue/schema-core`. Node.js `>=20.19` is required.

## createForm

```ts
import { createForm } from '@w-sue/schema-core'

const form = createForm({
  values: {},
  initialValues: {},
  effects() {},
})
```

`updateFieldProps` is idempotent: the same address keeps user values and interaction state while component, decorator, validator, reactions, and display are updated.

`form.submit()` throws `FormValidateError` for validation failures and rethrows unexpected errors.

## Expressions

`{{ }}` expressions use the safe compiler by default. Register `unsafeCompiler` only when a schema must run arbitrary JavaScript.

```ts
import { registerCompiler, unsafeCompiler } from '@w-sue/schema-core-schema'

registerCompiler(unsafeCompiler)
```

## uniqueItems

JSON Schema `uniqueItems` compares primitives and deep objects. `uniqueItems: false` disables the rule.

## Path

`FormPath` rejects `__proto__`, `prototype`, and `constructor` segments so object writes cannot pollute the prototype chain.
