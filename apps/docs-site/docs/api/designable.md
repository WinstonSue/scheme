# Designable API

Visual schema designer packages:

- `@designable/core` — engine, `TreeNode`, viewport
- `@designable/react` — React designer shells
- `@designable/schema-react` — Sue Design Web materials
- `@designable/schema-transformer` — tree ↔ JSON Schema
- `@designable/schema-setters` — property setters

```ts
import { transformToSchema } from '@designable/schema-transformer'
```

Designer materials now include AutoComplete, Mentions, Segmented, ColorPicker, Input.Search and Input.OTP. Rate/Slider use form adapters with readPretty support. Canvas editing, previews, Schema/JSX exports and reload share the same registrations.

Sandbox uses the same runtime theme and copied designer variables. Changing `theme` or `variables` updates the existing iframe React root, retaining its fields and local state. Use `jsAssetType="module"` for Vite ESM assets.
