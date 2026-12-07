import { ISchema } from '@w-sue/schema-view-react'

export const Segmented: ISchema = {
  type: 'object',
  properties: {
    block: {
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
