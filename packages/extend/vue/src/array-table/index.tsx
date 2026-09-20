// @ts-nocheck
import { defineComponent, computed, ref, PropType } from 'vue'
import { Table, Space } from '@sue/design-web-vue'
import { ArrayField } from '@sue/schema-core'
import { useField, useFieldSchema, RecursionField } from '@sue/schema-view-vue'
import { Schema, SchemaKey } from '@sue/schema-core-schema'
import cls from 'classnames'
import { usePrefixCls } from '../__builtins__'
import { ArrayBase } from '../array-base'

export const ArrayTable = defineComponent({
  name: 'ArrayTable',
  setup(_props, { attrs }) {
    const field = useField<ArrayField>()
    const schema = useFieldSchema()

    return () => {
      const prefixCls = usePrefixCls('schema-array-table')
      const dataSource = Array.isArray(field.value?.value) ? field.value.value : []

      const columns: any[] = []

      schema.value?.mapProperties((s: Schema, name: SchemaKey) => {
        if (s['x-component']?.indexOf('Column') > -1) {
          const componentProps = s['x-component-props'] || {}
          columns.push({
            key: String(name),
            dataIndex: String(name),
            title: s.title ?? componentProps.title,
            width: componentProps.width,
            align: componentProps.align,
            fixed: componentProps.fixed,
            render: (_value: any, _record: any, index: number) => {
              const schemaItems = Array.isArray(schema.value?.items)
                ? schema.value.items[index]
                : schema.value?.items
              if (!schemaItems) return null
              return (
                <ArrayBase.Item index={index} record={_record}>
                  <RecursionField
                    schema={schemaItems}
                    name={index}
                    onlyRenderProperties
                    filterProperties={(ps: Schema) =>
                      ps['x-component-props']?.['data-index'] === String(name) ||
                      ps.name === String(name)
                    }
                  />
                </ArrayBase.Item>
              )
            },
          })
        }
      })

      if (field.value?.pattern === 'editable') {
        columns.push({
          key: 'operations',
          title: 'Operations',
          render: (_value: any, _record: any, index: number) => (
            <Space>
              <ArrayBase.Copy index={index} />
              <ArrayBase.MoveUp index={index} />
              <ArrayBase.MoveDown index={index} />
              <ArrayBase.Remove index={index} />
            </Space>
          ),
        })
      }

      const tableData = dataSource.map((item: any, index: number) => ({
        ...item,
        key: index,
      }))

      return (
        <ArrayBase>
          <div class={cls(prefixCls, (attrs as any).class)}>
            <Table
              {...attrs}
              columns={columns}
              dataSource={tableData}
              pagination={false}
            />
            <ArrayBase.Addition />
          </div>
        </ArrayBase>
      )
    }
  },
})

const Column = defineComponent({
  name: 'ArrayTableColumn',
  props: {
    title: String,
    dataIndex: String,
    width: [Number, String],
    align: String,
    fixed: [Boolean, String],
  },
  setup(_props, { slots }) {
    return () => <>{slots.default?.()}</>
  },
})

;(ArrayTable as any).Column = Column
;(ArrayBase as any).mixin(ArrayTable)

export default ArrayTable
