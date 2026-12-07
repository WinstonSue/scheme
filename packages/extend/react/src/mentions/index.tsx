import { mapControlState } from '../__builtins__/value'
import { connect, mapProps, mapReadPretty } from '@w-sue/schema-view-react'
import { Mentions as SueMentions } from '@w-sue/design-web-react'
import { ValuePreview } from '../__builtins__/value-preview'

export const Mentions = connect(
  SueMentions,
  mapProps({ dataSource: 'options', loading: true }),
  mapProps(mapControlState),
  mapReadPretty(ValuePreview)
) as unknown as typeof SueMentions

export default Mentions
