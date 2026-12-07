import { connect, mapProps, mapReadPretty } from '@w-sue/schema-view-vue'
import { Input } from '@w-sue/design-web-vue'
import { PreviewText } from '../preview-text'

export const Password = connect(
  Input.Password,
  mapReadPretty(PreviewText.Input)
) as any

export default Password
