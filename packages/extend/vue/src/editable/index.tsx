import { defineComponent, ref, onMounted, onUnmounted, watchEffect, PropType } from 'vue'
import { isVoidField, Field } from '@w-sue/schema-core'
import { useField } from '@w-sue/schema-view-vue'
import { Popover } from '@w-sue/design-web-vue'
import {
  EditOutlined,
  CloseOutlined,
  MessageOutlined,
} from '../__builtins__/icons'
import { BaseItem, IFormItemProps } from '../form-item'
import { useClickAway, usePrefixCls } from '../__builtins__'
import cls from 'classnames'

const useParentPattern = () => {
  const field = useField<Field>()
  return (field.value as any)?.parent?.pattern || (field.value as any)?.form?.pattern
}

export const Editable = defineComponent({
  name: 'Editable',
  props: {
    label: { default: undefined },
    className: String,
    style: Object as PropType<Record<string, any>>,
  },
  setup(props, { slots }) {
    const field = useField<Field>()
    const editable = ref(false)
    const innerRef = ref<HTMLDivElement>()
    const prefixCls = usePrefixCls('schema-editable')

    const pattern = useParentPattern()

    watchEffect(() => {
      if (pattern === 'editable') {
        ;(field.value as any)?.setPattern?.('readPretty')
      }
    })

    const setEditable = (val: boolean) => {
      if (pattern !== 'editable') return
      ;(field.value as any)?.setPattern?.(val ? 'editable' : 'readPretty')
      editable.value = val
    }

    const getItemProps = (): any => {
      const f = field.value as any
      if (isVoidField(f) || !f) return {}
      const takeMessage = () => {
        if (f.selfErrors?.length) return f.selfErrors
        if (f.selfWarnings?.length) return f.selfWarnings
        if (f.selfSuccesses?.length) return f.selfSuccesses
      }
      return {
        feedbackStatus: f.validateStatus === 'validating' ? 'pending' : f.validateStatus,
        feedbackText: takeMessage(),
        extra: f.description,
      }
    }

    useClickAway(
      () => {
        const f = field.value as any
        if (!f?.errors?.length) setEditable(false)
      },
      innerRef
    )

    return () => {
      const isEditable = (field.value as any)?.pattern === 'editable'
      const itemProps = getItemProps()

      const editHelper = !isEditable ? (
        <BaseItem {...(props as any)} {...itemProps}>
          {pattern === 'editable' && (
            <span
              class={`${prefixCls}-edit-btn`}
              onClick={() => setEditable(true)}
            >
              <EditOutlined />
            </span>
          )}
          {slots.default?.()}
        </BaseItem>
      ) : null

      if (!isEditable) return editHelper

      return (
        <div
          ref={innerRef}
          class={cls(prefixCls, { [`${prefixCls}-active`]: isEditable }, props.className)}
          style={props.style}
        >
          <BaseItem {...(props as any)} {...itemProps}>
            {slots.default?.()}
          </BaseItem>
          <div class={`${prefixCls}-content`}>
            <span
              class={`${prefixCls}-close-btn`}
              onClick={() => {
                const f = field.value as any
                f?.reset?.()
                setEditable(false)
              }}
            >
              <CloseOutlined />
            </span>
          </div>
        </div>
      )
    }
  },
})

const EditablePopover = defineComponent({
  name: 'EditablePopover',
  props: {
    title: { default: undefined },
  },
  setup(props, { slots }) {
    const field = useField<Field>()
    const open = ref(false)
    const prefixCls = usePrefixCls('schema-editable')

    return () => {
      const f = field.value as any
      const pattern = f?.parent?.pattern || f?.form?.pattern
      const errors = f?.errors || []

      return (
        <Popover
          title={props.title as any}
          trigger="click"
          open={open.value}
          onOpenChange={(v: boolean) => (open.value = v)}
          content={slots.default?.() as any}
        >
          <span
            class={cls(`${prefixCls}-popover`, {
              [`${prefixCls}-popover-has-error`]: !!errors.length,
            })}
          >
            {errors.length ? <MessageOutlined /> : <EditOutlined />}
          </span>
        </Popover>
      )
    }
  },
})

;(Editable as any).Popover = EditablePopover

export default Editable
