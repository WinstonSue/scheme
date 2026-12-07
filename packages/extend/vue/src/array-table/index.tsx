import { defineComponent, computed, ref, PropType } from 'vue'
import { Table, Space } from '@w-sue/design-web-vue'
import { ArrayField } from '@w-sue/schema-core'
import { useField, useFieldSchema, RecursionField } from '@w-sue/schema-view-vue'
import { Schema, SchemaKey } from '@w-sue/schema-core-schema'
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
      const dataSource = Array.isArray(field.value?.value)
        ? field.value.value
        : []

      const columns: any[] = []

      const addColumns = (container?: Schema) =>
        container?.mapProperties((s: Schema, name: SchemaKey) => {
          if (s['x-component']?.indexOf('Column') > -1) {
            const componentProps = s['x-component-props'] || {}
            columns.push({
              ...componentProps,
              key: String(name),
              dataIndex: componentProps.dataIndex ?? String(name),
              title: s.title ?? componentProps.title,
              render: (_value: any, record: any, index: number) => (
                <ArrayBase.Item index={index} record={record}>
                  <RecursionField
                    schema={s}
                    name={index}
                    onlyRenderProperties
                  />
                </ArrayBase.Item>
              ),
            })
          } else if (s.properties) addColumns(s)
        })
      const itemSchema = Array.isArray(schema.value?.items)
        ? schema.value.items[0]
        : schema.value?.items
      addColumns(itemSchema?.properties ? itemSchema : schema.value)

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
    minWidth: Number,
    maxWidth: Number,
    resizable: Boolean,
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
