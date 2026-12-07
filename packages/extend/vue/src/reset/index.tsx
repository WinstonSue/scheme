import { defineComponent, PropType } from 'vue'
import { Button } from '@w-sue/design-web-vue'
import { IFieldResetOptions, IFormFeedback, isForm } from '@w-sue/schema-core'
import { useParentForm } from '@w-sue/schema-view-vue'

export interface IResetProps extends IFieldResetOptions {
  onClick?: (e: MouseEvent) => any
  onResetValidateSuccess?: (payload: any) => void
  onResetValidateFailed?: (feedbacks: IFormFeedback[]) => void
  disabled?: boolean
  [key: string]: any
}

export const Reset = defineComponent({
  name: 'Reset',
  props: {
    forceClear: Boolean,
    validate: Boolean,
    onClick: Function as PropType<(e: MouseEvent) => any>,
    onResetValidateSuccess: Function as PropType<(payload: any) => void>,
    onResetValidateFailed: Function as PropType<(feedbacks: IFormFeedback[]) => void>,
    disabled: Boolean,
  },
  setup(props, { slots, attrs }) {
    const parent = useParentForm()

    return () => (
      <Button
        {...attrs}
        disabled={props.disabled}
        onClick={(e: MouseEvent) => {
          if (props.onClick) {
            if (props.onClick(e) === false) return
          }
          const options: IFieldResetOptions = {
            forceClear: props.forceClear,
            validate: props.validate,
          }
          const resetPromise = isForm(parent)
            ? (parent as any).reset('*', options)
            : (parent as any).reset(options)
          resetPromise
            ?.then(props.onResetValidateSuccess)
            ?.catch(props.onResetValidateFailed)
        }}
      >
        {slots.default?.()}
      </Button>
    )
  },
})

export default Reset
