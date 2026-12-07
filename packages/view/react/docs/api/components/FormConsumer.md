---
order: 7
---

# FormConsumer

## Description

The form response consumer is specifically used to monitor the data changes of the form model to implement various UI response components. The use method is render props.

When the dependent data in the callback function changes, the callback function will be re-rendered

## Signature

```ts
type FormConsumer = React.FC<{ children: (form: Form) => React.ReactNode }>
```

Form reference Form

## Example

```tsx
import React from 'react'
import { createForm } from '@w-sue/schema-core'
import { FormProvider, FormConsumer, Field } from '@w-sue/schema-view-react'
import { Input } from '@w-sue/design-web-react'

const form = createForm()

export default () => (
  <FormProvider form={form}>
    <Field name="input" component={[Input]} />
    <FormConsumer>{(form) => form.values.input}</FormConsumer>
  </FormProvider>
)
```
