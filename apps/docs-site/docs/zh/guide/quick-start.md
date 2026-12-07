# 快速开始

## 安装依赖

### 安装内核库

使用 Schema 必须要用到 @w-sue/schema-core，它负责管理表单的状态、校验与联动。

```bash
$ npm install --save @w-sue/schema-core
```

### 安装 UI 桥接库

**React 用户**

```bash
$ npm install --save @w-sue/schema-view-react
```

**Vue 用户**

```bash
$ npm install --save @w-sue/schema-view-vue
```

### 安装组件库

Schema 适配层封装 [Sue Design Web](https://www.npmjs.com/package/@w-sue/design-web-react)，保留 Schema 的 `x-component` 名称。适配层 **不兼容** Ant Design API。

**React 用户**

```bash
$ npm install --save @w-sue/design-web-react @w-sue/design-spec @w-sue/schema-extend-react
```

**Vue 用户**

```bash
$ npm install --save @w-sue/design-web-vue @w-sue/design-spec @w-sue/schema-extend-vue
```

对等依赖范围：Vue `^3.5.0`，React `^19.0.0`，`@w-sue/design-web-*@^0.2.0`。

需要 **Node.js >= 20.19** 与 pnpm 9。`@w-sue` 公开包从 [npm 官方仓库](/zh/guide/private-registry) 安装。

## 导入依赖

```ts
import React from 'react'
import { createForm } from '@w-sue/schema-core'
import { FormProvider, Field } from '@w-sue/schema-view-react'
import { FormItem, Input } from '@w-sue/schema-extend-react'
import '@w-sue/design-spec/reset.css'
```

## 具体用例

```tsx
import React from 'react'
import { createRoot } from 'react-dom/client'
import { createForm } from '@w-sue/schema-core'
import { FormProvider, FormConsumer, Field } from '@w-sue/schema-view-react'
import {
  FormItem,
  FormLayout,
  Input,
  FormButtonGroup,
  Submit,
} from '@w-sue/schema-extend-react'
import '@w-sue/design-spec/reset.css'

const form = createForm()

const App = () => {
  return (
    <FormProvider form={form}>
      <FormLayout layout="vertical">
        <Field
          name="input"
          title="输入框"
          required
          initialValue="Hello world"
          decorator={[FormItem]}
          component={[Input]}
        />
      </FormLayout>
      <FormConsumer>
        {() => (
          <div
            style={{
              marginBottom: 20,
              padding: 5,
              border: '1px dashed #666',
            }}
          >
            实时响应：{form.values.input}
          </div>
        )}
      </FormConsumer>
      <FormButtonGroup>
        <Submit onSubmit={console.log}>提交</Submit>
      </FormButtonGroup>
    </FormProvider>
  )
}

createRoot(document.getElementById('root')!).render(<App />)
```

如果此前使用 `@schema/antd`、`@schema/antdv` 或 `@schema/next`，请阅读[迁移说明](/zh/guide/migration)。
