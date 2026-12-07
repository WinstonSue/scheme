import { ISchema } from '@w-sue/schema-view-react'
import { Input } from './Input'
export const Password: ISchema = {
  type: 'object',
  properties: {
    ...(Input.properties as any),
    checkStrength: {
      type: 'boolean',
      'x-decorator': 'FormItem',
      'x-component': 'Switch',
    },
  },
}
