import { defineComponent, computed, ref, PropType } from 'vue'
import { Table, Input } from '@w-sue/design-web-vue'
import { connect, mapProps } from '@w-sue/schema-view-vue'

export interface SelectTableProps {
  value?: any[]
  onChange?: (value: any[]) => void
  dataSource?: any[]
  columns?: any[]
  rowKey?: string
  mode?: 'single' | 'multiple'
  showSearch?: boolean
  filterOption?: (input: string, record: any) => boolean
  primaryKey?: string
  [key: string]: any
}

export const SelectTable = connect(
  defineComponent({
    name: 'SelectTable',
    props: {
      value: { default: () => [] },
      onChange: Function as PropType<(value: any[]) => void>,
      dataSource: { type: Array as PropType<any[]>, default: () => [] },
      columns: { type: Array as PropType<any[]>, default: () => [] },
      rowKey: { type: String, default: 'key' },
      mode: { type: String as PropType<'single' | 'multiple'>, default: 'multiple' },
      showSearch: Boolean,
      filterOption: Function as PropType<(input: string, record: any) => boolean>,
      primaryKey: { type: String, default: 'value' },
    },
    setup(props) {
      const searchText = ref('')

      const filteredData = computed(() => {
        if (!searchText.value || !props.showSearch) return props.dataSource
        return props.dataSource.filter((record) => {
          if (props.filterOption) return props.filterOption(searchText.value, record)
          return Object.values(record).some((val) =>
            String(val).toLowerCase().includes(searchText.value.toLowerCase())
          )
        })
      })

      const selectedKeys = computed(() => {
        if (!props.value) return []
        const vals = Array.isArray(props.value) ? props.value : [props.value]
        return vals.map((v: any) =>
          typeof v === 'object' ? v[props.primaryKey] : v
        )
      })

      const rowSelection = computed(() => ({
        type: props.mode === 'single' ? 'radio' : 'checkbox',
        selectedRowKeys: selectedKeys.value,
        onChange: (keys: any[]) => {
          props.onChange?.(keys)
        },
      }))

      return () => (
        <div>
          {props.showSearch && (
            <Input
              value={searchText.value}
              onChange={(e: any) => (searchText.value = e.target.value)}
              placeholder="Search..."
              style={{ marginBottom: 8 }}
            />
          )}
          <Table
            dataSource={filteredData.value}
            columns={props.columns}
            rowKey={props.rowKey}
            rowSelection={rowSelection.value as any}
            pagination={false}
          />
        </div>
      )
    },
  }),
  mapProps({ dataSource: 'dataSource', loading: true })
) as any

export default SelectTable
