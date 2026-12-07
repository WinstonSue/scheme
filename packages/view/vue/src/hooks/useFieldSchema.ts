import { inject, ref, type Ref } from 'vue'
import type { Schema } from '@w-sue/schema-core-schema'
import { SchemaSymbol } from '../shared/context'

export const useFieldSchema = (): Ref<Schema | undefined> => {
  return inject(SchemaSymbol, ref()) as Ref<Schema | undefined>
}
