# Breaking changes

## Safe expressions

`{{ }}` expressions no longer run `new Function`. Register `unsafeCompiler` only if you still need arbitrary JavaScript.

## `uniqueItems`

JSON Schema `uniqueItems` now treats `false` as disabled, compares primitives and deep objects with `isEqual`, and reports duplicates.

## Node.js

The supported runtime is Node.js `>=20.19` with pnpm 9.

## Package exports

Schema packages expose `exports` and `files` and use the `@w-sue` scope on the official npm registry. Update dependency names and imports from `@sue/schema-*` to `@w-sue/schema-*`.
