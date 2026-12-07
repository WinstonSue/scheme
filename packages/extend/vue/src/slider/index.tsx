import { mapControlState } from '../__builtins__/value'
import { connect, mapProps, mapReadPretty } from '@w-sue/schema-view-vue'
import { Slider as SueSlider } from '@w-sue/design-web-vue'
import { ValuePreview } from '../__builtins__/value-preview'

export const Slider: typeof SueSlider = connect(
  SueSlider,
  mapProps((props: any) => ({
    ...props,
    tooltip: {
      open: props.tooltipVisible,
      placement: props.tooltipPlacement,
      ...props.tooltip,
    },
  })),
  mapProps(mapControlState),
  mapReadPretty(ValuePreview)
)

export default Slider
