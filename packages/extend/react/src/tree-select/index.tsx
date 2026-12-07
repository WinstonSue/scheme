import React from 'react'
import { connect, mapReadPretty, mapProps } from '@w-sue/schema-view-react'
import { TreeSelect as AntdTreeSelect } from '@w-sue/design-web-react'
import { PreviewText } from '../preview-text'
import { LoadingOutlined } from '../__builtins__/icons'
export const TreeSelect = connect(
  AntdTreeSelect,
  mapProps(
    {
      dataSource: 'treeData',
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
  mapReadPretty(PreviewText.TreeSelect)
)

export default TreeSelect
