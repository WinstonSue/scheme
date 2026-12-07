import { mapControlState } from '../__builtins__/value'
import { connect, mapProps, mapReadPretty } from '@w-sue/schema-view-react'
import { Segmented as SueSegmented } from '@w-sue/design-web-react'
import { OptionPreview } from '../__builtins__/value-preview'

export const Segmented = connect(
  SueSegmented,
  mapProps({ dataSource: 'options', loading: true }),
  mapProps(mapControlState),
  mapReadPretty(OptionPreview)
) as unknown as typeof SueSegmented

export default Segmented
