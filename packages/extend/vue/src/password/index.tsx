import { connect, mapProps, mapReadPretty } from '@sue/schema-view-vue'
import { Input } from '@sue/design-web-vue'
import { PreviewText } from '../preview-text'

export const Password = connect(
  Input.Password,
  mapReadPretty(PreviewText.Input)
) as any

export default Password
