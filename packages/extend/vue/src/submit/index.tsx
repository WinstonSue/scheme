import { defineComponent, PropType } from 'vue'
import { Button } from '@w-sue/design-web-vue'
import { IFormFeedback } from '@w-sue/schema-core'
import { useParentForm } from '@w-sue/schema-view-vue'

export interface ISubmitProps {
  onClick?: (e: MouseEvent) => any
  onSubmit?: (values: any) => any
  onSubmitSuccess?: (payload: any) => void
  onSubmitFailed?: (feedbacks: IFormFeedback[]) => void
  loading?: boolean
  disabled?: boolean
  type?: 'primary' | 'default' | 'dashed' | 'text' | 'link'
  htmlType?: 'submit' | 'button' | 'reset'
  [key: string]: any
}

export const Submit = defineComponent({
  name: 'Submit',
  props: {
    onClick: Function as PropType<(e: MouseEvent) => any>,
    onSubmit: Function as PropType<(values: any) => any>,
    onSubmitSuccess: Function as PropType<(payload: any) => void>,
    onSubmitFailed: Function as PropType<(feedbacks: IFormFeedback[]) => void>,
    loading: { type: Boolean, default: undefined },
    disabled: Boolean,
    type: { type: String as PropType<'primary' | 'default' | 'dashed' | 'text' | 'link'>, default: 'primary' },
    htmlType: String as PropType<'submit' | 'button' | 'reset'>,
  },
  setup(props, { slots, attrs }) {
    const form = useParentForm()

    return () => {
      const loading = props.loading !== undefined ? props.loading : (form as any)?.submitting

      return (
        <Button
          {...attrs}
          type={props.type}
          html-type={props.onSubmit ? 'button' : 'submit'}
          loading={loading}
          disabled={props.disabled}
          onClick={(e: MouseEvent) => {
            if (props.onClick) {
              if (props.onClick(e) === false) return
            }
            if (props.onSubmit) {
              ;(form as any)?.submit(props.onSubmit)
                ?.then(props.onSubmitSuccess)
                ?.catch((error: any) => {
                  props.onSubmitFailed?.(error?.feedbacks ?? error)
                })
            }
          }}
        >
          {slots.default?.()}
        </Button>
      )
    }
  },
})

export default Submit
