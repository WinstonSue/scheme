<template>
  <div class="layout">
    <header class="header">
      <h1>JSON Schema → Vue 表单</h1>
      <p class="hint">
        左侧粘贴 Schema JSON Schema；右侧由 <code>SchemaField</code> 与
        <code>@sue/schema-extend-vue</code> 实时渲染。
      </p>
    </header>
    <div class="panes">
      <section class="pane editor-pane">
        <label class="pane-title">Schema（JSON）</label>
        <textarea
          v-model="jsonText"
          class="json-input"
          spellcheck="false"
          aria-label="JSON Schema"
        />
        <p v-if="parseError" class="error" role="alert">JSON 解析失败：{{ parseError }}</p>
      </section>
      <section class="pane preview-pane">
        <label class="pane-title">预览</label>
        <div v-if="!parsedSchema" class="placeholder">请输入合法 JSON</div>
        <div v-else class="form-wrap">
          <FormProvider :form="form">
            <SchemaField :key="schemaKey" :schema="parsedSchema" />
            <div class="actions">
              <Submit v-bind="{ onSubmit }">提交</Submit>
              <button type="button" class="ghost-btn" @click="openDialog">打开 Dialog</button>
              <button type="button" class="ghost-btn" @click="openDrawer">打开 Drawer</button>
              <button type="button" class="ghost-btn" @click="formStep.back()">
                上一步
              </button>
              <button type="button" class="ghost-btn" @click="formStep.next()">
                下一步
              </button>
            </div>
            <p v-if="submitMessage" class="submit-msg">{{ submitMessage }}</p>
            <FormConsumer v-slot="scope">
              <div class="values">
                <span class="values-label">表单值</span>
                <pre class="values-pre">{{ formatFormValues(scope) }}</pre>
              </div>
            </FormConsumer>
          </FormProvider>
        </div>
      </section>
    </div>
  </div>
</template>

<script setup lang="ts">
import {
  ArrayItems,
  Checkbox,
  DatePicker,
  FormDialog,
  FormDrawer,
  FormItem,
  FormLayout,
  FormStep,
  Input,
  NumberPicker,
  Radio,
  Select,
  Submit,
  Switch,
  createFormStep,
} from '@sue/schema-extend-vue'
import { createForm, setValidateLanguage } from '@sue/schema-core'
import type { Form as SchemaForm } from '@sue/schema-core'
import {
  FormConsumer,
  FormProvider,
  createSchemaField,
} from '@sue/schema-view-vue'
import { defineComponent, h, ref, shallowRef, watch } from 'vue'

setValidateLanguage('zh-CN')

const DEFAULT_SCHEMA = `{
  "type": "object",
  "properties": {
    "step": {
      "type": "void",
      "x-component": "FormStep",
      "x-component-props": { "formStep": "{{formStep}}" },
      "properties": {
        "basic": {
          "type": "void",
          "x-component": "FormStep.StepPane",
          "x-component-props": { "title": "基础" },
          "properties": {
            "username": {
              "type": "string",
              "title": "用户名",
              "required": true,
              "x-decorator": "FormItem",
              "x-component": "Input",
              "x-component-props": { "placeholder": "请输入用户名" }
            },
            "role": {
              "type": "string",
              "title": "角色",
              "x-decorator": "FormItem",
              "x-component": "Select",
              "x-component-props": {
                "options": [
                  { "label": "访客", "value": "guest" },
                  { "label": "管理员", "value": "admin" }
                ],
                "placeholder": "请选择"
              }
            },
            "adminCode": {
              "type": "string",
              "title": "管理员口令",
              "x-decorator": "FormItem",
              "x-component": "Input",
              "x-reactions": {
                "dependencies": ["role"],
                "fulfill": { "state": { "visible": "{{$deps[0] === \\"admin\\"}}" } }
              }
            }
          }
        },
        "more": {
          "type": "void",
          "x-component": "FormStep.StepPane",
          "x-component-props": { "title": "更多" },
          "properties": {
            "birthday": {
              "type": "string",
              "title": "生日",
              "x-decorator": "FormItem",
              "x-component": "DatePicker"
            },
            "enabled": {
              "type": "boolean",
              "title": "启用",
              "x-decorator": "FormItem",
              "x-component": "Switch"
            },
            "tags": {
              "type": "array",
              "title": "标签",
              "x-decorator": "FormItem",
              "x-component": "ArrayItems",
              "items": {
                "type": "string",
                "x-decorator": "FormItem",
                "x-component": "Input"
              }
            },
            "statusText": {
              "type": "string",
              "title": "只读状态",
              "default": "readPretty",
              "x-decorator": "FormItem",
              "x-component": "Input",
              "x-pattern": "readPretty"
            },
            "agree": {
              "type": "boolean",
              "title": "同意协议",
              "required": true,
              "x-decorator": "FormItem",
              "x-component": "Checkbox",
              "x-content": "我已阅读并同意"
            }
          }
        }
      }
    }
  }
}`

const formStep = createFormStep()

