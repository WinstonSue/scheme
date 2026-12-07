import React, {
  Fragment,
  createContext,
  useContext,
  useEffect,
  useId,
  useMemo,
  useRef,
  useState,
} from 'react'
import { createForm } from '@w-sue/schema-core-engine'
import { FormProvider, createSchemaField } from '@w-sue/schema-view-react'
import {
  resolveSetting,
  settingsToSchema,
  type CommitMode,
  type CommitResult,
  type ControlProps,
  type FieldState,
  type SettingOption,
  type SettingsChange,
  type SettingsDefinition,
  type SettingsRequest,
} from '@w-sue/schema-settings-core'
export * from '@w-sue/schema-settings-core'

export interface SettingEditorProps<V = unknown, P = Record<string, unknown>> {
  value: V
  props: P
  disabled: boolean
  state: FieldState
  identity: string
  label: string
  commit: CommitMode
  options: readonly SettingOption<unknown>[]
  onCommit(value: V): void
  onReset(): void
}
const SettingsCommitContext = createContext<
  | ((
      changes: readonly SettingsChange<Record<string, unknown>>[]
    ) => Promise<void>)
  | undefined
>(undefined)
/** Available to custom controls and action slots; all fields in one request are validated before committing. */
export function useSettingsCommit<T>() {
  const commit = useContext(SettingsCommitContext)
  if (!commit) throw new Error('useSettingsCommit requires ConfigPanel')
  return commit as (changes: readonly SettingsChange<T>[]) => Promise<void>
}
const SettingsRenderContext = createContext<Record<string, React.ReactNode>>({})
const SettingsSchemaField = createSchemaField({
  components: {
    SettingsEditor: ({ fieldKey }: { fieldKey: string }) => (
      <>{useContext(SettingsRenderContext)[fieldKey]}</>
    ),
  },
})
export type SettingsComponents<R> = {
  [E in keyof R]?: React.ComponentType<SettingEditorProps<any, R[E]>>
}
export interface ConfigPanelProps<T, C = void, R = ControlProps> {
  definition: SettingsDefinition<T, C, R>
  values: T
  identity: string
  revision?: unknown
  context?: C
  disabled?: boolean
  fieldStates?: Partial<Record<keyof T, FieldState>>
  onCommit(request: SettingsRequest<T>): CommitResult | Promise<CommitResult>
  components?: SettingsComponents<R>
  renderField?(field: {
    key: string
    label: string
    description: string
    editor: React.ReactNode
    state: FieldState
  }): React.ReactNode
  renderGroup?(group: {
    id: string
    label?: string
    children: React.ReactNode
  }): React.ReactNode
  slots?: Partial<Record<Extract<keyof T, string>, React.ReactNode>>
  children?: React.ReactNode
}

/** Host changes hydrate a private form. Only explicit editor events commit to the host. */
export function ConfigPanel<T extends object, C = void, R = ControlProps>(
  props: ConfigPanelProps<T, C, R>
) {
  const permissionKey = JSON.stringify(
    props.definition.fields.map((f) => [
      f.key,
      props.fieldStates?.[f.key]?.readonly,
      props.fieldStates?.[f.key]?.unsupported,
      f.disabled === undefined
        ? false
        : resolveSetting(f.disabled, props.values, props.context as C),
    ])
  )
  return (
    <PanelSession
      key={`${props.identity}:${!!props.disabled}:${permissionKey}`}
      {...props}
    />
  )
}

