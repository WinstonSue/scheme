import { connect, mapProps } from '@w-sue/schema-view-vue'
import { Switch as AntdSwitch } from '@w-sue/design-web-vue'

export const Switch = connect(
  AntdSwitch,
  mapProps({ value: 'checked', onInput: 'onChange' })
) as any

export default Switch
