// @ts-nocheck
import { defineComponent, ref } from 'vue'
import { Tabs, Badge } from '@sue/design-web-vue'
import { ArrayField } from '@sue/schema-core'
import { useField, useFieldSchema, RecursionField } from '@sue/schema-view-vue'
import { ArrayBase } from '../array-base'

export const ArrayTabs = defineComponent({
  name: 'ArrayTabs',
  setup(_props, { attrs }) {
    const field = useField<ArrayField>()
    const schema = useFieldSchema()
    const activeKey = ref('tab-0')

    return () => {
      const value = Array.isArray(field.value?.value) ? field.value.value : []
      const dataSource = value.length ? value : [{}]

      const items = dataSource.map((_item: any, index: number) => {
        const schemaItems = Array.isArray(schema.value?.items)
          ? schema.value.items[index]
          : schema.value?.items
        const key = `tab-${index}`

        const errors = field.value?.errors?.filter((error: any) =>
          error.address?.includes(`${field.value.address}.${index}`)
        )
        const tabLabel = errors?.length ? (
          <Badge size="small" class="errors-badge" count={errors.length}>
            {`${field.value?.title || 'Untitled'} ${index + 1}`}
          </Badge>
        ) : `${field.value?.title || 'Untitled'} ${index + 1}`

        return {
          key,
          label: tabLabel,
          closable: index !== 0,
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
          <Tabs
            {...attrs}
            activeKey={activeKey.value}
            type="editable-card"
            items={items}
            onChange={(key: string) => {
              activeKey.value = key
            }}
            onEdit={(targetKey: string | MouseEvent, action: 'add' | 'remove') => {
              if (action === 'add') {
                const id = dataSource.length
                if (field.value?.value?.length) {
                  field.value.push(null)
                } else {
                  field.value.push(null, null)
                }
                activeKey.value = `tab-${id}`
              } else if (action === 'remove' && typeof targetKey === 'string') {
                const index = Number(targetKey.match(/-(\d+)/)?.[1])
                if (index - 1 > -1) {
                  activeKey.value = `tab-${index - 1}`
                }
                field.value?.remove?.(index)
              }
            }}
          />
        </ArrayBase>
      )
    }
  },
})

export default ArrayTabs
