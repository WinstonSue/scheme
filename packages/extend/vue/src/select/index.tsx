import { connect, mapProps, mapReadPretty } from '@w-sue/schema-view-vue'
import { Select as AntdSelect } from '@w-sue/design-web-vue'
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
        popupMatchSelectWidth: props.popupMatchSelectWidth ?? props.dropdownMatchSelectWidth,
        variant: props.variant ?? (props.bordered === false ? 'borderless' : undefined),
        size: props.size === 'default' || props.size === 'middle' ? 'medium' : props.size,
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
