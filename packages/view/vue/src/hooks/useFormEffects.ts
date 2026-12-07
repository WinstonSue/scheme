import { onBeforeUnmount, watch } from 'vue'
import { Form } from '@w-sue/schema-core'
import { uid } from '@w-sue/schema-core-shared'
import { useForm } from './useForm'

export const useFormEffects = (effects?: (form: Form) => void): void => {
  const formRef = useForm()
  const id = uid()

  const stop = watch(
    [formRef, () => effects],
    ([form]) => {
      form.removeEffects(id)
      if (effects) {
        form.addEffects(id, effects)
      }
    },
    { immediate: true }
  )

  onBeforeUnmount(() => {
    stop()
    formRef.value.removeEffects(id)
  })
}
