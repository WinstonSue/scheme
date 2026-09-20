// @ts-nocheck
import {
  CopyOutlined,
  DeleteOutlined,
  DownOutlined,
  MenuOutlined,
  PlusOutlined,
  UpOutlined,
} from '../__builtins__/icons'
import { ArrayField } from '@sue/schema-core'
import { Schema, useField, useFieldSchema } from '@sue/schema-view-vue'
import { clone, isUndef, isValid } from '@sue/schema-core-shared'
import { Button } from '@sue/design-web-vue'
import cls from 'classnames'
import { defineComponent, provide, inject, ref, PropType, InjectionKey } from 'vue'
import { usePrefixCls } from '../__builtins__'

export interface IArrayBaseAdditionProps {
  title?: string
  method?: 'push' | 'unshift'
  defaultValue?: any
  disabled?: boolean
  [key: string]: any
}

export interface IArrayBaseOperationProps {
  title?: string
  index?: number
  disabled?: boolean
  [key: string]: any
}

export interface IArrayBaseContext {
  props: IArrayBaseProps
  field: ArrayField
  schema: Schema
}

export interface IArrayBaseItemProps {
  index: number
  record: ((index: number) => Record<string, any>) | Record<string, any>
}

export interface IArrayBaseProps {
  disabled?: boolean
  onAdd?: (index: number) => void
  onCopy?: (index: number) => void
  onRemove?: (index: number) => void
  onMoveDown?: (index: number) => void
  onMoveUp?: (index: number) => void
}

const ArrayBaseContextKey: InjectionKey<IArrayBaseContext> = Symbol('ArrayBaseContext')
const ItemContextKey: InjectionKey<IArrayBaseItemProps> = Symbol('ArrayBaseItemContext')

const useArray = () => inject(ArrayBaseContextKey)
const useIndex = (index?: number) => {
  const ctx = inject(ItemContextKey, null)
  return ctx ? ctx.index : index
}
const useRecord = (record?: number) => {
  const ctx = inject(ItemContextKey, null)
  const val = ctx ? ctx.record : record
  return typeof val === 'function' ? val(ctx?.index) : val
}

const getSchemaDefaultValue = (schema: Schema): any => {
  if (schema?.type === 'array') return []
  if (schema?.type === 'object') return {}
  if (schema?.type === 'void') {
    for (const key in schema.properties) {
      const value = getSchemaDefaultValue((schema.properties as any)[key])
      if (isValid(value)) return value
    }
  }
}

const getDefaultValue = (defaultValue: any, schema: Schema): any => {
  if (isValid(defaultValue)) return clone(defaultValue)
  if (Array.isArray(schema?.items))
    return getSchemaDefaultValue((schema?.items as any)[0])
  return getSchemaDefaultValue(schema?.items as Schema)
}

export const ArrayBase = defineComponent({
  name: 'ArrayBase',
  props: {
    disabled: Boolean,
    onAdd: Function as PropType<(index: number) => void>,
    onCopy: Function as PropType<(index: number) => void>,
    onRemove: Function as PropType<(index: number) => void>,
    onMoveDown: Function as PropType<(index: number) => void>,
    onMoveUp: Function as PropType<(index: number) => void>,
  },
  setup(props, { slots }) {
    const field = useField<ArrayField>()
    const schema = useFieldSchema()

    provide(ArrayBaseContextKey, {
      props: props as IArrayBaseProps,
      field: field.value,
      schema: schema.value,
    })

    return () => <>{slots.default?.()}</>
  },
})

const Item = defineComponent({
  name: 'ArrayBaseItem',
  props: {
    index: { type: Number, required: true },
    record: { default: undefined },
  },
  setup(props, { slots }) {
    provide(ItemContextKey, props as IArrayBaseItemProps)
    return () => <>{slots.default?.()}</>
  },
})

const SortHandle = defineComponent({
  name: 'ArrayBaseSortHandle',
  props: {
    index: Number,
    title: String,
    disabled: Boolean,
  },
  setup(props) {
    const array = useArray()
    return () => {
      if (!array || array.field?.pattern !== 'editable') return null
      return (
        <Button
          size="small"
          class={cls(`${usePrefixCls('btn')}`, `array-base-sort-handle`)}
          disabled={props.disabled || array.props?.disabled}
          title={props.title}
          style={{ cursor: 'move' }}
        >
          <MenuOutlined />
        </Button>
      )
    }
  },
})

