import { createForm, Form } from '@w-sue/schema-core'
import { markRaw } from 'vue'

const createRawForm = (...args: Parameters<typeof createForm>): Form => {
  const form = createForm(...args)
  return markRaw(form) as Form
}

export { createRawForm as createForm }
