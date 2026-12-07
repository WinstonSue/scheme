import { ISchema } from '@w-sue/schema-view-react'

export const Mentions: ISchema = {
  type: 'object',
  properties: {
    placeholder: {
      'x-decorator': 'FormItem',
      'x-component': 'Input',
      type: 'string',
    },
    prefix: {
      'x-decorator': 'FormItem',
      'x-component': 'Input',
      type: 'string',
    },
    options: {
      'x-decorator': 'FormItem',
      'x-component': 'DataSourceSetter',
    },
  },
}
