import { useContext } from 'react'
import { Form } from '@w-sue/schema-core-engine'
import { FormContext } from '../shared'

export const useForm = <T extends object = any>(): Form<T> => {
  return useContext(FormContext)
}
