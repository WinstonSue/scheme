import React from 'react'
import { connect, mapReadPretty, mapProps } from '@sue/schema-view-react'
import { Cascader as AntdCascader } from '@sue/design-web-react'
import { PreviewText } from '../preview-text'
import { LoadingOutlined } from '../__builtins__/icons'

export const Cascader = connect(
  AntdCascader,
  mapProps(
    {
      dataSource: 'options',
    },
    (props, field) => {
      return {
        ...props,
        suffixIcon:
          field?.['loading'] || field?.['validating'] ? (
            <LoadingOutlined />
          ) : (
            props.suffixIcon
          ),
      }
    }
  ),
  mapReadPretty(PreviewText.Cascader)
)

export default Cascader
