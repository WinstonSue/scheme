import { mapControlState } from '../__builtins__/value'
import { connect, mapProps, mapReadPretty } from '@w-sue/schema-view-vue'
import { Mentions as SueMentions } from '@w-sue/design-web-vue'
import { ValuePreview } from '../__builtins__/value-preview'

export const Mentions: typeof SueMentions = connect(
  SueMentions,
  mapProps({ dataSource: 'options', loading: true }),
  mapProps(mapControlState),
  mapReadPretty(ValuePreview)
)

export default Mentions
