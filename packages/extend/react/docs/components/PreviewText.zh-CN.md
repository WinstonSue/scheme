# PreviewText

> 阅读态组件，主要用来实现类 Input，类 DatePicker 这些组件的阅读态

## 简单用例

```tsx
import React from 'react'
import { PreviewText, FormItem, FormLayout } from '@w-sue/schema-extend-react'
import { createForm } from '@w-sue/schema-core'
import { FormProvider, createSchemaField } from '@w-sue/schema-view-react'

const SchemaField = createSchemaField({
  components: {
    FormItem,
    PreviewText,
  },
})

const form = createForm()

export default () => {
  return (
    <FormLayout labelCol={6} wrapperCol={10}>
      <FormProvider form={form}>
        <SchemaField>
          <SchemaField.String
            x-decorator="FormItem"
            title="文本预览"
            x-component="PreviewText.Input"
            default={'Hello world'}
          />
          <SchemaField.String
            x-decorator="FormItem"
            title="选择项预览"
            x-component="PreviewText.Select"
            x-component-props={{
              mode: 'multiple',
            }}
            default={['123', '222']}
            enum={[
              { label: 'A111', value: '123' },
              { label: 'A222', value: '222' },
            ]}
          />
          <SchemaField.String
            x-decorator="FormItem"
            title="树选择预览"
            x-component="PreviewText.TreeSelect"
            x-component-props={{
              multiple: true,
            }}
            default={['123', '222']}
            enum={[
              { label: 'A111', value: '123' },
              { label: 'A222', value: '222' },
            ]}
          />
          <SchemaField.String
            x-decorator="FormItem"
            title="树选择（treeData）预览"
            x-component="PreviewText.TreeSelect"
            x-component-props={{
              multiple: true,
              treeNodeLabelProp: 'name',
              treeData: [
                { name: 'A111', value: '123' },
                { name: 'A222', value: '222' },
              ],
            }}
            default={['123', '222']}
          />
          <SchemaField.String
            x-decorator="FormItem"
            title="日期预览"
            x-component="PreviewText.DatePicker"
            default={'2020-11-23 22:15:20'}
          />
          <SchemaField.String
            x-decorator="FormItem"
            title="Cascader预览"
            x-component="PreviewText.Cascader"
            default={'yuhang'}
            enum={[
              {
                label: '杭州',
                value: 'hangzhou',
                children: [
                  {
                    label: '余杭',
                    value: 'yuhang',
                  },
                ],
              },
            ]}
          />
        </SchemaField>
      </FormProvider>
    </FormLayout>
  )
}
```

## 扩展阅读态

```tsx
import React from 'react'
import {
  PreviewText,
  FormItem,
  FormLayout,
  FormButtonGroup,
} from '@w-sue/schema-extend-react'
import { createForm } from '@w-sue/schema-core'
import {
  FormProvider,
  mapReadPretty,
  connect,
  createSchemaField,
} from '@w-sue/schema-view-react'
import { Button, Input as AntdInput } from '@w-sue/design-web-react'

const Input = connect(AntdInput, mapReadPretty(PreviewText.Input))

const SchemaField = createSchemaField({
  components: {
    Input,
    FormItem,
    PreviewText,
  },
})

const form = createForm()

export default () => {
  return (
    <PreviewText.Placeholder value="暂无数据">
      <FormLayout labelCol={6} wrapperCol={10}>
        <FormProvider form={form}>
          <SchemaField>
            <SchemaField.Markup
              type="string"
              x-decorator="FormItem"
              title="文本预览"
              required
              x-component="Input"
              default={'Hello world'}
            />
            <SchemaField.Markup
              type="string"
              x-decorator="FormItem"
              title="选择项预览"
              x-component="PreviewText.Select"
              x-component-props={{
                mode: 'multiple',
              }}
              default={['123']}
              enum={[
                { label: 'A111', value: '123' },
                { label: 'A222', value: '222' },
              ]}
            />
            <SchemaField.Markup
              type="string"
              x-decorator="FormItem"
              title="日期预览"
              x-component="PreviewText.DatePicker"
            />
            <SchemaField.Markup
              type="string"
              x-decorator="FormItem"
              title="Cascader预览"
              x-component="PreviewText.Cascader"
              default={'yuhang'}
              enum={[
                {
                  label: '杭州',
                  value: 'hangzhou',
                  children: [
                    {
                      label: '余杭',
                      value: 'yuhang',
                    },
                  ],
                },
              ]}
            />
          </SchemaField>
          <FormButtonGroup.FormItem>
            <Button
              onClick={() => {
                form.setState((state) => {
                  state.editable = !state.editable
                })
              }}
            >
              切换阅读态
            </Button>
          </FormButtonGroup.FormItem>
        </FormProvider>
      </FormLayout>
    </PreviewText.Placeholder>
  )
}
```

## API

### PreviewText.Input

其余 API 参考 `@w-sue/design-web-react` 对应组件

### PreviewText.Select

其余 API 参考 `@w-sue/design-web-react` 对应组件

### PreviewText.TreeSelect

其余 API 参考 `@w-sue/design-web-react` 对应组件

### PreviewText.Cascader

其余 API 参考 `@w-sue/design-web-react` 对应组件

### PreviewText.DatePicker

其余 API 参考 `@w-sue/design-web-react` 对应组件

### PreviewText.DateRangePicker

其余 API 参考 `@w-sue/design-web-react` 对应组件

### PreviewText.TimePicker

其余 API 参考 `@w-sue/design-web-react` 对应组件

### PreviewText.TimeRangePicker

其余 API 参考 `@w-sue/design-web-react` 对应组件

### PreviewText.NumberPicker

其余 API 参考 `@w-sue/design-web-react` 对应组件

### PreviewText.Placeholder

| 属性名 | 类型   | 描述       | 默认值 |
| ------ | ------ | ---------- | ------ |
| value  | stirng | 缺省占位符 | N/A    |

### PreviewText.usePlaceholder

```ts pure
interface usePlaceholder {
  (): string
}
```
