import { mapControlState } from '../__builtins__/value'
import { connect, mapProps, mapReadPretty } from '@w-sue/schema-view-vue'
import { Segmented as SueSegmented } from '@w-sue/design-web-vue'
import { OptionPreview } from '../__builtins__/value-preview'

export const Segmented: typeof SueSegmented = connect(
  SueSegmented,
  mapProps({ dataSource: 'options', loading: true }),
  mapProps(mapControlState),
  mapReadPretty(OptionPreview)
)

export default Segmented
