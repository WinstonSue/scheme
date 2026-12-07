import { Field } from '@w-sue/schema-core'
import { defineComponent, h } from 'vue'
import { useField } from '@w-sue/schema-view-vue'
import { displayValue, optionLabel, maskOTP } from './value'

export const ValuePreview = defineComponent({
  name: 'ValuePreview',
  inheritAttrs: false,
  setup(_props, { attrs }) {
    return () =>
      h(
        'span',
        { class: attrs.class, style: attrs.style },
        displayValue(attrs.value)
      )
  },
})
export const OptionPreview = defineComponent({
  name: 'OptionPreview',
  inheritAttrs: false,
  setup(_props, { attrs }) {
    const field = useField<Field>()
    return () =>
      h(
        'span',
        { class: attrs.class, style: attrs.style },
        optionLabel(
          attrs.value,
          field.value?.dataSource ?? (attrs.options as any[])
        )
      )
  },
})
export const OTPPreview = defineComponent({
  name: 'OTPPreview',
  inheritAttrs: false,
  setup(_props, { attrs }) {
    return () =>
      h(
        'span',
        { class: attrs.class, style: attrs.style },
        displayValue(
          maskOTP(attrs.value as string, attrs.mask as boolean | string)
        )
      )
  },
})
