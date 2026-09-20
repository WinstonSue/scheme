# Quick Start

## Install Dependencies

### Install the Core Library

To use Schema, you must use @sue/schema-core, which is responsible for managing the status of the form, form verification, linkage, and so on.

```bash
$ npm install --save @sue/schema-core
```

### Install UI Bridge Library

The kernel alone is not enough. We also need a UI library to access kernel data to achieve the final form interaction effect. For users of different frameworks, we have different bridge libraries.

**React users**

```bash
$ npm install --save @sue/schema-view-react
```

**Vue users**

```bash
$ npm install --save @sue/schema-view-vue
```

### Install component library

Schema adapters wrap [Sue Design Web](https://www.npmjs.com/package/@sue/design-web-react) so forms can use the same `x-component` names while rendering Sue components. The adapters are **not** Ant Design compatible.

**React users**

```bash
$ npm install --save @sue/design-web-react @sue/design-spec @sue/schema-extend-react
```

**Vue users**

```bash
$ npm install --save @sue/design-web-vue @sue/design-spec @sue/schema-extend-vue
```

Peer ranges: Vue `^3.5.0`, React `^19.0.0`, `@sue/design-web-*@^0.0.6`.

## Import Dependencies

Use ES Module import syntax to import dependencies

```ts
import React from 'react'
import { createForm } from '@sue/schema-core'
import { FormProvider, Field } from '@sue/schema-view-react'
import { FormItem, Input } from '@sue/schema-extend-react'
import '@sue/design-spec/reset.css'
import '@sue/design-web-react/dist/sue.css'
```

## Example

```tsx
import React from 'react'
import { createRoot } from 'react-dom/client'
import { createForm } from '@sue/schema-core'
import { FormProvider, FormConsumer, Field } from '@sue/schema-view-react'
import {
  FormItem,
  FormLayout,
  Input,
  FormButtonGroup,
  Submit,
} from '@sue/schema-extend-react'
import '@sue/design-spec/reset.css'
import '@sue/design-web-react/dist/sue.css'

const form = createForm()

export default () => {
  return (
    <FormProvider form={form}>
      <FormLayout layout="vertical">
        <Field
          name="input"
          title="Input box"
          required
          initialValue="Hello world"
          decorator={[FormItem]}
          component={[Input]}
        />
      </FormLayout>
      <FormConsumer>
        {() => (
          <div
            style={{
              marginBottom: 20,
              padding: 5,
              border: '1px dashed #666',
            }}
          >
            Real-time response：{form.values.input}
          </div>
        )}
      </FormConsumer>
      <FormButtonGroup>
        <Submit onSubmit={console.log}>submit</Submit>
      </FormButtonGroup>
    </FormProvider>
  )
}

createRoot(document.getElementById('root')!).render(<App />)
```

From the above examples, we can learn a lot:

- createForm is used to create the core domain model of the form.
- The `FormProvider` component is used as the entrance to the view layer bridge form model.
- The `FormLayout` component is a component used to control the style of `FormItem` in batches.
- The `Field` component is a component used to undertake common fields.
- The `FormConsumer` component exists as a responder of a responsive model.
- The `FormButtonGroup` component exists as a form button group container.
- The `Submit` component exists as an action trigger for form submission.

If you previously used `@schema/antd`, `@schema/antdv` or `@schema/next`, see the [migration guide](/guide/migration).
