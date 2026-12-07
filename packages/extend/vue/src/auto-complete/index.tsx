import { mapControlState } from '../__builtins__/value'
import { connect, mapProps, mapReadPretty } from '@w-sue/schema-view-vue'
import { AutoComplete as SueAutoComplete } from '@w-sue/design-web-vue'
import { ValuePreview } from '../__builtins__/value-preview'

export const AutoComplete: typeof SueAutoComplete = connect(
  SueAutoComplete,
  mapProps({ dataSource: 'options', loading: true }),
  mapProps(mapControlState),
  mapReadPretty(ValuePreview)
)

export default AutoComplete