function PanelSession<T extends object, C, R>(
  props: ConfigPanelProps<T, C, R>
) {
  const form = useMemo(() => createForm({ values: { ...props.values } }), [])
  const latest = useRef(props)
  latest.current = props
  const alive = useRef(true)
  const sequence = useRef(0)
  const [error, setError] = useState<string>()
  const [pending, setPending] = useState(0)
  const [epochs, setEpochs] = useState<Record<string, number>>({})
  useEffect(() => {
    alive.current = true
    return () => {
      alive.current = false
    }
  }, [])
  useEffect(() => {
    form.setValues({ ...props.values }, 'overwrite')
  }, [form, props.values, props.revision])
  const submit = async (changes: readonly SettingsChange<T>[]) => {
    const current = latest.current
    if (!alive.current || current.disabled) return
    const valid: SettingsChange<T>[] = []
    for (const change of changes) {
      const field = current.definition.fields.find((f) => f.key === change.key)
      const state = current.fieldStates?.[change.key]
      if (
        !field ||
        state?.readonly ||
        state?.unsupported ||
        (field.disabled !== undefined &&
          resolveSetting(field.disabled, current.values, current.context as C))
      )
        return
      if (change.kind === 'set') {
        const failure = field.validate?.(
          change.value as never,
          current.values,
          current.context as C
        )
        if (failure) {
          setError(failure)
          return
        }
        if (
          state?.mixed ||
          !Object.is(current.values[change.key], change.value)
        )
          valid.push(change)
      } else if (!state?.inherited) valid.push(change)
    }
    if (!valid.length) return
    const ticket = ++sequence.current
    setPending((n) => n + 1)
    try {
      const result = await current.onCommit({
        identity: current.identity,
        revision: current.revision,
        changes: valid,
      })
      if (alive.current && ticket === sequence.current) {
        setError(
          result?.status === 'rejected'
            ? result.message ?? 'Edit rejected'
            : undefined
        )
        if (result?.status === 'rejected')
          setEpochs((previous) => ({
            ...previous,
            ...Object.fromEntries(
              valid.map((change) => [
                change.key,
                (previous[String(change.key)] ?? 0) + 1,
              ])
            ),
          }))
      }
    } catch (reason) {
      if (alive.current && ticket === sequence.current) {
        setError(reason instanceof Error ? reason.message : String(reason))
        setEpochs((previous) => ({
          ...previous,
          ...Object.fromEntries(
            valid.map((change) => [
              change.key,
              (previous[String(change.key)] ?? 0) + 1,
            ])
          ),
        }))
      }
    } finally {
      if (alive.current) setPending((n) => n - 1)
    }
  }
  const schema = settingsToSchema(
    props.definition,
    props.values,
    props.context as C
  )
  const fields = props.definition.fields
    .map((field) => {
      const state = props.fieldStates?.[field.key] ?? {}
      const label =
        field.label === undefined
          ? ''
          : resolveSetting(field.label, props.values, props.context as C)
      const description =
        field.description === undefined
          ? ''
          : resolveSetting(field.description, props.values, props.context as C)
      const hidden =
        state.unsupported ||
        (field.visible !== undefined &&
          !resolveSetting(field.visible, props.values, props.context as C))
      if (hidden) return null
      const editorProps: SettingEditorProps = {
        value: props.values[field.key],
        props: (field.props ?? {}) as Record<string, unknown>,
        disabled: !!(
          props.disabled ||
          state.readonly ||
          (field.disabled !== undefined &&
            resolveSetting(field.disabled, props.values, props.context as C))
        ),
        state,
        identity: props.identity,
        label,
        commit:
          field.commit ??
          (field.editor === 'number' || field.editor === 'text'
            ? 'enter-blur'
            : 'change'),
        options: field.options
          ? resolveSetting(field.options, props.values, props.context as C)
          : [],
        onCommit: (value) => {
          void submit([
            { key: field.key, kind: 'set', value } as SettingsChange<T>,
          ])
        },
        onReset: () => {
          void submit([{ key: field.key, kind: 'reset' } as SettingsChange<T>])
        },
      }
      const Custom = props.components?.[field.editor] as
        | React.ComponentType<SettingEditorProps>
        | undefined
      const editor =
        props.slots?.[field.key] ??
        (Custom ? (
          <Custom key={epochs[String(field.key)] ?? 0} {...editorProps} />
        ) : (
          <DefaultEditor
            key={epochs[String(field.key)] ?? 0}
            {...editorProps}
            editor={field.editor}
          />
        ))
      const node = props.renderField ? (
        props.renderField({
          key: String(field.key),
          label,
          description,
          editor,
          state,
        })
      ) : (
        <>
          <label>
            {label}
            {editor}
          </label>
          {description && <p>{description}</p>}
        </>
      )
      return {
        group: field.group,
        key: String(field.key),
        node,
        schemaNode: (
          <SettingsSchemaField
            schema={{
              type: 'object',
              properties: {
                [field.key]: {
                  ...schema.properties?.[field.key],
                  'x-component': 'SettingsEditor',
                  'x-component-props': { fieldKey: String(field.key) },
                },
              },
            }}
          />
        ),
      }
    })
    .filter((field): field is NonNullable<typeof field> => field !== null)
  const groupIds = [
    ...new Set([
      ...(props.definition.groups?.map((g) => g.id) ?? []),
      ...fields.map((f) => f.group ?? ''),
    ]),
  ]
  return (
    <SettingsCommitContext.Provider
      value={
        submit as (
          changes: readonly SettingsChange<Record<string, unknown>>[]
        ) => Promise<void>
      }
    >
      <SettingsRenderContext.Provider
        value={Object.fromEntries(
          fields.map((field) => [field.key, field.node])
        )}
      >
        <FormProvider form={form}>
          {groupIds.map((id) => {
            const children = fields
              .filter((f) => (f.group ?? '') === id)
              .map((f) => <Fragment key={f.key}>{f.schemaNode}</Fragment>)
            const group = props.definition.groups?.find((g) => g.id === id)
            return (
              <Fragment key={id}>
                {props.renderGroup
                  ? props.renderGroup({ id, label: group?.label, children })
                  : children}
              </Fragment>
            )
          })}
          {props.children}
          {error && (
            <span role="alert" data-settings-pending={pending > 0 || undefined}>
              {error}
            </span>
          )}
        </FormProvider>
      </SettingsRenderContext.Provider>
    </SettingsCommitContext.Provider>
  )
}

