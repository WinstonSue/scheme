import { ISchema } from '@w-sue/schema-view-react'

export const ColorPicker: ISchema = {
  type: 'object',
  properties: {
    allowClear: {
      'x-decorator': 'FormItem',
      'x-component': 'Switch',
      type: 'boolean',
    },
    showText: {
      'x-decorator': 'FormItem',
      'x-component': 'Switch',
      type: 'boolean',
    },
    mode: {
      'x-decorator': 'FormItem',
      'x-component': 'Select',
      type: 'string',
      enum: ['single', 'gradient'],
      'x-component-props': {
        defaultValue: 'single',
      },
    },
    format: {
      'x-decorator': 'FormItem',
      'x-component': 'Select',
      type: 'string',
      enum: ['hex', 'rgb', 'hsb'],
    },
  },
}
