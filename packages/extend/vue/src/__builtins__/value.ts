/** JSON values shared by the React and Vue adapter contracts. */
export type ColorPickerValue =
  | string
  | Array<{ color: string; percent: number }>

export const serializeColor = (color: any, css?: string): ColorPickerValue => {
  if (!color || color.cleared) return ''
  if (color.isGradient?.()) {
    return color.getColors().map((stop: any) => ({
      color:
        typeof stop.color === 'string' ? stop.color : stop.color.toCssString(),
      percent: stop.percent,
    }))
  }
  return css ?? color.toCssString()
}

export const displayValue = (value: any): string => {
  if (Array.isArray(value)) {
    return value
      .map((item) =>
        typeof item === 'object' && item !== null && 'color' in item
          ? `${item.color} ${item.percent}%`
          : String(item)
      )
      .join(' ~ ')
  }
  return value == null || value === '' ? 'N/A' : String(value)
}

export const optionLabel = (value: any, options: any[] = []): any => {
  const option = options.find(
    (item) =>
      (typeof item === 'object' && item !== null ? item.value : item) === value
  )
  return (
    (typeof option === 'object' && option !== null ? option.label : option) ??
    displayValue(value)
  )
}

export const maskOTP = (value: string, mask?: boolean | string): string =>
  mask
    ? (typeof mask === 'string' ? mask : '•').repeat(
        Array.from(value || '').length
      )
    : value

/** Controls without a native readOnly prop use their disabled interaction state. */
export const mapControlState = <Props extends Record<string, any>>(
  props: Props
): Props => ({
  ...props,
  disabled: props.disabled || props.readOnly,
})
