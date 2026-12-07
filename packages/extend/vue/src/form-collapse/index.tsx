import { defineComponent, computed, PropType } from 'vue'
import { Collapse, Badge } from '@w-sue/design-web-vue'
import { model, markRaw } from '@w-sue/schema-core-reactive'
import { useField, useFieldSchema, RecursionField } from '@w-sue/schema-view-vue'
import { Schema, SchemaKey } from '@w-sue/schema-core-schema'
import cls from 'classnames'
import { usePrefixCls } from '../__builtins__'
import { toArr } from '@w-sue/schema-core-shared'

type ActiveKeys = string | number | Array<string | number>
type ActiveKey = string | number

export interface IFormCollapse {
  activeKeys: ActiveKeys
  hasActiveKey(key: ActiveKey): boolean
  setActiveKeys(key: ActiveKeys): void
  addActiveKey(key: ActiveKey): void
  removeActiveKey(key: ActiveKey): void
  toggleActiveKey(key: ActiveKey): void
}

export interface IFormCollapseProps {
  formCollapse?: IFormCollapse
  defaultActiveKey?: ActiveKeys
  activeKey?: ActiveKeys
  accordion?: boolean
  prefixCls?: string
  className?: string
  style?: Record<string, any>
  onChange?: (key: ActiveKeys) => void
  [key: string]: any
}

export const createFormCollapse = (defaultActiveKeys?: ActiveKeys) => {
  const formCollapse = model({
    activeKeys: defaultActiveKeys,
    setActiveKeys(keys: ActiveKeys) {
      formCollapse.activeKeys = keys
    },
    hasActiveKey(key: ActiveKey) {
      if (Array.isArray(formCollapse.activeKeys)) {
        return formCollapse.activeKeys.includes(key as string)
      }
      return formCollapse.activeKeys == key
    },
    addActiveKey(key: ActiveKey) {
      if (formCollapse.hasActiveKey(key)) return
      formCollapse.activeKeys = toArr(formCollapse.activeKeys).concat(key)
    },
    removeActiveKey(key: ActiveKey) {
      if (Array.isArray(formCollapse.activeKeys)) {
        formCollapse.activeKeys = formCollapse.activeKeys.filter((item) => item != key)
      } else {
        formCollapse.activeKeys = ''
      }
    },
    toggleActiveKey(key: ActiveKey) {
      if (formCollapse.hasActiveKey(key)) {
        formCollapse.removeActiveKey(key)
      } else {
        formCollapse.addActiveKey(key)
      }
    },
  })
  return markRaw(formCollapse)
}

export const FormCollapse = defineComponent({
  name: 'FormCollapse',
  props: {
    formCollapse: Object as PropType<IFormCollapse>,
    defaultActiveKey: [String, Number, Array] as PropType<ActiveKeys>,
    activeKey: [String, Number, Array] as PropType<ActiveKeys>,
    accordion: Boolean,
    prefixCls: String,
    className: String,
    style: Object as PropType<Record<string, any>>,
    onChange: Function as PropType<(key: ActiveKeys) => void>,
  },
  setup(props) {
    const field = useField() as any
    const schema = useFieldSchema()

    const _formCollapse = props.formCollapse ?? createFormCollapse(props.defaultActiveKey)

    const panels = computed(() => {
      const list: { name: SchemaKey; props: any; schema: Schema }[] = []
      schema.value?.mapProperties((s: Schema, name: SchemaKey) => {
        const f = field.value?.query(field.value.address.concat(name)).take()
        if (f?.display === 'none' || f?.display === 'hidden') return
        if (s['x-component']?.indexOf('CollapsePanel') > -1) {
          const componentProps = f?.componentProps ?? s['x-component-props'] ?? {}
          list.push({
            name,
            props: {
              ...componentProps,
              key: componentProps?.key ?? name,
            },
            schema: s,
          })
        }
      })
      return list
    })

    const takeActiveKeys = () => {
      if (props.activeKey !== undefined) return props.activeKey
      if (_formCollapse?.activeKeys !== undefined) return _formCollapse.activeKeys
      if (props.accordion) return panels.value[0]?.props.key
      return panels.value.map((item) => item.props.key)
    }

    const badgedHeader = (key: SchemaKey, panelProps: any) => {
      const errors = field.value?.form?.queryFeedbacks({
        type: 'error',
        address: `${field.value.address.concat(key)}.*`,
      })
      if (errors?.length) {
        return (
          <Badge size="small" class="errors-badge" count={errors.length}>
            {panelProps.header}
          </Badge>
        )
      }
      return panelProps.header
    }

    return () => {
      const prefixCls = usePrefixCls('schema-collapse', props)
      const activeKey = takeActiveKeys()
      const items = panels.value.map(({ props: panelProps, schema: s, name }, index) => ({
        key: panelProps.key ?? name,
        label: badgedHeader(name, panelProps),
        content: <RecursionField schema={s} name={name} />,
        forceRender: true,
      }))

      return (
        <Collapse
          {...props}
          class={cls(prefixCls, props.className)}
          activeKey={activeKey as any}
          items={items}
          onChange={(key: any) => {
            props?.onChange?.(key)
            _formCollapse?.setActiveKeys?.(key)
          }}
        />
      )
    }
  },
})

const CollapsePanel = defineComponent({
  name: 'CollapsePanel',
  setup(_props, { slots }) {
    return () => <>{slots.default?.()}</>
  },
})

;(FormCollapse as any).CollapsePanel = CollapsePanel
;(FormCollapse as any).createFormCollapse = createFormCollapse

export default FormCollapse
