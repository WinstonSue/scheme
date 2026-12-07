import React, { useState } from 'react'
import { createRoot } from 'react-dom/client'
import { createForm } from '@w-sue/schema-core'
import { FormProvider, createSchemaField } from '@w-sue/schema-view-react'
import * as controls from '@w-sue/schema-extend-react'
import { ConfigProvider, theme } from '@w-sue/design-web-react'
import { initialValues, schema } from '../schema'
import '@w-sue/schema-extend-react/dist/schema.css'

Object.assign(window, { controls, framework: 'react' })
const form = createForm({ initialValues })
const counters = { completed: 0, searched: 0, resized: 0 }
const SchemaField = createSchemaField({
  components: controls,
  scope: {
    beforeUpload: () => false,
    onComplete: () => counters.completed++,
    onSearch: () => counters.searched++,
    onResize: () => counters.resized++,
  },
})
function App() {
  const [appearance, setAppearance] = useState('light')
  const [brand, setBrand] = useState('#1677ff')
  const [size, setSize] = useState<'small' | 'default' | 'large'>('default')
  Object.assign(window, { form, counters, setAppearance, setBrand, setSize })
  return (
    <ConfigProvider
      theme={
        {
          algorithm:
            appearance === 'dark'
              ? theme.darkAlgorithm
              : theme.defaultAlgorithm,
          token: { colorPrimary: brand },
          motion: false,
        } as any
      }
    >
      <controls.FormDialog.Portal>
        <controls.FormDrawer.Portal>
          <main data-theme={appearance} style={{ padding: 24 }}>
            <button
              onClick={() => {
                form.reset()
              }}
            >
              Reset
            </button>
            <button
              onClick={() => {
                form.setPattern('readPretty')
              }}
            >
              Read pretty
            </button>
            <button
              onClick={() => {
                form.setPattern('editable')
              }}
            >
              Edit
            </button>
            <button
              onClick={() =>
                controls
                  .FormDialog('Dialog', () => (
                    <controls.Input value="Dialog content" />
                  ))
                  .open()
                  .catch(() => {})
              }
            >
              Dialog
            </button>
            <button
              onClick={() =>
                controls
                  .FormDrawer('Drawer', () => (
                    <controls.Input value="Drawer content" />
                  ))
                  .open()
                  .catch(() => {})
              }
            >
              Drawer
            </button>
            <FormProvider form={form}>
              <controls.FormLayout size={size}>
                <SchemaField schema={schema as any} />
              </controls.FormLayout>
            </FormProvider>
            <ConfigProvider
              theme={{
                algorithm: theme.defaultAlgorithm,
                token: { colorPrimary: '#722ed1' },
              }}
            >
              <controls.FormItem label="Nested" data-testid="nested">
                <controls.Input value="Nested theme" />
              </controls.FormItem>
            </ConfigProvider>
          </main>
        </controls.FormDrawer.Portal>
      </controls.FormDialog.Portal>
    </ConfigProvider>
  )
}
createRoot(document.getElementById('root')!).render(<App />)
