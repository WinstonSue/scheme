import { useRef } from 'react'
import { unstable_useCompatEffect } from '../reactive-react'
import { Form } from '@w-sue/schema-core-engine'
import { uid } from '@w-sue/schema-core-shared'
import { useForm } from './useForm'

export const useFormEffects = (effects?: (form: Form) => void) => {
  const form = useForm()
  const idRef = useRef(uid())
  const effectsRef = useRef(effects)
  effectsRef.current = effects
  unstable_useCompatEffect(() => {
    const id = idRef.current
    form.removeEffects(id)
    form.addEffects(id, (next) => {
      effectsRef.current?.(next)
    })
    return () => {
      form.removeEffects(id)
    }
  }, [form, effects])
}
