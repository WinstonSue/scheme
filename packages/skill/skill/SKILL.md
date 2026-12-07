---
name: sue-schema-writer
description: >-
  为 @w-sue/schema-* 框架编写符合协议的 JSON Schema 配置。当用户需要编写 @w-sue/schema-core 表单
  Schema、配置 x-component、x-decorator、x-reactions 联动、x-validator 校验规则，
  或将业务需求转换为可序列化的表单协议 JSON 时使用。
---

# @w-sue/schema-* JSON Schema 编写指南

## 协议概览

`@w-sue/schema-*` 在标准 JSON Schema 基础上以 `x-*` 前缀扩展 UI 和交互描述，形成一套
可序列化、可跨框架（React / Vue）使用的表单协议。

根结构通常为：

```json
{
  "type": "object",
  "properties": {
    "fieldName": { /* ISchema */ }
  }
}
```

## Schema 类型系统

| type | 说明 |
|------|------|
| `string` | 字符串字段 |
| `number` | 数字字段 |
| `boolean` | 布尔字段 |
| `array` | 数组字段，子项用 `items` 描述 |
| `object` | 对象字段，子字段用 `properties` 描述 |
| `void` | **虚节点**，不占数据结构，用于描述 UI 容器（Card、Tab、步骤等） |
| `date` / `datetime` | 日期/时间字段 |

## x-* 扩展字段速查

| 字段 | 类型 | 说明 |
|------|------|------|
| `x-component` | string | 渲染控件名，如 `"Input"` / `"Select"` |
| `x-component-props` | object | 控件 props，如 `{ "placeholder": "请输入" }` |
| `x-decorator` | string | 包裹容器名，通常为 `"FormItem"` |
| `x-decorator-props` | object | 容器 props |
| `x-pattern` | string | 交互模式：`editable` / `readOnly` / `disabled` / `readPretty` |
| `x-display` | string | 展示状态：`visible` / `hidden`（占位） / `none`（不渲染） |
| `x-validator` | string \| object \| array | 校验规则，见"校验"章节 |
| `x-reactions` | object \| array | 联动规则，见"联动"章节 |
| `x-value` | any | 受控值 |
| `x-index` | number | 同级字段渲染排序 |
| `x-visible` | boolean | 快捷显隐 |
| `x-hidden` | boolean | 快捷隐藏（占位） |
| `x-disabled` | boolean | 快捷禁用 |
| `x-editable` | boolean | 快捷可编辑 |
| `x-read-only` | boolean | 快捷只读 |
| `x-read-pretty` | boolean | 快捷阅读态 |
| `x-content` | any | 组件 children 内容 |
| `x-data` | object | 自定义透传数据 |
| `x-compile-omitted` | string[] | 跳过 `{{ }}` 编译的字段名列表 |

## `{{ }}` 表达式

任何 `x-*` 字段或 `default` / `enum` 的值都可以写成 `"{{ 表达式 }}"` 字符串，运行时编译为实际值。

内置作用域变量：

| 变量 | 说明 |
|------|------|
| `$self` | 当前字段实例（Field） |
| `$form` | 表单实例（Form） |
| `$values` | 表单当前值（整体 values 对象） |
| `$deps` | 被动联动时的依赖值数组，`$deps[0]` 为第一个依赖字段的值 |
| `$record` | 数组项场景下的当前行数据 |
| `$records` | 数组场景下所有行数据 |
| `$index` | 数组项场景下的当前行索引 |

示例：

```json
{
  "x-component-props": {
    "disabled": "{{ $form.values.status === 'closed' }}"
  }
}
```

## 联动（x-reactions）

### 被动联动（当前字段监听其他字段）

在**目标字段**上声明 `x-reactions`，通过 `dependencies` 指定依赖路径：

```json
{
  "x-reactions": {
    "dependencies": ["source"],
    "when": "{{ $deps[0] === 'show' }}",
    "fulfill": { "state": { "visible": true } },
    "otherwise": { "state": { "visible": false } }
  }
}
```

- `dependencies` 元素为字段路径字符串；访问非 `value` 属性用 `"fieldPath#propertyName"` 语法（如 `"a#visible"`）
- `when` 省略时视为恒真（始终执行 `fulfill`）

### 主动联动（当前字段控制其他字段）

在**源字段**上声明 `x-reactions`，通过 `target` 指定受控字段路径：

```json
{
  "x-reactions": {
    "when": "{{ $self.value === 'admin' }}",
    "target": "role",
    "fulfill": { "state": { "visible": true } },
    "otherwise": { "state": { "visible": false } }
  }
}
```

### fulfill / otherwise 可用属性

- `state`：字段状态补丁（`visible` / `disabled` / `readOnly` / `value` / `dataSource` 等）
- `schema`：局部 ISchema 补丁（覆盖 `x-component-props` 等）
- `run`：字符串，作为函数体执行（拥有完整作用域）

### effects（自定义触发时机）

默认在 `onFieldInit` 和 `onFieldValueChange` 触发。可通过 `effects` 覆盖：

```json
{
  "x-reactions": {
    "effects": ["onFieldInputValueChange"],
    "target": "field2",
    "fulfill": { "state": { "value": "{{ $self.value }}" } }
  }
}
```

可用 effects：`onFieldInit` / `onFieldMount` / `onFieldUnmount` / `onFieldValueChange` /
`onFieldInputValueChange` / `onFieldInitialValueChange` / `onFieldValidateStart` /
`onFieldValidateEnd` / `onFieldValidateFailed` / `onFieldValidateSuccess`

## 校验

### 标准 JSON Schema 校验属性（会自动同步到引擎校验规则）

`required` / `format` / `pattern` / `maxLength` / `minLength` / `maximum` / `minimum` /
`exclusiveMaximum` / `exclusiveMinimum` / `maxItems` / `minItems` / `maxProperties` /
`minProperties` / `uniqueItems` / `const` / `multipleOf`

### x-validator 扩展校验

```json
{ "x-validator": "email" }
{ "x-validator": { "required": true, "message": "必填" } }
{ "x-validator": [{ "min": 3 }, { "max": 20, "message": "最多20字符" }] }
{ "x-validator": "{{ (value) => value > 0 ? '' : '必须为正数' }}" }
```

内置校验格式：`email` / `url` / `phone` / `idcard` / `integer` / `number` / `qq` /
`zh` / `date` / `zip`

## 数组字段

```json
{
  "type": "array",
  "x-component": "ArrayTable",
  "x-decorator": "FormItem",
  "items": {
    "type": "object",
    "properties": {
      "name": { "type": "string", "x-component": "Input", "x-decorator": "FormItem", "title": "姓名" }
    }
  }
}
```

## $ref 与 definitions

```json
{
  "definitions": {
    "Address": {
      "type": "object",
      "properties": {
        "city": { "type": "string", "x-component": "Input" }
      }
    }
  },
  "type": "object",
  "properties": {
    "address": { "$ref": "#/definitions/Address" }
  }
}
```

## 进阶参考

- 完整字段映射表（JSON Schema 字段 → Field 状态）：见 [reference.md](reference.md)
- 常见场景完整示例（布局、联动、校验、数组）：见 [examples.md](examples.md)

## Sue Design 0.3 接入

涉及新控件、颜色序列化、OTP 或主题时，阅读 [Sue Design 0.3 表单能力](sue-design-02.md)。组件必须先注册；选择与宿主一致的 React/Vue 适配包。
