import { defineComponent, inject, provide, computed, PropType } from 'vue'
import { isArr, toArr, isValid } from '@w-sue/schema-core-shared'
import { useField } from '@w-sue/schema-view-vue'
import { Tag, Space } from '@w-sue/design-web-vue'
import cls from 'classnames'
import { usePrefixCls } from '../__builtins__'
import dayjs from 'dayjs'

const PlaceholderContextKey = Symbol('PlaceholderContext')

const usePlaceholder = (value?: any) => {
  const placeholder = inject(PlaceholderContextKey, 'N/A')
  return isValid(value) && value !== '' ? value : placeholder
}

const formatDayjsValue = (
  value: any,
  format?: string | string[],
  placeholder?: string
): string | string[] => {
  const formatStr = Array.isArray(format) ? format[0] : format
  if (!value) return placeholder ?? ''
  if (Array.isArray(value)) {
    return value.map((v) =>
      dayjs.isDayjs(v) ? v.format(formatStr ?? 'YYYY-MM-DD') : String(v)
    )
  }
  if (dayjs.isDayjs(value)) {
    return value.format(formatStr ?? 'YYYY-MM-DD')
  }
  return String(value)
}

const Input = defineComponent({
  name: 'PreviewTextInput',
  inheritAttrs: false,
  props: {
    value: [String, Number],
    prefix: String,
    suffix: String,
    addonBefore: String,
    addonAfter: String,
    className: String,
    style: Object as PropType<Record<string, any>>,
    prefixCls: String,
  },
  setup(props) {
    return () => {
      const prefixCls = usePrefixCls('form-text', props)
      const placeholder = usePlaceholder(props.value)
      return (
        <Space class={cls(prefixCls, props.className)} style={props.style}>
          {props.addonBefore}
          {props.prefix}
          {placeholder}
          {props.suffix}
          {props.addonAfter}
        </Space>
      )
    }
  },
})

const NumberPicker = defineComponent({
  name: 'PreviewTextNumberPicker',
  inheritAttrs: false,
  props: {
    value: [String, Number],
    prefix: String,
    suffix: String,
    addonBefore: String,
    addonAfter: String,
    className: String,
    style: Object as PropType<Record<string, any>>,
    prefixCls: String,
  },
  setup(props) {
    return () => {
      const prefixCls = usePrefixCls('form-text', props)
      const placeholder = usePlaceholder(props.value)
      return (
        <Space class={cls(prefixCls, props.className)} style={props.style}>
          {props.addonBefore}
          {props.prefix}
          {placeholder}
          {props.suffix}
          {props.addonAfter}
        </Space>
      )
    }
  },
})

const SelectPreview = defineComponent({
  name: 'PreviewTextSelect',
  inheritAttrs: false,
  props: {
    value: [String, Number, Array],
    mode: String,
    options: Array as PropType<Array<{ label: string; value: any }>>,
    className: String,
    style: Object as PropType<Record<string, any>>,
    prefixCls: String,
  },
  setup(props) {
    const field = useField() as any

    return () => {
      const prefixCls = usePrefixCls('form-text', props)
      const placeholder = usePlaceholder()
      const dataSource: any[] = field?.value?.dataSource?.length
        ? field.value.dataSource
        : props?.options?.length
        ? props.options
        : []

      const isMultiple = props.mode === 'multiple' || props.mode === 'tags'
      const values = isMultiple
        ? toArr(props.value).map((val: any) => ({ value: val }))
        : isValid(props.value)
        ? [{ value: props.value }]
        : []

      const getLabel = (target: any) => {
        return (
          dataSource?.find((item) => item.value == target?.value)?.label ||
          target.label ||
          placeholder
        )
      }

      if (!values.length) {
        return <span class={cls(prefixCls, props.className)} style={props.style}>{placeholder}</span>
      }

      if (isMultiple) {
        return (
          <Space wrap class={cls(prefixCls, props.className)} style={props.style}>
            {values.map((item, index) => (
              <Tag key={index}>{getLabel(item)}</Tag>
            ))}
          </Space>
        )
      }

      return (
        <span class={cls(prefixCls, props.className)} style={props.style}>
          {getLabel(values[0])}
        </span>
      )
    }
  },
})

const DatePickerPreview = defineComponent({
  name: 'PreviewTextDatePicker',
  inheritAttrs: false,
  props: {
    value: null,
    format: [String, Array],
    className: String,
    style: Object as PropType<Record<string, any>>,
    prefixCls: String,
  },
  setup(props) {
    return () => {
      const prefixCls = usePrefixCls('form-text', props)
      const placeholder = usePlaceholder()
      const formatted = formatDayjsValue(props.value, props.format as any, placeholder)
      return (
        <span class={cls(prefixCls, props.className)} style={props.style}>
          {Array.isArray(formatted) ? formatted.join(' ~ ') : formatted}
        </span>
      )
    }
  },
})

const Placeholder = defineComponent({
  name: 'PreviewTextPlaceholder',
  props: {
    value: { default: 'N/A' },
  },
  setup(props, { slots }) {
    provide(PlaceholderContextKey, props.value)
    return () => slots.default?.()
  },
})

export const PreviewText = {
  Input,
  NumberPicker,
  Select: SelectPreview,
  DatePicker: DatePickerPreview,
  Placeholder,
  usePlaceholder,
}

export default PreviewText
