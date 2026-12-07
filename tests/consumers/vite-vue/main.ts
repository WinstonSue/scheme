import { createApp, defineComponent, h, ref } from 'vue'
import { createForm } from '@w-sue/schema-core'
import { FormProvider, createSchemaField } from '@w-sue/schema-view-vue'
import * as controls from '@w-sue/schema-extend-vue'
import { ConfigProvider, theme } from '@w-sue/design-web-vue'
import { initialValues, schema } from '../schema'
import '@w-sue/schema-extend-vue/dist/schema.css'

Object.assign(window, { controls, framework: 'vue' })
const form = createForm({ initialValues })
const counters = { completed: 0, searched: 0, resized: 0 }
const { SchemaField } = createSchemaField({
  components: controls,
  scope: {
    beforeUpload: () => false,
    onComplete: () => counters.completed++,
    onSearch: () => counters.searched++,
    onResize: () => counters.resized++,
  },
})
const OverlayContent = defineComponent({
  setup: () => () => h(controls.Input, { value: 'Overlay content' }),
})
createApp(
  defineComponent({
    setup() {
      const appearance = ref('light'),
        brand = ref('#1677ff'),
        size = ref('default')
      Object.assign(window, {
        form,
        counters,
        setAppearance: (value: string) => (appearance.value = value),
        setBrand: (value: string) => (brand.value = value),
        setSize: (value: string) => (size.value = value),
      })
      const button = (label: string, onClick: () => any) =>
        h('button', { onClick }, label)
      const renderMain = () =>
        h(
          'main',
          { 'data-theme': appearance.value, style: { padding: '24px' } },
          [
            button('Reset', () => form.reset()),
            button('Read pretty', () => form.setPattern('readPretty')),
            button('Edit', () => form.setPattern('editable')),
            button('Dialog', () =>
              controls
                .FormDialog('Dialog', OverlayContent)
                .open()
                .catch(() => {})
            ),
            button('Drawer', () =>
              controls
                .FormDrawer('Drawer', OverlayContent)
                .open()
                .catch(() => {})
            ),
            h(FormProvider, { form }, () =>
              h(controls.FormLayout, { size: size.value as any }, () =>
                h(SchemaField, { schema })
              )
            ),
            h(
              ConfigProvider,
              {
                theme: {
                  algorithm: theme.defaultAlgorithm,
                  token: { colorPrimary: '#722ed1' },
                },
              },
              () =>
                h(
                  controls.FormItem,
                  { label: 'Nested', 'data-testid': 'nested' },
                  () => h(controls.Input, { value: 'Nested theme' })
                )
            ),
          ]
        )
      return () =>
        h(
          ConfigProvider,
          {
            theme: {
              algorithm:
                appearance.value === 'dark'
                  ? theme.darkAlgorithm
                  : theme.defaultAlgorithm,
              token: { colorPrimary: brand.value },
            },
          },
          () =>
            h(controls.FormDialog.Portal, null, () =>
              h(controls.FormDrawer.Portal, null, renderMain)
            )
        )
    },
  })
).mount('#root')
