import { isArr, isFn, isEmpty } from '@w-sue/schema-core-shared'
import dayjs, { Dayjs } from 'dayjs'
import customParseFormat from 'dayjs/plugin/customParseFormat'
import weekday from 'dayjs/plugin/weekday'
import localeData from 'dayjs/plugin/localeData'
import weekOfYear from 'dayjs/plugin/weekOfYear'
import weekYear from 'dayjs/plugin/weekYear'
import advancedFormat from 'dayjs/plugin/advancedFormat'

dayjs.extend(customParseFormat)
dayjs.extend(weekday)
dayjs.extend(localeData)
dayjs.extend(weekOfYear)
dayjs.extend(weekYear)
dayjs.extend(advancedFormat)

export const momentable = (value: any, format?: string) => {
  return Array.isArray(value)
    ? value.map((val) => (val ? dayjs(val, format) : val))
    : value
    ? dayjs(value, format)
    : value
}

export const formatMomentValue = (
  value: any,
  format: any,
  placeholder?: string
): string | string[] => {
  const formatDate = (date: any, format: any, i = 0) => {
    if (!date) return placeholder
    let _format = format
    if (isArr(format)) {
      _format = format[i]
    }
    if (isFn(_format)) {
      return _format(date)
    }
    if (isEmpty(_format)) {
      return date
    }
    const parsed: Dayjs = dayjs.isDayjs(date) ? date : dayjs(date)
    if (!parsed.isValid()) {
      const retry = dayjs(date, _format)
      return retry.isValid() ? retry.format(_format) : date
    }
    return parsed.format(_format)
  }
  if (isArr(value)) {
    return value.map((val, index) => {
      return formatDate(val, format, index)
    })
  } else {
    return value ? formatDate(value, format) : value || placeholder
  }
}
