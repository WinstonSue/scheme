import { connect, mapProps, mapReadPretty } from '@w-sue/schema-view-vue'
import { Cascader as AntdCascader } from '@w-sue/design-web-vue'
import { LoadingOutlined } from '../__builtins__/icons'
import { h } from 'vue'
import { PreviewText } from '../preview-text'

export const Cascader = connect(
  AntdCascader,
  mapProps(
    {
      dataSource: 'options',
      loading: true,
    },
    (props: any, field: any) => ({
      ...props,
      suffixIcon:
        field?.['loading'] || field?.['validating']
          ? h(LoadingOutlined)
          : props.suffixIcon,
    })
  ),
  mapReadPretty(PreviewText.Select)
) as any

export default Cascader
