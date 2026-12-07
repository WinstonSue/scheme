# View API

## React

```ts
import { FormProvider, Field, FormConsumer } from '@w-sue/schema-view-react'
```

`FormProvider` mounts a form created by `createForm`. `Field` maps schema or JSX field props onto the core field graph.

## Vue

```ts
import { FormProvider, Field, RecursionField } from '@w-sue/schema-view-vue'
```

Vue packages ship type artefacts in `type-artefacts/` and keep `vue` as a peer dependency (`^3.5.0`).

## Grid

`@w-sue/schema-view-grid` is the shared layout engine used by both view layers.
