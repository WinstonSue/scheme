import dayjs from 'dayjs'
import { connect, mapProps, mapReadPretty } from '@w-sue/schema-view-react'
import { TimePicker as AntdTimePicker } from '@w-sue/design-web-react'
import {
  TimePickerProps as AntdTimePickerProps,
  TimeRangePickerProps,
} from '@w-sue/design-web-react'
import { PreviewText } from '../preview-text'
import { formatMomentValue, momentable } from '../__builtins__'

type ComposedTimePicker = React.FC<
  React.PropsWithChildren<AntdTimePickerProps>
> & {
  RangePicker?: React.FC<React.PropsWithChildren<TimeRangePickerProps>>
}

const mapTimeFormat = function () {
  return (props: any) => {
    const format = props['format'] || 'HH:mm:ss'
    const onChange = props.onChange
    return {
      ...props,
      format,
      valueFormat: props.valueFormat || format,
      value: momentable(props.value, format),
      onChange: (value: dayjs.Dayjs | dayjs.Dayjs[]) => {
        if (onChange) {
          onChange(formatMomentValue(value, format))
        }
      },
    }
  }
}

export const TimePicker = connect(
  AntdTimePicker,
  mapProps(mapTimeFormat()),
  mapReadPretty(PreviewText.TimePicker)
) as ComposedTimePicker

TimePicker.RangePicker = connect(
  AntdTimePicker.RangePicker,
  mapProps(mapTimeFormat()),
  mapReadPretty(PreviewText.TimeRangePicker)
) as ComposedTimePicker['RangePicker']

export default TimePicker
