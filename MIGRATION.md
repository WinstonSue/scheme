# Breaking changes

This release contains intentional behavior changes. See the docs for the full guides.

- `uniqueItems` now follows JSON Schema (duplicates fail; `false` disables the rule).
- Schema expressions are safe by default. Arbitrary JS requires `registerCompiler(unsafeCompiler)`.
- Node.js baseline is `>=20.19` with pnpm 9.
- Schema packages use `exports` and `files` and are configured for public release on the official npm registry. Update `@sue/schema-*` dependencies and imports to `@w-sue/schema-*`.
- Update Sue Design dependencies to the corresponding `@w-sue` packages at version `0.3.0`.
