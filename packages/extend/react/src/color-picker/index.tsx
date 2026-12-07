import { mapControlState } from '../__builtins__/value'
import { connect, mapProps, mapReadPretty } from '@w-sue/schema-view-react'
import { ColorPicker as SueColorPicker } from '@w-sue/design-web-react'
import type { ColorPickerProps as SueColorPickerProps } from '@w-sue/design-web-react'
import { ValuePreview } from '../__builtins__/value-preview'
import { serializeColor, ColorPickerValue } from '../__builtins__/value'

export type { ColorPickerValue } from '../__builtins__/value'
export type ColorPickerProps = Omit<
  SueColorPickerProps,
  'value' | 'defaultValue' | 'onChange'
> & {
  value?: ColorPickerValue
  defaultValue?: ColorPickerValue
  onChange?: (value: ColorPickerValue, css: string) => void
}

export const ColorPicker = connect(
  SueColorPicker,
  mapProps((props: any) => {
    const onChange = props.onChange
    return {
      ...props,
      onChange: (color: any, css: string) =>
        onChange?.(serializeColor(color, css), css),
    }
  }),
  mapProps(mapControlState),
  mapReadPretty(ValuePreview)
) as React.FC<React.PropsWithChildren<ColorPickerProps>>

export default ColorPicker