function DefaultEditor({
  editor,
  ...input
}: SettingEditorProps & { editor: string }) {
  const id = useId()
  const [draft, setDraft] = useState(() =>
    input.state.mixed || input.value === undefined ? '' : String(input.value)
  )
  const [invalid, setInvalid] = useState(false)
  const dirty = useRef(false)
  const composing = useRef(false)
  const alive = useRef(true)
  const latest = useRef(input)
  latest.current = input
  useEffect(() => {
    alive.current = true
    return () => {
      alive.current = false
    }
  }, [])
  useEffect(() => {
    if (!dirty.current)
      setDraft(
        input.state.mixed || input.value === undefined
          ? ''
          : String(input.value)
      )
  }, [input.value, input.state.mixed])
  const reset = () => {
    dirty.current = false
    setInvalid(false)
    setDraft(
      latest.current.state.mixed || latest.current.value === undefined
        ? ''
        : String(latest.current.value)
    )
  }
  const commit = (blur = false) => {
    if (
      !alive.current ||
      latest.current.disabled ||
      composing.current ||
      !dirty.current
    )
      return
    const value =
      editor === 'number' ? (draft.trim() ? Number(draft) : NaN) : draft
    const { min, max, precision } = input.props as ControlProps['number']
    if (
      editor === 'number' &&
      (!Number.isFinite(value) ||
        (min !== undefined && Number(value) < min) ||
        (max !== undefined && Number(value) > max))
    ) {
      if (blur) reset()
      else setInvalid(true)
      return
    }
    dirty.current = false
    setInvalid(false)
    input.onCommit(
      editor === 'number' && precision !== undefined
        ? Number(Number(value).toFixed(precision))
        : value
    )
  }
  const {
    attributes,
    mixedLabel: _mixedLabel,
    ...controlProps
  } = input.props as ControlProps['text'] & { mixedLabel?: string }
  const dom = {
    ...attributes,
    ...controlProps,
    disabled: input.disabled,
    'aria-label':
      typeof attributes?.['aria-label'] === 'string'
        ? attributes['aria-label']
        : input.label || undefined,
  }
  if (editor === 'checkbox')
    return (
      <input
        {...dom}
        type="checkbox"
        checked={!!input.value}
        ref={(node) => {
          if (node) node.indeterminate = !!input.state.mixed
        }}
        onChange={(e) => input.onCommit(e.target.checked)}
      />
    )
  if (editor === 'select')
    return (
      <select
        {...dom}
        value={input.state.mixed ? '' : String(input.value ?? '')}
        onChange={(e) =>
          input.onCommit(
            input.options.find(
              (option) => String(option.value) === e.target.value
            )?.value ?? e.target.value
          )
        }
      >
        {input.state.mixed && (
          <option value="" disabled>
            {(input.props as ControlProps['select']).mixedLabel ??
              'Mixed values'}
          </option>
        )}
        {input.options.map((option) => (
          <option
            key={String(option.value)}
            value={String(option.value)}
            disabled={option.disabled}
          >
            {option.label}
          </option>
        ))}
      </select>
    )
  if (editor === 'color' || editor === 'range')
    return (
      <input
        {...dom}
        type={editor}
        value={String(input.value ?? '')}
        onChange={(e) =>
          input.onCommit(
            editor === 'range' ? Number(e.target.value) : e.target.value
          )
        }
      />
    )
  const multiline = !!(input.props as ControlProps['text']).multiline
  const {
    multiline: _multiline,
    precision: _precision,
    ...nativeProps
  } = dom as typeof dom & { multiline?: boolean; precision?: number }
  const draftProps = {
    ...nativeProps,
    value: draft,
    'aria-invalid': invalid || undefined,
    'aria-describedby': invalid ? id : undefined,
    placeholder: input.state.mixed
      ? 'Mixed values'
      : (input.props as ControlProps['text']).placeholder,
    onCompositionStart: () => {
      composing.current = true
    },
    onCompositionEnd: () => {
      composing.current = false
      if (input.commit === 'change') commit()
    },
    onChange: (
      event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
    ) => {
      dirty.current = true
      setInvalid(false)
      setDraft(event.target.value)
      if (input.commit === 'change' && !composing.current) {
        const value =
          editor === 'number' ? Number(event.target.value) : event.target.value
        const { min, max, precision } = input.props as ControlProps['number']
        if (
          editor !== 'number' ||
          (event.target.value.trim() &&
            Number.isFinite(value) &&
            (min === undefined || Number(value) >= min) &&
            (max === undefined || Number(value) <= max))
        ) {
          dirty.current = false
          input.onCommit(
            editor === 'number' && precision !== undefined
              ? Number(Number(value).toFixed(precision))
              : value
          )
        }
      }
    },
    onBlur: () => {
      if (input.commit !== 'manual') commit(true)
    },
    onKeyDown: (event: React.KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault()
        event.stopPropagation()
        reset()
      }
      if (
        event.key === 'Enter' &&
        !multiline &&
        !event.nativeEvent.isComposing &&
        input.commit === 'enter-blur'
      ) {
        event.preventDefault()
        event.stopPropagation()
        commit()
      }
    },
  }
  return (
    <>
      {multiline ? (
        <textarea {...draftProps} />
      ) : (
        <input {...draftProps} type={editor === 'number' ? 'number' : 'text'} />
      )}
      {invalid && (
        <span id={id} role="alert">
          Enter a valid number within range
        </span>
      )}
    </>
  )
}
