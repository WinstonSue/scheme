import { defineComponent, computed, PropType } from 'vue'
import { Tabs, Badge } from '@w-sue/design-web-vue'
import { model, markRaw } from '@w-sue/schema-core-reactive'
import { useField, useFieldSchema, RecursionField } from '@w-sue/schema-view-vue'
import { Schema, SchemaKey } from '@w-sue/schema-core-schema'
import cls from 'classnames'
import { usePrefixCls } from '../__builtins__'

export interface IFormTab {
  activeKey: string
  setActiveKey(key: string): void
}

export interface IFormTabProps {
  formTab?: IFormTab
  activeKey?: string
  prefixCls?: string
  className?: string
  style?: Record<string, any>
  onChange?: (key: string) => void
  [key: string]: any
}

export const createFormTab = (defaultActiveKey?: string) => {
  const formTab = model({
    activeKey: defaultActiveKey,
    setActiveKey(key: string) {
      formTab.activeKey = key
    },
  })
  return markRaw(formTab)
}

export const FormTab = defineComponent({
  name: 'FormTab',
  props: {
    formTab: Object as PropType<IFormTab>,
    activeKey: String,
    prefixCls: String,
    className: String,
    style: Object as PropType<Record<string, any>>,
    onChange: Function as PropType<(key: string) => void>,
  },
  setup(props) {
    const field = useField() as any
    const schema = useFieldSchema()

    const fallbackTab = createFormTab()
    const _formTab = computed(() => props.formTab ?? fallbackTab)

    const tabs = computed(() => {
      const list: { name: SchemaKey; props: any; schema: Schema }[] = []
      schema.value?.mapProperties((s: Schema, name: SchemaKey) => {
        const f = field.value?.query(field.value.address.concat(name)).take()
        if (f?.display === 'none' || f?.display === 'hidden') return
        if (s['x-component']?.indexOf('TabPane') > -1) {
          list.push({
            name,
            props: {
              key: s?.['x-component-props']?.key || name,
              ...s?.['x-component-props'],
            },
            schema: s,
          })
        }
      })
      return list
    })

    return () => {
      const prefixCls = usePrefixCls('schema-tab', props)
      const activeKey = props.activeKey ?? _formTab.value?.activeKey

      const items = tabs.value.map(({ props: tabProps, schema: s, name }, index) => {
        const errors = field.value?.form?.queryFeedbacks({
          type: 'error',
          address: `${field.value.address.concat(name)}.*`,
        })
        const tabLabel = errors?.length ? (
          <Badge size="small" class="errors-badge" count={errors.length}>
            {tabProps.tab}
          </Badge>
        ) : tabProps.tab

        return {
          key: String(tabProps.key ?? index),
          label: tabLabel,
          forceRender: true,
          content: <RecursionField schema={s} name={name} />,
        }
      })

      return (
        <Tabs
          {...props}
          class={cls(prefixCls, props.className)}
          activeKey={activeKey}
          items={items}
          onChange={(key: string) => {
            props.onChange?.(key)
            _formTab.value?.setActiveKey?.(key)
          }}
        />
      )
    }
  },
})

const TabPane = defineComponent({
  name: 'TabPane',
  setup(_props, { slots }) {
    return () => <>{slots.default?.()}</>
  },
})

;(FormTab as any).TabPane = TabPane
;(FormTab as any).createFormTab = createFormTab

export default FormTab
