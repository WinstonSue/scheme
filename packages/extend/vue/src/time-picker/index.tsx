import { connect, mapProps, mapReadPretty } from '@w-sue/schema-view-vue'
import { TimePicker as SueTimePicker } from '@w-sue/design-web-vue'
import { PreviewText } from '../preview-text'
import { formatMomentValue } from '../__builtins__/moment'

const mapTimeFormat = () => {
  return (props: any) => {
    const format = props['format'] || 'HH:mm:ss'
    const onChange = props.onChange
    return {
      ...props,
      format,
      valueFormat: props.valueFormat || format,
      onChange: (value: any) => {
        if (onChange) {
          onChange(formatMomentValue(value, format))
        }
      },
    }
  }
}

export const TimePicker = connect(
  SueTimePicker,
  mapProps(mapTimeFormat()),
  mapReadPretty(PreviewText.DatePicker)
) as any

;(TimePicker as any).RangePicker = connect(
  SueTimePicker.RangePicker,
  mapProps(mapTimeFormat()),
  mapReadPretty(PreviewText.DatePicker)
)

export default TimePicker
