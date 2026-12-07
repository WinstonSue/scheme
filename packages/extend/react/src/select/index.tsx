import React from 'react'
import { connect, mapReadPretty, mapProps, ReactFC } from '@w-sue/schema-view-react'
import { Select as AntdSelect } from '@w-sue/design-web-react'
import { SelectProps } from '@w-sue/design-web-react'
import { PreviewText } from '../preview-text'
import { LoadingOutlined } from '../__builtins__/icons'

export const Select = connect(
  AntdSelect,
  mapProps(
    {
      dataSource: 'options',
      loading: true,
    },
    (props: any, field) => {
      return {
        ...props,
        popupMatchSelectWidth: props.popupMatchSelectWidth ?? props.dropdownMatchSelectWidth,
        variant: props.variant ?? (props.bordered === false ? 'borderless' : undefined),
        size: props.size === 'default' || props.size === 'middle' ? 'medium' : props.size,
        suffixIcon:
          field?.['loading'] || field?.['validating'] ? (
            <LoadingOutlined />
          ) : (
            (props.showArrow === false ? null : props.suffixIcon)
          ),
      }
    }
  ),
  mapReadPretty(PreviewText.Select)
) as ReactFC<SelectProps<any, any>>

export default Select
