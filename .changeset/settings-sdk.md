---
'@w-sue/schema-settings-core': minor
'@w-sue/schema-settings-react': minor
'@w-sue/schema-core': patch
'@w-sue/schema-core-engine': patch
'@w-sue/schema-core-path': patch
'@w-sue/schema-core-reactive': patch
'@w-sue/schema-core-schema': patch
'@w-sue/schema-core-shared': patch
'@w-sue/schema-core-validator': patch
'@w-sue/schema-view-react': minor
'@w-sue/schema-view-grid': patch
---

Add a lightweight, typed Settings SDK with controlled host binding, local drafts, conditional visibility without deleting values, mixed/inherited metadata, explicit reset operations, atomic batch validation and custom controls. Host refreshes do not commit, scope and permission changes discard drafts, and stale asynchronous results cannot update another target.

Support React 18/19 on the runtime dependency closure. Produce real Node ESM/CJS artifacts without changing existing CJS or designer builds. Validate actual archives, strict consumer types, Vite production builds and browser edits for both React versions; missing or invalid builds fail consumer checks.
