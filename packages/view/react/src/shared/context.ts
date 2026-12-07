import React, { createContext } from 'react'
import { Form } from '@w-sue/schema-core-engine'
import type { GeneralField } from '@w-sue/schema-core-engine'
import { Schema } from '@w-sue/schema-core-schema'
import {
  ISchemaFieldReactFactoryOptions,
  SchemaReactComponents,
} from '../types'

const createContextCleaner = <T>(...contexts: React.Context<T>[]) => {
  return ({ children }) => {
    return contexts.reduce((buf, ctx) => {
      return React.createElement(ctx.Provider, { value: undefined }, buf)
    }, children)
  }
}

export const FormContext = createContext<Form>(null)
export const FieldContext = createContext<GeneralField>(null)
export const SchemaMarkupContext = createContext<Schema>(null)
export const SchemaContext = createContext<Schema>(null)
export const SchemaExpressionScopeContext = createContext<any>(null)
export const SchemaComponentsContext =
  createContext<SchemaReactComponents>(null)
export const SchemaOptionsContext =
  createContext<ISchemaFieldReactFactoryOptions>(null)

export const ContextCleaner = createContextCleaner(
  FieldContext,
  SchemaMarkupContext,
  SchemaContext,
  SchemaExpressionScopeContext,
  SchemaComponentsContext,
  SchemaOptionsContext
)
