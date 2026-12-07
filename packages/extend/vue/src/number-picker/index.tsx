import { connect, mapProps, mapReadPretty } from '@w-sue/schema-view-vue'
import { InputNumber } from '@w-sue/design-web-vue'
import { LoadingOutlined } from '../__builtins__/icons'
import { h } from 'vue'
import { PreviewText } from '../preview-text'

export const NumberPicker = connect(
  InputNumber,
  mapProps(
    {
      value: 'value',
      readOnly: 'readonly',
    },
    (props: any, field: any) => {
      return {
        ...props,
        prefix:
          field?.['loading'] || field?.['validating']
            ? h(LoadingOutlined)
            : props.prefix,
      }
    }
  ),
  mapReadPretty(PreviewText.NumberPicker)
) as any

export default NumberPicker
