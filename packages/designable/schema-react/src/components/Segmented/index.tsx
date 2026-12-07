import React from 'react'
import { Segmented as SchemaComponent } from '@w-sue/schema-extend-react'
import { createBehavior, createResource } from '@designable/core'
import { DnFC } from '@designable/react'
import { createFieldSchema } from '../Field'
import { AllSchemas } from '../../schemas'
import { AllLocales } from '../../locales'

export const Segmented: DnFC<React.ComponentProps<typeof SchemaComponent>> =
  SchemaComponent
Segmented.Behavior = createBehavior({
  name: 'Segmented',
  extends: ['Field'],
  selector: (node) => node.props['x-component'] === 'Segmented',
  designerProps: { propsSchema: createFieldSchema(AllSchemas.Segmented) },
  designerLocales: AllLocales.Segmented,
})
Segmented.Resource = createResource({
  icon: 'InputSource',
  elements: [
    {
      componentName: 'Field',
      props: {
        type: 'string',
        title: 'Segmented',
        'x-decorator': 'FormItem',
        'x-component': 'Segmented',
        'x-component-props': {
          options: [
            { label: 'Option A', value: 'a' },
            { label: 'Option B', value: 'b' },
          ],
        },
      },
    },
  ],
})
