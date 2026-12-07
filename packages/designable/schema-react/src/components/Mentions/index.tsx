import React from 'react'
import { Mentions as SchemaComponent } from '@w-sue/schema-extend-react'
import { createBehavior, createResource } from '@designable/core'
import { DnFC } from '@designable/react'
import { createFieldSchema } from '../Field'
import { AllSchemas } from '../../schemas'
import { AllLocales } from '../../locales'

export const Mentions: DnFC<React.ComponentProps<typeof SchemaComponent>> =
  SchemaComponent
Mentions.Behavior = createBehavior({
  name: 'Mentions',
  extends: ['Field'],
  selector: (node) => node.props['x-component'] === 'Mentions',
  designerProps: { propsSchema: createFieldSchema(AllSchemas.Mentions) },
  designerLocales: AllLocales.Mentions,
})
Mentions.Resource = createResource({
  icon: 'InputSource',
  elements: [
    {
      componentName: 'Field',
      props: {
        type: 'string',
        title: 'Mentions',
        'x-decorator': 'FormItem',
        'x-component': 'Mentions',
      },
    },
  ],
})