const { SchemaField } = createSchemaField({
  components: {
    FormItem,
    FormLayout,
    FormStep,
    'FormStep.StepPane': FormStep.StepPane,
    Input,
    InputNumber: NumberPicker,
    NumberPicker,
    Select,
    Checkbox,
    Radio,
    DatePicker,
    Switch,
    ArrayItems,
    Submit,
  } as never,
  scope: {
    formStep,
  },
})

const jsonText = ref(DEFAULT_SCHEMA)
const parseError = ref('')
const parsedSchema = shallowRef<Record<string, unknown> | null>(null)
const schemaKey = ref(0)
const submitMessage = ref('')

const form = createForm({ validateFirst: true })

const OverlayInner = defineComponent({
  name: 'OverlayInner',
  setup() {
    return () =>
      h(SchemaField, {
        schema: {
          type: 'object',
          properties: {
            note: {
              type: 'string',
              title: '备注',
              required: true,
              'x-decorator': 'FormItem',
              'x-component': 'Input',
            },
          },
        },
      })
  },
})

function formatFormValues(scope: { form: SchemaForm }) {
  return JSON.stringify(scope.form.values, null, 2)
}

async function onSubmit(values: Record<string, unknown>) {
  submitMessage.value = `已提交 ${JSON.stringify(values)}`
}

function openDialog() {
  FormDialog('Dialog 示例', OverlayInner)
    .open()
    .then((values) => {
      submitMessage.value = `Dialog: ${JSON.stringify(values)}`
    })
    .catch(() => undefined)
}

function openDrawer() {
  FormDrawer('Drawer 示例', OverlayInner)
    .open()
    .then((values) => {
      submitMessage.value = `Drawer: ${JSON.stringify(values)}`
    })
    .catch(() => undefined)
}

watch(
  jsonText,
  () => {
    try {
      parseError.value = ''
      parsedSchema.value = JSON.parse(jsonText.value) as Record<string, unknown>
      form.reset()
      schemaKey.value += 1
    } catch (e) {
      parseError.value = (e as Error).message
      parsedSchema.value = null
    }
  },
  { immediate: true }
)
</script>

<style scoped>
.layout {
  min-height: 100vh;
  padding: 1rem 1.25rem 2rem;
  box-sizing: border-box;
  background: #f5f5f7;
  color: #1d1d1f;
  font-family:
    system-ui,
    -apple-system,
    'Segoe UI',
    Roboto,
    sans-serif;
}

.header {
  max-width: 1400px;
  margin: 0 auto 1rem;
}

.header h1 {
  margin: 0 0 0.35rem;
  font-size: 1.35rem;
  font-weight: 600;
}

.hint {
  margin: 0;
  font-size: 0.875rem;
  color: #6e6e73;
}

.hint code {
  font-size: 0.8em;
  padding: 0.1em 0.35em;
  background: #e8e8ed;
  border-radius: 4px;
}

.panes {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 1rem;
  max-width: 1400px;
  margin: 0 auto;
  min-height: calc(100vh - 120px);
}

@media (max-width: 900px) {
  .panes {
    grid-template-columns: 1fr;
  }
}

.pane {
  display: flex;
  flex-direction: column;
  background: #fff;
  border-radius: 10px;
  border: 1px solid #e5e5ea;
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.06);
  overflow: hidden;
}

.pane-title {
  font-size: 0.75rem;
  font-weight: 600;
  text-transform: uppercase;
  letter-spacing: 0.04em;
  color: #86868b;
  padding: 0.65rem 1rem;
  border-bottom: 1px solid #f0f0f2;
  background: #fafafa;
}

.json-input {
  flex: 1;
  min-height: 420px;
  margin: 0;
  padding: 1rem;
  border: none;
  resize: vertical;
  font-family: ui-monospace, SFMono-Regular, Menlo, Monaco, monospace;
  font-size: 13px;
  line-height: 1.5;
  background: #fff;
}

.json-input:focus {
  outline: none;
}

.error {
  margin: 0;
  padding: 0.5rem 1rem;
  font-size: 0.8125rem;
  color: #d4380d;
  background: #fff2e8;
  border-top: 1px solid #ffbb96;
}

.preview-pane .form-wrap {
  padding: 1rem 1.25rem 1.5rem;
  flex: 1;
  overflow: auto;
}

.placeholder {
  padding: 2rem 1.25rem;
  color: #86868b;
  font-size: 0.9rem;
}

.actions {
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem;
  margin-top: 1rem;
}

.ghost-btn {
  height: 32px;
  padding: 0 12px;
  border: 1px solid #d9d9d9;
  border-radius: 6px;
  background: #fff;
  cursor: pointer;
}

.ghost-btn:disabled {
  opacity: 0.45;
  cursor: not-allowed;
}

.submit-msg {
  margin: 0.75rem 0 0;
  font-size: 0.8125rem;
  color: #1677ff;
}

.values {
  margin-top: 1.5rem;
  padding-top: 1rem;
  border-top: 1px solid #f0f0f2;
}

.values-label {
  display: block;
  font-size: 0.75rem;
  font-weight: 600;
  color: #86868b;
  margin-bottom: 0.5rem;
}

.values-pre {
  margin: 0;
  padding: 0.75rem;
  font-size: 12px;
  line-height: 1.45;
  background: #f5f5f7;
  border-radius: 6px;
  overflow: auto;
  max-height: 200px;
}
</style>
