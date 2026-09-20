import { connect, mapProps } from '@sue/schema-view-vue'
import { Switch as AntdSwitch } from '@sue/design-web-vue'

export const Switch = connect(
  AntdSwitch,
  mapProps({ value: 'checked', onInput: 'onChange' })
) as any

export default Switch
