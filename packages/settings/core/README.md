# @w-sue/schema-settings-core

Typed, host-independent settings declarations. Fields use flat view-model keys; domain paths, inheritance resolution, persistence and transactions belong to the host.

```ts
import { defineSettings, settingsToSchema } from '@w-sue/schema-settings-core'

const definition = defineSettings<{ width: number; enabled: boolean }>({
  fields: [
    { key: 'enabled', editor: 'checkbox', label: 'Enabled' },
    {
      key: 'width',
      editor: 'number',
      label: 'Width',
      props: { min: 80, max: 2000 },
      visible: (values) => values.enabled,
    },
  ],
})
settingsToSchema(definition, { width: 240, enabled: false }, undefined)
```

`SettingsRequest<T>` carries the target identity, an opaque host revision and typed `set`/`reset` changes. Reset means clearing a local override, rather than writing an effective default. Mixed values, inherited sources and readonly/unsupported states are metadata and never enter serialized values. Hidden fields retain their values.

Pass a custom control-props registry as the third generic argument to `defineSettings<TValues, TContext, TControls>()`; both control names and props are checked. Duplicate field keys are rejected. Definitions are TypeScript source, with no user-supplied expression evaluation.
