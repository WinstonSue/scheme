// @ts-nocheck
import { defineComponent, computed } from 'vue'
import { Collapse, Badge, Space } from '@sue/design-web-vue'
import { ArrayField } from '@sue/schema-core'
import { useField, useFieldSchema, RecursionField } from '@sue/schema-view-vue'
import cls from 'classnames'
import { usePrefixCls } from '../__builtins__'
import { ArrayBase } from '../array-base'

export const ArrayCollapse = defineComponent({
  name: 'ArrayCollapse',
  setup(_props, { attrs }) {
    const field = useField<ArrayField>()
    const schema = useFieldSchema()

    return () => {
      const prefixCls = usePrefixCls('schema-array-collapse')
      const dataSource = Array.isArray(field.value?.value) ? field.value.value : []

      const items = dataSource.map((_item: any, index: number) => {
        const schemaItems = Array.isArray(schema.value?.items)
          ? schema.value.items[index]
          : schema.value?.items

        const errors = field.value?.form?.queryFeedbacks?.({
          type: 'error',
          address: `${field.value.address}.${index}.*`,
        })

        const label = errors?.length ? (
          <Badge size="small" class="errors-badge" count={errors.length}>
            {`${field.value?.title || 'Item'} ${index + 1}`}
          </Badge>
        ) : `${field.value?.title || 'Item'} ${index + 1}`

        return {
          key: String(index),
          label,
          extra: (
            <Space>
              <ArrayBase.MoveUp index={index} />
              <ArrayBase.MoveDown index={index} />
              <ArrayBase.Copy index={index} />
              <ArrayBase.Remove index={index} />
            </Space>
          ),
          forceRender: true,
          children: (
            <ArrayBase.Item index={index} record={_item}>
              <RecursionField schema={schemaItems} name={index} />
            </ArrayBase.Item>
          ),
        }
      })

      return (
        <ArrayBase>
          <div class={cls(prefixCls, (attrs as any).class)}>
            <Collapse {...attrs} items={items} />
            <ArrayBase.Addition />
          </div>
        </ArrayBase>
      )
    }
  },
})

;(ArrayBase as any).mixin(ArrayCollapse)

export default ArrayCollapse
