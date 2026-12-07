import { connect, mapProps } from '@w-sue/schema-view-vue'
import { Transfer as AntdTransfer } from '@w-sue/design-web-vue'

export const Transfer = connect(
  AntdTransfer,
  mapProps({ dataSource: 'dataSource', value: 'targetKeys' })
) as any

export default Transfer
