// @ts-nocheck
import { defineComponent } from 'vue'
import { ArrayField } from '@sue/schema-core'
import { useField, useFieldSchema, RecursionField } from '@sue/schema-view-vue'
import { observer } from '@sue/schema-view-vue'
import cls from 'classnames'
import { usePrefixCls } from '../__builtins__'
import { ArrayBase } from '../array-base'

export const ArrayItems = defineComponent({
  name: 'ArrayItems',
  setup(_props, { attrs }) {
    const field = useField<ArrayField>()
    const schema = useFieldSchema()

    return () => {
      const prefixCls = usePrefixCls('schema-array-items')
      const dataSource = Array.isArray(field.value?.value) ? field.value.value : []

      return (
        <ArrayBase
          disabled={field.value?.pattern !== 'editable'}
          onAdd={(index: number) => field.value?.onInput?.(field.value.value)}
          onRemove={(index: number) => field.value?.onInput?.(field.value.value)}
          onMoveDown={(index: number) => field.value?.onInput?.(field.value.value)}
          onMoveUp={(index: number) => field.value?.onInput?.(field.value.value)}
        >
          <div
            {...attrs}
            class={cls(prefixCls, (attrs as any).class)}
          >
            {dataSource.map((_item: any, index: number) => {
              const items = Array.isArray(schema.value?.items)
                ? schema.value.items[index]
                : schema.value?.items
              return (
                <ArrayBase.Item key={index} index={index} record={_item}>
                  <RecursionField schema={items} name={index} />
                </ArrayBase.Item>
              )
            })}
            <ArrayBase.Addition title={(attrs as any)['add-text'] || '+'} />
          </div>
        </ArrayBase>
      )
    }
  },
})

;(ArrayBase as any).mixin(ArrayItems)

export default ArrayItems
