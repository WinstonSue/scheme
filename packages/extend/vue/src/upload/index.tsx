import { connect, mapProps } from '@sue/schema-view-vue'
import { Upload as AntdUpload } from '@sue/design-web-vue'

export const Upload = connect(
  AntdUpload,
  mapProps({ value: 'fileList', onInput: 'onChange' })
) as any

;(Upload as any).Dragger = connect(
  AntdUpload.Dragger,
  mapProps({ value: 'fileList', onInput: 'onChange' })
)

export default Upload
