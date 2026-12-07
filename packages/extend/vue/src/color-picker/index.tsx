import { mapControlState } from '../__builtins__/value'
import type { DefineComponent } from 'vue'
import { connect, mapProps, mapReadPretty } from '@w-sue/schema-view-vue'
import { ColorPicker as SueColorPicker } from '@w-sue/design-web-vue'
import type { ColorPickerProps as SueColorPickerProps } from '@w-sue/design-web-vue'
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

export const ColorPicker: DefineComponent<ColorPickerProps> = connect(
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
) as unknown as DefineComponent<ColorPickerProps>

export default ColorPicker
