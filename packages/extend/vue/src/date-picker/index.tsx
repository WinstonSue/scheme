import { connect, mapProps, mapReadPretty } from '@w-sue/schema-view-vue'
import { DatePicker as SueDatePicker } from '@w-sue/design-web-vue'
import { PreviewText } from '../preview-text'
import { formatMomentValue } from '../__builtins__/moment'

const mapDateFormat = () => {
  const getDefaultFormat = (props: any) => {
    if (props['picker'] === 'month') return 'YYYY-MM'
    if (props['picker'] === 'quarter') return 'YYYY-\\QQ'
    if (props['picker'] === 'year') return 'YYYY'
    if (props['picker'] === 'week') return 'gggg-wo'
    return props['showTime'] ? 'YYYY-MM-DD HH:mm:ss' : 'YYYY-MM-DD'
  }
  return (props: any) => {
    const format = props['format'] || getDefaultFormat(props)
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

export const DatePicker = connect(
  SueDatePicker,
  mapProps(mapDateFormat()),
  mapReadPretty(PreviewText.DatePicker)
) as any

;(DatePicker as any).RangePicker = connect(
  SueDatePicker.RangePicker,
  mapProps(mapDateFormat()),
  mapReadPretty(PreviewText.DatePicker)
)

export default DatePicker
