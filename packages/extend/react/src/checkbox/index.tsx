import { connect, mapProps, mapReadPretty } from '@w-sue/schema-view-react'
import { Checkbox as AntdCheckbox } from '@w-sue/design-web-react'
import { CheckboxProps } from '@w-sue/design-web-react'
import { CheckboxGroupProps } from '../sue-types'
import { PreviewText } from '../preview-text'

type ComposedCheckbox = React.ComponentType<
  React.PropsWithChildren<CheckboxProps>
> & {
  Group?: React.ComponentType<React.PropsWithChildren<CheckboxGroupProps>>
  __ANT_CHECKBOX?: boolean
}

export const Checkbox = connect(
  AntdCheckbox,
  mapProps({
    value: 'checked',
  })
) as ComposedCheckbox

Checkbox.__ANT_CHECKBOX = true

Checkbox.Group = connect(
  AntdCheckbox.Group,
  mapProps({
    dataSource: 'options',
  }),
  mapReadPretty(PreviewText.Select, {
    mode: 'tags',
  })
) as ComposedCheckbox['Group']

export default Checkbox