const Addition = defineComponent({
  name: 'ArrayBaseAddition',
  props: {
    title: String,
    method: { type: String as PropType<'push' | 'unshift'>, default: 'push' },
    defaultValue: { default: undefined },
    disabled: Boolean,
  },
  setup(props) {
    const array = useArray()
    return () => {
      if (!array) return null
      if (array.field?.pattern !== 'editable') return null
      const prefixCls = usePrefixCls('schema-array-base')
      return (
        <Button
          type="dashed"
          block
          class={`${prefixCls}-addition`}
          disabled={props.disabled || array.props?.disabled}
          onClick={() => {
            if (props.disabled || array.props?.disabled) return
            const defaultValue = getDefaultValue(props.defaultValue, array.schema)
            if (props.method === 'unshift') {
              array.field?.unshift?.(defaultValue)
              array.props?.onAdd?.(0)
            } else {
              array.field?.push?.(defaultValue)
              array.props?.onAdd?.(array.field?.value?.length - 1)
            }
          }}
        >
          <PlusOutlined />
          {props.title}
        </Button>
      )
    }
  },
})

const Copy = defineComponent({
  name: 'ArrayBaseCopy',
  props: {
    index: Number,
    title: String,
    disabled: Boolean,
  },
  setup(props) {
    const array = useArray()
    const indexRef = useIndex(props.index)
    return () => {
      if (!array) return null
      if (array.field?.pattern !== 'editable') return null
      return (
        <Button
          size="small"
          disabled={props.disabled || array.props?.disabled}
          title={props.title}
          onClick={(e: Event) => {
            e.stopPropagation()
            if (isUndef(indexRef)) return
            const value = clone(array.field?.value[indexRef!])
            array.field?.insert?.(indexRef! + 1, value)
            array.props?.onCopy?.(indexRef!)
          }}
        >
          <CopyOutlined />
        </Button>
      )
    }
  },
})

const Remove = defineComponent({
  name: 'ArrayBaseRemove',
  props: {
    index: Number,
    title: String,
    disabled: Boolean,
  },
  setup(props) {
    const array = useArray()
    const indexRef = useIndex(props.index)
    return () => {
      if (!array) return null
      if (array.field?.pattern !== 'editable') return null
      return (
        <Button
          size="small"
          disabled={props.disabled || array.props?.disabled}
          title={props.title}
          onClick={(e: Event) => {
            e.stopPropagation()
            if (isUndef(indexRef)) return
            array.field?.remove?.(indexRef!)
            array.props?.onRemove?.(indexRef!)
          }}
        >
          <DeleteOutlined />
        </Button>
      )
    }
  },
})

const MoveDown = defineComponent({
  name: 'ArrayBaseMoveDown',
  props: {
    index: Number,
    title: String,
    disabled: Boolean,
  },
  setup(props) {
    const array = useArray()
    const indexRef = useIndex(props.index)
    return () => {
      if (!array) return null
      if (array.field?.pattern !== 'editable') return null
      return (
        <Button
          size="small"
          disabled={props.disabled || array.props?.disabled}
          title={props.title}
          onClick={(e: Event) => {
            e.stopPropagation()
            if (isUndef(indexRef)) return
            array.field?.moveDown?.(indexRef!)
            array.props?.onMoveDown?.(indexRef!)
          }}
        >
          <DownOutlined />
        </Button>
      )
    }
  },
})

const MoveUp = defineComponent({
  name: 'ArrayBaseMoveUp',
  props: {
    index: Number,
    title: String,
    disabled: Boolean,
  },
  setup(props) {
    const array = useArray()
    const indexRef = useIndex(props.index)
    return () => {
      if (!array) return null
      if (array.field?.pattern !== 'editable') return null
      return (
        <Button
          size="small"
          disabled={props.disabled || array.props?.disabled}
          title={props.title}
          onClick={(e: Event) => {
            e.stopPropagation()
            if (isUndef(indexRef)) return
            array.field?.moveUp?.(indexRef!)
            array.props?.onMoveUp?.(indexRef!)
          }}
        >
          <UpOutlined />
        </Button>
      )
    }
  },
})

const Index = defineComponent({
  name: 'ArrayBaseIndex',
  setup() {
    const indexRef = useIndex()
    return () => <span>#{(indexRef ?? 0) + 1}</span>
  },
})

;(ArrayBase as any).Item = Item
;(ArrayBase as any).Index = Index
;(ArrayBase as any).SortHandle = SortHandle
;(ArrayBase as any).Addition = Addition
;(ArrayBase as any).Copy = Copy
;(ArrayBase as any).Remove = Remove
;(ArrayBase as any).MoveDown = MoveDown
;(ArrayBase as any).MoveUp = MoveUp
;(ArrayBase as any).useArray = useArray
;(ArrayBase as any).useIndex = useIndex
;(ArrayBase as any).useRecord = useRecord

;(ArrayBase as any).mixin = (target: any) => {
  target.Addition = Addition
  target.Copy = Copy
  target.Remove = Remove
  target.MoveUp = MoveUp
  target.MoveDown = MoveDown
  target.SortHandle = SortHandle
  target.Index = Index
  target.useArray = useArray
  target.useIndex = useIndex
  target.useRecord = useRecord
  return target
}

export default ArrayBase
