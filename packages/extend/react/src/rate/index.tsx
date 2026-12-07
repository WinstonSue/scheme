import { mapControlState } from '../__builtins__/value'
import { connect, mapProps, mapReadPretty } from '@w-sue/schema-view-react'
import { Rate as SueRate } from '@w-sue/design-web-react'
import { ValuePreview } from '../__builtins__/value-preview'

export const Rate = connect(
  SueRate,
  mapProps(mapControlState),
  mapReadPretty(ValuePreview)
) as unknown as typeof SueRate

export default Rate
