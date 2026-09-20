import React from 'react'
import { connect, mapReadPretty, mapProps, ReactFC } from '@sue/schema-view-react'
import { Select as AntdSelect } from '@sue/design-web-react'
import { SelectProps } from '@sue/design-web-react'
import { PreviewText } from '../preview-text'
import { LoadingOutlined } from '../__builtins__/icons'

export const Select = connect(
  AntdSelect,
  mapProps(
    {
      dataSource: 'options',
      loading: true,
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
  mapReadPretty(PreviewText.Select)
) as ReactFC<SelectProps<any, any>>

export default Select
