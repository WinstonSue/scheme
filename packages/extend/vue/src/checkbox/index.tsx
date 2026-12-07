import { connect, mapProps, mapReadPretty } from '@w-sue/schema-view-vue'
import { Checkbox as AntdCheckbox, CheckboxGroup } from '@w-sue/design-web-vue'
import { PreviewText } from '../preview-text'

const CheckboxGroupConnected = connect(
  CheckboxGroup,
  mapProps({ dataSource: 'options', value: 'value' }),
  mapReadPretty(PreviewText.Select)
) as any

export const Checkbox = connect(
  AntdCheckbox,
  mapProps({ value: 'checked', onInput: 'onChange' })
) as any

;(Checkbox as any).Group = CheckboxGroupConnected

export default Checkbox
