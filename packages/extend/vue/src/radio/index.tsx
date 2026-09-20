// @ts-nocheck
import { connect, mapProps, mapReadPretty } from '@sue/schema-view-vue'
import { Radio as AntdRadio, RadioGroup } from '@sue/design-web-vue'
import { PreviewText } from '../preview-text'

const RadioGroupConnected = connect(
  RadioGroup,
  mapProps({ dataSource: 'options', value: 'value' }),
  mapReadPretty(PreviewText.Select)
) as any

export const Radio = connect(
  AntdRadio,
  mapProps({ value: 'checked', onInput: 'onChange' })
) as any

;(Radio as any).Group = RadioGroupConnected

export default Radio
