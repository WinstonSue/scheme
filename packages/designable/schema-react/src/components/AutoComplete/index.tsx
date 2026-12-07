import React from 'react'
import { AutoComplete as SchemaComponent } from '@w-sue/schema-extend-react'
import { createBehavior, createResource } from '@designable/core'
import { DnFC } from '@designable/react'
import { createFieldSchema } from '../Field'
import { AllSchemas } from '../../schemas'
import { AllLocales } from '../../locales'

export const AutoComplete: DnFC<React.ComponentProps<typeof SchemaComponent>> =
  SchemaComponent
AutoComplete.Behavior = createBehavior({
  name: 'AutoComplete',
  extends: ['Field'],
  selector: (node) => node.props['x-component'] === 'AutoComplete',
  designerProps: { propsSchema: createFieldSchema(AllSchemas.AutoComplete) },
  designerLocales: AllLocales.AutoComplete,
})
AutoComplete.Resource = createResource({
  icon: 'InputSource',
  elements: [
    {
      componentName: 'Field',
      props: {
        type: 'string',
        title: 'Auto Complete',
        'x-decorator': 'FormItem',
        'x-component': 'AutoComplete',
      },
    },
  ],
})
