# NumberPicker

> 数字输入框

## Markup Schema 案例

```tsx
import React from 'react'
import { NumberPicker, FormItem, FormButtonGroup, Submit } from '@sue/schema-extend-react'
import { createForm } from '@sue/schema-core'
import { FormProvider, createSchemaField } from '@sue/schema-view-react'

const SchemaField = createSchemaField({
  components: {
    NumberPicker,
    FormItem,
  },
})

const form = createForm()

export default () => (
  <FormProvider form={form}>
    <SchemaField>
      <SchemaField.String
        name="input"
        title="输入框"
        x-decorator="FormItem"
        x-component="NumberPicker"
        required
        x-component-props={{
          style: {
            width: 240,
          },
        }}
      />
    </SchemaField>
    <FormButtonGroup>
      <Submit onSubmit={console.log}>提交</Submit>
    </FormButtonGroup>
  </FormProvider>
)
```

## JSON Schema 案例

```tsx
import React from 'react'
import { NumberPicker, FormItem, FormButtonGroup, Submit } from '@sue/schema-extend-react'
import { createForm } from '@sue/schema-core'
import { FormProvider, createSchemaField } from '@sue/schema-view-react'

const SchemaField = createSchemaField({
  components: {
    NumberPicker,
    FormItem,
  },
})

const form = createForm()

const schema = {
  type: 'object',
  properties: {
    input: {
      type: 'string',
      title: '输入框',
      'x-decorator': 'FormItem',
      'x-component': 'NumberPicker',
      'x-component-props': {
        style: {
          width: 240,
        },
      },
    },
  },
}

export default () => (
  <FormProvider form={form}>
    <SchemaField schema={schema} />
    <FormButtonGroup>
      <Submit onSubmit={console.log}>提交</Submit>
    </FormButtonGroup>
  </FormProvider>
)
```

## 纯 JSX 案例

```tsx
import React from 'react'
import { NumberPicker, FormItem, FormButtonGroup, Submit } from '@sue/schema-extend-react'
import { createForm } from '@sue/schema-core'
import { FormProvider, Field } from '@sue/schema-view-react'

const form = createForm()

export default () => (
  <FormProvider form={form}>
    <Field
      name="input"
      title="输入框"
      required
      decorator={[FormItem]}
      component={[
        NumberPicker,
        {
          style: {
            width: 240,
          },
        },
      ]}
    />
    <FormButtonGroup>
      <Submit onSubmit={console.log}>提交</Submit>
    </FormButtonGroup>
  </FormProvider>
)
```

## API

其余 API 参考 `@sue/design-web-react` 对应组件
