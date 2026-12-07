import type { ISchema } from '@w-sue/schema-core-schema'

export type SettingValue = string | number | boolean | undefined
export type CommitMode = 'change' | 'blur' | 'enter-blur' | 'manual'
export interface ControlAttributes {
  attributes?: Record<string, string | number | boolean | undefined>
}
export interface ControlProps {
  text: ControlAttributes & {
    placeholder?: string
    maxLength?: number
    multiline?: boolean
  }
  number: ControlAttributes & {
    min?: number
    max?: number
    step?: number
    precision?: number
  }
  select: ControlAttributes & { multiple?: false; mixedLabel?: string }
  checkbox: ControlAttributes
  color: ControlAttributes
  range: ControlAttributes & { min?: number; max?: number; step?: number }
}
export interface FieldState {
  mixed?: boolean
  inherited?: boolean
  source?: string
  readonly?: boolean
  unsupported?: boolean
}
export interface SettingOption<V = SettingValue> {
  value: V
  label: string
  disabled?: boolean
}
export type Dynamic<V, T, C> = V | ((values: Readonly<T>, context: C) => V)
type EditorFor<V> = NonNullable<V> extends boolean
  ? 'checkbox'
  : NonNullable<V> extends number
  ? 'number' | 'range'
  : 'text' | 'select' | 'color'
export type SettingField<T, C, R = ControlProps> = {
  [K in Extract<keyof T, string>]: {
    [E in Extract<keyof R, string>]: E extends keyof ControlProps
      ? E extends EditorFor<T[K]>
        ? FieldDefinition<T, C, K, E, R[E]>
        : never
      : FieldDefinition<T, C, K, E, R[E]>
  }[Extract<keyof R, string>]
}[Extract<keyof T, string>]
export interface FieldDefinition<T, C, K extends keyof T, E extends string, P> {
  key: K
  editor: E
  label?: Dynamic<string, T, C>
  description?: Dynamic<string, T, C>
  group?: string
  commit?: CommitMode
  props?: P
  options?: Dynamic<readonly SettingOption<T[K]>[], T, C>
  visible?: Dynamic<boolean, T, C>
  disabled?: Dynamic<boolean, T, C>
  validate?(value: T[K], values: Readonly<T>, context: C): string | undefined
}
export interface SettingsDefinition<T, C = void, R = ControlProps> {
  fields: readonly SettingField<T, C, R>[]
  groups?: readonly { id: string; label?: string }[]
}
export type SettingsChange<T> = {
  [K in Extract<keyof T, string>]:
    | { key: K; kind: 'set'; value: T[K] }
    | { key: K; kind: 'reset' }
}[Extract<keyof T, string>]
export interface SettingsRequest<T> {
  identity: string
  revision?: unknown
  changes: readonly SettingsChange<T>[]
}
export type CommitResult = void | {
  status: 'accepted' | 'rejected'
  message?: string
}
export function defineSettings<T, C = void, R = ControlProps>(
  definition: SettingsDefinition<T, C, R>
): SettingsDefinition<T, C, R> {
  const keys = definition.fields.map((field) => field.key)
  if (new Set(keys).size !== keys.length)
    throw new Error('Duplicate settings field key')
  return definition
}
export function resolveSetting<V, T, C>(
  value: Dynamic<V, T, C>,
  values: Readonly<T>,
  context: C
): V {
  return typeof value === 'function'
    ? (value as (v: Readonly<T>, c: C) => V)(values, context)
    : value
}
/** Visibility is presentation only: hidden fields retain their values. */
export function settingsToSchema<T, C, R>(
  definition: SettingsDefinition<T, C, R>,
  values: T,
  context: C
): ISchema & { properties: Record<string, ISchema> } {
  return {
    type: 'object',
    properties: Object.fromEntries(
      definition.fields.map((field) => [
        field.key,
        {
          type:
            typeof values[field.key] === 'number'
              ? 'number'
              : typeof values[field.key] === 'boolean'
              ? 'boolean'
              : 'string',
          'x-component': field.editor,
          'x-display':
            field.visible !== undefined &&
            !resolveSetting(field.visible, values, context)
              ? 'hidden'
              : 'visible',
          'x-disabled':
            field.disabled !== undefined &&
            resolveSetting(field.disabled, values, context),
          'x-component-props': field.props,
        },
      ])
    ),
  }
}
