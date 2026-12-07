import { useContext } from 'react'
import type { GeneralField } from '@w-sue/schema-core-engine'
import { FieldContext } from '../shared'

export const useField = <T = GeneralField>(): T => {
  return useContext(FieldContext) as any
}
