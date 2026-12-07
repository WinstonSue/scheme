import { connect, mapProps, mapReadPretty } from '@w-sue/schema-view-react'
import { Radio as AntdRadio } from '@w-sue/design-web-react'
import { RadioProps, RadioGroupProps } from '@w-sue/design-web-react'
import { PreviewText } from '../preview-text'

type ComposedRadio = React.FC<React.PropsWithChildren<RadioProps>> & {
  Group?: React.FC<React.PropsWithChildren<RadioGroupProps>>
  __ANT_RADIO?: boolean
}

export const Radio = connect(
  AntdRadio,
  mapProps({
    value: 'checked',
  })
) as ComposedRadio

Radio.__ANT_RADIO = true

Radio.Group = connect(
  AntdRadio.Group,
  mapProps({
    dataSource: 'options',
  }),
  mapReadPretty(PreviewText.Select)
) as ComposedRadio['Group']

export default Radio
