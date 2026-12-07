---
order: 0
---

# Field

## Description

As @w-sue/schema-core's createField React implementation, it is a bridge component specifically used to bind ViewModel and input controls, the Field component Property reference IFieldFactoryProps

<Alert>
When we use the Field component, we must remember to pass the name attribute.
</Alert>

## Signature

```ts
type Field = React.FC<React.PropsWithChildren<IFieldFactoryProps>>
```

## Example

```tsx
import React from 'react'
import { createForm } from '@w-sue/schema-core'
import { FormProvider, Field } from '@w-sue/schema-view-react'
import { Input } from '@w-sue/design-web-react'

const form = createForm()

export default () => (
  <FormProvider form={form}>
    <Field name="input" component={[Input, { placeholder: 'Please Input' }]} />
  </FormProvider>
)
```
