import { connect, mapProps } from '@w-sue/schema-view-react'
import { Transfer as AntdTransfer } from '@w-sue/design-web-react'
import { isVoidField } from '@w-sue/schema-core'

const renderTitle = (item: any) => item.title

export const Transfer = connect(
  AntdTransfer,
  mapProps(
    {
      value: 'targetKeys',
    },
    (props, field) => {
      if (isVoidField(field)) return props
      return {
        ...props,
        render: props.render || renderTitle,
        dataSource:
          field.dataSource?.map((item) => {
            return {
              ...item,
              title: item.title || item.label,
              key: item.key || item.value,
            }
          }) || [],
      }
    }
  )
)

export default Transfer
