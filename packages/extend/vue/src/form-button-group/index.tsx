import { defineComponent, ref, onMounted, PropType } from 'vue'
import { Space } from '@w-sue/design-web-vue'
import { BaseItem, IFormItemProps } from '../form-item'
import { usePrefixCls } from '../__builtins__'
import cls from 'classnames'

export interface IFormButtonGroupProps {
  align?: 'left' | 'center' | 'right'
  gutter?: number
  className?: string
  style?: Record<string, any>
}

function getInheritedBackgroundColor(el: HTMLElement): string {
  const defaultStyle = (() => {
    const div = document.createElement('div')
    document.head.appendChild(div)
    const bg = window.getComputedStyle(div).backgroundColor
    document.head.removeChild(div)
    return bg
  })()
  const backgroundColor = window.getComputedStyle(el).backgroundColor
  if (backgroundColor !== defaultStyle) return backgroundColor
  if (!el.parentElement) return defaultStyle
  return getInheritedBackgroundColor(el.parentElement)
}

export const FormButtonGroup = defineComponent({
  name: 'FormButtonGroup',
  props: {
    align: { type: String as PropType<'left' | 'center' | 'right'>, default: 'left' },
    gutter: Number,
    className: String,
    style: Object as PropType<Record<string, any>>,
  },
  setup(props, { slots }) {
    return () => {
      const prefixCls = usePrefixCls('schema-button-group')
      return (
        <Space
          size={props.gutter}
          class={cls(prefixCls, props.className)}
          style={{
            ...props.style,
            justifyContent:
              props.align === 'left'
                ? 'flex-start'
                : props.align === 'right'
                ? 'flex-end'
                : 'center',
            display: 'flex',
          }}
        >
          {slots.default?.()}
        </Space>
      )
    }
  },
})

const FormItem = defineComponent({
  name: 'FormButtonGroupFormItem',
  props: {
    gutter: Number,
    label: { default: ' ' },
    style: Object as PropType<Record<string, any>>,
    colon: { type: Boolean, default: false },
  },
  setup(props, { slots }) {
    return () => (
      <BaseItem
        label={props.label}
        colon={false}
        style={{
          margin: 0,
          padding: 0,
          ...props.style,
          width: '100%',
        }}
      >
        {Array.isArray(slots.default?.()) && (slots.default?.() as any[]).length > 1 ? (
          <Space size={props.gutter}>{slots.default?.()}</Space>
        ) : (
          slots.default?.()
        )}
      </BaseItem>
    )
  },
})

const Sticky = defineComponent({
  name: 'FormButtonGroupSticky',
  props: {
    align: { type: String as PropType<'left' | 'center' | 'right'>, default: 'left' },
    offsetBottom: Number,
    className: String,
    style: Object as PropType<Record<string, any>>,
  },
  setup(props, { slots }) {
    const containerRef = ref<HTMLDivElement>()
    const color = ref('transparent')

    onMounted(() => {
      if (containerRef.value) {
        color.value = getInheritedBackgroundColor(containerRef.value)
      }
    })

    return () => {
      const prefixCls = usePrefixCls('schema-button-group')
      return (
        <div
          class={cls(`${prefixCls}-sticky`, props.className)}
          style={{
            position: 'sticky',
            bottom: props.offsetBottom ?? 0,
            backgroundColor: color.value,
            zIndex: 10,
            ...props.style,
          }}
        >
          <div
            ref={containerRef}
            class={`${prefixCls}-sticky-inner`}
            style={{
              justifyContent:
                props.align === 'left'
                  ? 'flex-start'
                  : props.align === 'right'
                  ? 'flex-end'
                  : 'center',
            }}
          >
            {slots.default?.()}
          </div>
        </div>
      )
    }
  },
})

;(FormButtonGroup as any).Sticky = Sticky
;(FormButtonGroup as any).FormItem = FormItem

export default FormButtonGroup
