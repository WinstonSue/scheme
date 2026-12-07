import { connect, mapProps, mapReadPretty } from '@w-sue/schema-view-vue'
import { Input as AntdInput } from '@w-sue/design-web-vue'
import { LoadingOutlined } from '../__builtins__/icons'
import { h } from 'vue'
import { OTPPreview } from '../__builtins__/value-preview'
import { PreviewText } from '../preview-text'

export const Input = connect(
  AntdInput,
  mapProps((props: any, field: any) => {
    return {
      ...props,
      suffix: h('span', {}, [
        field?.['loading'] || field?.['validating']
          ? h(LoadingOutlined)
          : props.suffix,
      ]),
    }
  }),
  mapReadPretty(PreviewText.Input)
) as any
;(Input as any).TextArea = connect(
  AntdInput.TextArea,
  mapReadPretty(PreviewText.Input)
)

Input.Search = connect(AntdInput.Search, mapReadPretty(PreviewText.Input))
Input.OTP = connect(
  AntdInput.OTP,
  mapProps((props: any, field: any) => {
    const onUpdate = props['onUpdate:value']
    return {
      ...props,
      disabled: props.disabled || props.readOnly,
      'onUpdate:value': (value: string) => {
        field?.onInput(value)
        onUpdate?.(value)
      },
    }
  }),
  mapReadPretty(OTPPreview)
)

export default Input
