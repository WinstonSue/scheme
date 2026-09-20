import { inject, ref, type Ref } from 'vue'
import { Form } from '@sue/schema-core'
import { FormSymbol } from '../shared/context'

export const useForm = (): Ref<Form> => {
  const form = inject(FormSymbol, ref())
  return form
}
