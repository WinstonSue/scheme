import React from 'react'
import { ColorPicker as SchemaComponent } from '@w-sue/schema-extend-react'
import { createBehavior, createResource } from '@designable/core'
import { DnFC } from '@designable/react'
import { createFieldSchema } from '../Field'
import { AllSchemas } from '../../schemas'
import { AllLocales } from '../../locales'

export const ColorPicker: DnFC<React.ComponentProps<typeof SchemaComponent>> =
  SchemaComponent
ColorPicker.Behavior = createBehavior({
  name: 'ColorPicker',
  extends: ['Field'],
  selector: (node) => node.props['x-component'] === 'ColorPicker',
  designerProps: { propsSchema: createFieldSchema(AllSchemas.ColorPicker) },
  designerLocales: AllLocales.ColorPicker,
})
ColorPicker.Resource = createResource({
  icon: 'InputSource',
  elements: [
    {
      componentName: 'Field',
      props: {
        title: 'Color Picker',
        'x-decorator': 'FormItem',
        'x-component': 'ColorPicker',
        'x-component-props': { mode: 'single' },
      },
    },
  ],
})
