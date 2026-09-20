import React from 'react'
import { connect, mapProps, mapReadPretty } from '@sue/schema-view-react'
import { Input as AntdInput } from '@sue/design-web-react'
import { InputProps } from '@sue/design-web-react'
import { TextAreaProps } from '../sue-types'
import { PreviewText } from '../preview-text'
import { LoadingOutlined } from '../__builtins__/icons'

type ComposedInput = React.FC<React.PropsWithChildren<InputProps>> & {
  TextArea?: React.FC<React.PropsWithChildren<TextAreaProps>>
}

export const Input = connect(
  AntdInput,
  mapProps((props, field) => {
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
) as ComposedInput

Input.TextArea = connect(
  AntdInput.TextArea,
  mapReadPretty(PreviewText.Input)
) as ComposedInput['TextArea']

export default Input
