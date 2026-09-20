---
order: 2
---

# ObjectField

## Description

As @sue/schema-core's createObjectField React implementation, it is a bridge component specifically used to bind ViewModel and input controls, ObjectField component Property reference IFieldFactoryProps

<Alert>
When we use the ObjectField component, we must remember to pass the name attribute. At the same time, use render props to organize sub-components
</Alert>

## Signature

```ts
type ObjectField = React.FC<React.PropsWithChildren<IFieldFactoryProps>>
```

## Custom component use case

```tsx
import React from 'react'
import { createForm, ObjectField as ObjectFieldType } from '@sue/schema-core'
import {
  FormProvider,
  Field,
  ObjectField,
  useField,
  observer,
} from '@sue/schema-react'
import { Input, Button, Space } from '@sue/design-web-react'

const form = createForm()

const ObjectComponent = observer(() => {
  const field = useField<ObjectFieldType>()
  return (
    <>
      <div>
        {Object.keys(field.value || {}).map((key) => (
          <div key={key} style={{ display: 'flex-block', marginBottom: 10 }}>
            <Space>
              <Field name={key} component={[Input, { placeholder: key }]} />
              <Button
                onClick={() => {
                  field.removeProperty(key)
                }}
              >
                Remove
              </Button>
            </Space>
          </div>
        ))}
      </div>
      <Space>
        <Field
          name="propertyName"
          basePath={''}
          required
          component={[Input, { placeholder: 'Property Name' }]}
        />
        <Button
          onClick={() => {
            const name = form.values.propertyName
            if (name && !form.existValuesIn(`${field.path}.${name}`)) {
              field.addProperty(name, '')
              form.deleteValuesIn('propertyName')
            }
          }}
        >
          Add
        </Button>
      </Space>
    </>
  )
})

export default () => (
  <FormProvider form={form}>
    <ObjectField name="object" component={[ObjectComponent]} />
  </FormProvider>
)
```

## RenderProps use cases

```tsx
import React from 'react'
import { createForm } from '@sue/schema-core'
import { FormProvider, Field, ObjectField } from '@sue/schema-react'
import { Input, Button, Space } from '@sue/design-web-react'

const form = createForm()

export default () => (
  <FormProvider form={form}>
    <ObjectField name="object">
      {(field) => {
        return (
          <>
            <div>
              {Object.keys(field.value || {}).map((key) => (
                <div
                  key={key}
                  style={{ display: 'flex-block', marginBottom: 10 }}
                >
                  <Space>
                    <Field
                      name={key}
                      component={[Input, { placeholder: key }]}
                    />
                    <Button
                      onClick={() => {
                        field.removeProperty(key)
                      }}
                    >
                      Remove
                    </Button>
                  </Space>
                </div>
              ))}
            </div>
            <Space>
              <Field
                name="propertyName"
                basePath={''}
                required
                component={[Input, { placeholder: 'Property Name' }]}
              />
              <Button
                onClick={() => {
                  const name = form.values.propertyName
                  if (name && !form.existValuesIn(`${field.path}.${name}`)) {
                    field.addProperty(name, '')
                    form.deleteValuesIn('propertyName')
                  }
                }}
              >
                Add
              </Button>
            </Space>
          </>
        )
      }}
    </ObjectField>
  </FormProvider>
)
```
