import { connect, mapReadPretty } from '@w-sue/schema-view-react'
import { InputNumber } from '@w-sue/design-web-react'
import { PreviewText } from '../preview-text'

export const NumberPicker = connect(
  InputNumber,
  mapReadPretty(PreviewText.NumberPicker)
)

export default NumberPicker
