import { connect, mapProps } from '@w-sue/schema-view-vue'
import { Upload as SueUpload } from '@w-sue/design-web-vue'

const mapFileList = () => mapProps({ value: 'fileList' }, (props: any) => {
  const onChange = props.onChange
  return { ...props, onChange: (info: any) => onChange?.(info.fileList) }
})

export const Upload = connect(SueUpload, mapFileList()) as any
Upload.Dragger = connect(SueUpload.Dragger, mapFileList())
export default Upload
