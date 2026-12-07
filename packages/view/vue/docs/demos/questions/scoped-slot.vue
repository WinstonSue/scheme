<template>
  <FormProvider :form="form">
    <SchemaField :schema="schema" />
  </FormProvider>
</template>

<script>
import { h } from 'vue'
import { createForm } from '@w-sue/schema-core'
import { FormProvider, createSchemaField } from '@w-sue/schema-view-vue'
import { observer } from '@w-sue/schema-view-vue'

// 带有作用域插槽的普通组件
const TextPreviewer = (props, { slots }) => {
  return h('div', {}, [
    slots.default?.({
      slotProp: '有 default 作用域插槽组件的插槽属性值',
      onScopedFunc: ($event) => {
        alert($event)
      },
    }),
  ])
}
TextPreviewer.name = 'TextPreviewer'

// 响应式组件
const ObservedComponent = observer({
  components: {
    TextPreviewer,
  },
  setup(props, { slots }) {
    return () => h(TextPreviewer, {}, {
      default: (scopedProps) => slots.default?.(scopedProps),
    })
  },
})

// 作用域插槽组件
const ScopedSlotComponent = (props) => {
  return h(
    'div',
    {
      onClick: () => {
        props.onScopedFunc('作用域插槽传递事件函数，事件发生后进行值的回传')
      },
    },
    [props.slotProp]
  )
}

const { SchemaField } = createSchemaField({
  components: {
    ObservedComponent,
  },
})

const schema = {
  type: 'object',
  properties: {
    textPreview: {
      type: 'string',
      'x-component': 'ObservedComponent',
      'x-content': {
        default: ScopedSlotComponent,
      },
    },
  },
}
export default {
  components: { FormProvider, SchemaField },
  data() {
    return {
      form: createForm(),
      schema,
    }
  },
}
</script>
