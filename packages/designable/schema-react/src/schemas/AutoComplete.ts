import { ISchema } from '@w-sue/schema-view-react'

export const AutoComplete: ISchema = {
  type: 'object',
  properties: {
    placeholder: {
      'x-decorator': 'FormItem',
      'x-component': 'Input',
      type: 'string',
    },
    allowClear: {
      'x-decorator': 'FormItem',
      'x-component': 'Switch',
      type: 'boolean',
    },
    options: {
      'x-decorator': 'FormItem',
      'x-component': 'DataSourceSetter',
    },
  },
}
