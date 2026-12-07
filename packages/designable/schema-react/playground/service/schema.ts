import { Engine } from '@designable/core'
import {
  transformToSchema,
  transformToTreeNode,
} from '@designable/schema-transformer'
import { message } from '@w-sue/design-web-react'

export const saveSchema = (designer: Engine) => {
  localStorage.setItem(
    'schema-schema',
    JSON.stringify(transformToSchema(designer.getCurrentTree()))
  )
  message.success('Save Success')
}

export const loadInitialSchema = (designer: Engine) => {
  try {
    designer.setCurrentTree(
      transformToTreeNode(JSON.parse(localStorage.getItem('schema-schema')))
    )
  } catch {}
}
