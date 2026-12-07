import { mapControlState } from '../__builtins__/value'
import { connect, mapProps, mapReadPretty } from '@w-sue/schema-view-vue'
import { Rate as SueRate } from '@w-sue/design-web-vue'
import { ValuePreview } from '../__builtins__/value-preview'

export const Rate: typeof SueRate = connect(
  SueRate,
  mapProps(mapControlState),
  mapReadPretty(ValuePreview)
)

export default Rate
