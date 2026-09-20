// @ts-nocheck
import { defineComponent } from 'vue'
import { Card, Space } from '@sue/design-web-vue'
import { ArrayField } from '@sue/schema-core'
import { useField, useFieldSchema, RecursionField } from '@sue/schema-view-vue'
import cls from 'classnames'
import { usePrefixCls } from '../__builtins__'
import { ArrayBase } from '../array-base'

export const ArrayCards = defineComponent({
  name: 'ArrayCards',
  setup(_props, { attrs }) {
    const field = useField<ArrayField>()
    const schema = useFieldSchema()

    return () => {
      const prefixCls = usePrefixCls('schema-array-cards')
      const dataSource = Array.isArray(field.value?.value) ? field.value.value : []

      return (
        <ArrayBase>
          <div class={cls(prefixCls, (attrs as any).class)}>
            {dataSource.map((_item: any, index: number) => {
              const schemaItems = Array.isArray(schema.value?.items)
                ? schema.value.items[index]
                : schema.value?.items

              return (
                <ArrayBase.Item key={index} index={index} record={_item}>
                  <Card
                    class={`${prefixCls}-item`}
                    title={`#${index + 1}`}
                    extra={
                      <Space>
                        <ArrayBase.Copy index={index} />
                        <ArrayBase.MoveUp index={index} />
                        <ArrayBase.MoveDown index={index} />
                        <ArrayBase.Remove index={index} />
                      </Space>
                    }
                  >
                    <RecursionField schema={schemaItems} name={index} />
                  </Card>
                </ArrayBase.Item>
              )
            })}
            <ArrayBase.Addition />
          </div>
        </ArrayBase>
      )
    }
  },
})

;(ArrayBase as any).mixin(ArrayCards)

export default ArrayCards
