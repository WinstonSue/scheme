// @ts-nocheck
import { defineComponent, PropType } from 'vue'
import { Form as FormType, ObjectField, IFormFeedback } from '@sue/schema-core'
import { useParentForm, FormProvider } from '@sue/schema-view-vue'
import { FormLayout, IFormLayoutProps } from '../form-layout'
import { PreviewText } from '../preview-text'

export interface FormProps extends IFormLayoutProps {
  form?: FormType
  component?: string
  onAutoSubmit?: (values: any) => any
  onAutoSubmitFailed?: (feedbacks: IFormFeedback[]) => void
  previewTextPlaceholder?: any
}

export const Form = defineComponent({
  name: 'Form',
  props: {
    form: Object as PropType<FormType>,
    component: { type: String, default: 'form' },
    onAutoSubmit: Function as PropType<(values: any) => any>,
    onAutoSubmitFailed: Function as PropType<(feedbacks: IFormFeedback[]) => void>,
    previewTextPlaceholder: { default: undefined },
    prefixCls: String,
    className: String,
    style: Object,
    colon: Boolean,
    labelAlign: [String, Array] as PropType<any>,
    wrapperAlign: [String, Array] as PropType<any>,
    labelWrap: Boolean,
    labelWidth: Number,
    wrapperWidth: Number,
    wrapperWrap: Boolean,
    labelCol: [Number, Array] as PropType<any>,
    wrapperCol: [Number, Array] as PropType<any>,
    fullness: Boolean,
    size: String as PropType<'small' | 'default' | 'large'>,
    layout: [String, Array] as PropType<any>,
    direction: String as PropType<'rtl' | 'ltr'>,
    inset: Boolean,
    shallow: Boolean,
    tooltipLayout: String as PropType<'icon' | 'text'>,
    feedbackLayout: String as PropType<'loose' | 'terse' | 'popover' | 'none'>,
    bordered: Boolean,
    breakpoints: Array as PropType<number[]>,
    gridColumnGap: Number,
    gridRowGap: Number,
  },
  setup(props, { slots }) {
    const top = useParentForm()

    const renderContent = (formInstance: FormType | ObjectField) => {
      const { component = 'form', onAutoSubmit, onAutoSubmitFailed, previewTextPlaceholder, form: _form, ...layoutProps } = props

      const handleSubmit = (e: Event) => {
        e?.stopPropagation?.()
        e?.preventDefault?.()
        ;(formInstance as FormType).submit?.(onAutoSubmit)?.catch?.(onAutoSubmitFailed)
      }

      return (
        <PreviewText.Placeholder value={previewTextPlaceholder}>
          <FormLayout {...(layoutProps as any)}>
            {previewTextPlaceholder !== undefined ? (
              <component is={component} onSubmit={handleSubmit}>
                {slots.default?.()}
              </component>
            ) : (
              <component is={component} onSubmit={handleSubmit}>
                {slots.default?.()}
              </component>
            )}
          </FormLayout>
        </PreviewText.Placeholder>
      )
    }

    return () => {
      if (props.form) {
        return (
          <FormProvider form={props.form}>
            {renderContent(props.form)}
          </FormProvider>
        )
      }
      if (!top) throw new Error('must pass form instance by createForm')
      return renderContent(top as any)
    }
  },
})

export default Form
