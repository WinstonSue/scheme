import { connect, mapProps, mapReadPretty } from '@sue/schema-view-vue'
import { Select as AntdSelect } from '@sue/design-web-vue'
import { LoadingOutlined } from '../__builtins__/icons'
import { h } from 'vue'
import { PreviewText } from '../preview-text'

export const Select = connect(
  AntdSelect,
  mapProps(
    {
      dataSource: 'options',
      loading: true,
    },
    (props: any, field: any) => {
      return {
        ...props,
        suffixIcon:
          field?.['loading'] || field?.['validating']
            ? h(LoadingOutlined)
            : props.suffixIcon,
      }
    }
  ),
  mapReadPretty(PreviewText.Select)
) as any

export default Select
