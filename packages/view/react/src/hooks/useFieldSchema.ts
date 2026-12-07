import { useContext } from 'react'
import { SchemaContext } from '../shared'
import { Schema } from '@w-sue/schema-core-schema'

export const useFieldSchema = (): Schema => {
  return useContext(SchemaContext)
}
