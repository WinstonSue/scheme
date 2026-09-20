import { connect, mapProps, mapReadPretty } from '@sue/schema-view-vue'
import { Input as AntdInput } from '@sue/design-web-vue'
import { LoadingOutlined } from '../__builtins__/icons'
import { h } from 'vue'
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

export default Input
