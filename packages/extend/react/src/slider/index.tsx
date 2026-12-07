import { mapControlState } from '../__builtins__/value'
import { connect, mapProps, mapReadPretty } from '@w-sue/schema-view-react'
import { Slider as SueSlider } from '@w-sue/design-web-react'
import { ValuePreview } from '../__builtins__/value-preview'

export const Slider = connect(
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
) as unknown as typeof SueSlider

export default Slider
