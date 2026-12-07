# @w-sue/schema-settings-react

Controlled configuration panels for React 18/19, using the existing Schema form and React renderer. The default entry has no designer, Extend, Vue, Sue Design or stylesheet dependency.

```tsx
import React, { useState } from 'react'
import { ConfigPanel, defineSettings } from '@w-sue/schema-settings-react'

const definition = defineSettings<{ width: number }>({
  fields: [
    {
      key: 'width',
      editor: 'number',
      label: 'Width',
      props: { min: 80, max: 2000 },
    },
  ],
})

export function Settings() {
  const [values, setValues] = useState({ width: 240 })
  return (
    <ConfigPanel
      definition={definition}
      values={values}
      identity="example"
      onCommit={({ changes }) => {
        for (const change of changes)
          if (change.kind === 'set')
            setValues((previous) => ({
              ...previous,
              [change.key]: change.value,
            }))
        return { status: 'accepted' }
      }}
    />
  )
}
```

The host owns values and history. Supply `identity` for the current scope and optional `revision`, `context`, `fieldStates` and `disabled`. Hydration never commits. Same-target drafts survive host refreshes; target/permission changes destroy them. Text and numbers default to Enter/blur, support Escape and IME, and never commit empty or invalid numbers. Set a field's `commit` mode to retain existing immediate or blur-only behavior.

Inject controls with `components`, presentation with `renderField`/`renderGroup`, and specialized editors with `slots`. A custom editor receives its typed props, host value, state, disabled flag, identity, commit mode, options, `onCommit` and `onReset`. `useSettingsCommit<T>()` inside a custom editor or child action submits several typed changes in one validated request. One invalid field rejects the whole batch before calling the host. Host rejection or exceptions show an error and restore the host value; late results from an old scope are ignored.

Only SDK-local state is maintained. Business writes, capability checks, semantic validation, version conflicts, history and durable storage stay in the host's commit callback. Long-running host operations should expose their pending permission through `disabled` so new edits are suspended.

Build with `corepack pnpm build:settings`, pack with `node scripts/pack-settings.cjs /absolute/artifacts`, and verify real packages with `node scripts/settings-consumer-check.cjs /absolute/artifacts/manifest.json`. Install Playwright Chromium before the consumer run. Publish the runtime closure and SDK before pinning another repository to the released registry versions.
