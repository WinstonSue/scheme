import { mapControlState } from '../__builtins__/value'
import { connect, mapProps, mapReadPretty } from '@w-sue/schema-view-react'
import { AutoComplete as SueAutoComplete } from '@w-sue/design-web-react'
import { ValuePreview } from '../__builtins__/value-preview'

export const AutoComplete = connect(
  SueAutoComplete,
  mapProps({ dataSource: 'options', loading: true }),
  mapProps(mapControlState),
  mapReadPretty(ValuePreview)
) as unknown as typeof SueAutoComplete

export default AutoComplete
