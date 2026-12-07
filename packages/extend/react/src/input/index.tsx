import React from 'react'
import { connect, mapProps, mapReadPretty } from '@w-sue/schema-view-react'
import { Input as AntdInput } from '@w-sue/design-web-react'
import { InputProps } from '@w-sue/design-web-react'
import { TextAreaProps } from '../sue-types'
import { OTPPreview } from '../__builtins__/value-preview'
import { PreviewText } from '../preview-text'
import { LoadingOutlined } from '../__builtins__/icons'

type ComposedInput = React.FC<React.PropsWithChildren<InputProps>> & {
  TextArea?: React.FC<React.PropsWithChildren<TextAreaProps>>
  Search: React.FC<React.ComponentProps<typeof AntdInput.Search>>
  OTP: React.FC<React.ComponentProps<typeof AntdInput.OTP>>
}

export const Input = connect(
  AntdInput,
  mapProps((props: any, field) => {
    return {
      ...props,
      suffix: (
        <span>
          {field?.['loading'] || field?.['validating'] ? (
            <LoadingOutlined />
          ) : (
            props.suffix
          )}
        </span>
      ),
    }
  }),
  mapReadPretty(PreviewText.Input)
) as unknown as ComposedInput

Input.TextArea = connect(
  AntdInput.TextArea,
  mapReadPretty(PreviewText.Input)
) as ComposedInput['TextArea']

Input.Search = connect(
  AntdInput.Search,
  mapReadPretty(PreviewText.Input)
) as ComposedInput['Search']
Input.OTP = connect(
  AntdInput.OTP,
  mapProps((props: any, field) => {
    const onInput = props.onInput
    return {
      ...props,
      disabled: props.disabled || props.readOnly,
      onInput: (cells: string[]) => {
        if (field && 'onInput' in field) field.onInput(cells.join(''))
        onInput?.(cells)
      },
    }
  }),
  mapReadPretty(OTPPreview)
) as ComposedInput['OTP']

export default Input
