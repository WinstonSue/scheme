# @w-sue/schema-* ISchema 完整字段参考

## JSON Schema 原生字段 → Field 状态映射

以下字段写在 Schema 中后，会通过 `patchSchemaCompile` 自动同步到引擎字段（`Field`）状态。

| Schema 字段 | Field 状态属性 | 说明 |
|-------------|---------------|------|
| `title` | `title` | 字段标题/标签 |
| `description` | `description` | 字段描述 |
| `default` | `initialValue` | 初始值（非受控默认值） |
| `enum` | `dataSource` | 选项列表，自动转为 `[{ label, value }]` 格式 |
| `readOnly` | `readOnly` | 只读（标准 JSON Schema） |
| `writeOnly` | `editable` | 表单可编辑（JSON Schema 语义为"只写"） |

## x-* 扩展字段 → Field 状态映射

| Schema 字段 | Field 状态属性 | 说明 |
|-------------|---------------|------|
| `x-value` | `value` | 受控值 |
| `x-editable` | `editable` | 是否可编辑 |
| `x-disabled` | `disabled` | 是否禁用 |
| `x-read-pretty` | `readPretty` | 是否阅读态 |
| `x-read-only` | `readOnly` | 是否只读 |
| `x-visible` | `visible` | 是否可见 |
| `x-hidden` | `hidden` | 是否隐藏（占位） |
| `x-display` | `display` | 展示状态（`visible` / `hidden` / `none`） |
| `x-pattern` | `pattern` | 交互模式（`editable` / `readOnly` / `disabled` / `readPretty`） |
| `x-validator` | `validator` | 校验器 |
| `x-decorator` | `decoratorType` | 装饰器组件名 |
| `x-component` | `componentType` | 渲染组件名 |
| `x-decorator-props` | `decoratorProps` | 装饰器 props |
| `x-component-props` | `componentProps` | 组件 props |
| `x-content` | `content` | 组件内容（children） |
| `x-data` | `data` | 自定义透传数据 |

## 标准 JSON Schema 校验属性（同步到 validator 规则）

下列字段会通过 `setValidatorRule` 注册为字段校验规则：

| 字段 | 校验语义 |
|------|---------|
| `required` | 必填（`true` / `false` / 字段名数组） |
| `format` | 格式校验（`email` / `url` / `date` 等） |
| `pattern` | 正则表达式 |
| `maxLength` | 最大字符数 |
| `minLength` | 最小字符数 |
| `maximum` | 最大值（含） |
| `minimum` | 最小值（含） |
| `exclusiveMaximum` | 最大值（不含） |
| `exclusiveMinimum` | 最小值（不含） |
| `maxItems` | 数组最多元素数 |
| `minItems` | 数组最少元素数 |
| `maxProperties` | 对象最多属性数 |
| `minProperties` | 对象最少属性数 |
| `uniqueItems` | 数组元素唯一性 |
| `const` | 值必须等于该常量 |
| `multipleOf` | 值必须是该数的倍数 |

## 嵌套 Schema 字段（不参与 `{{ }}` 编译的子树）

| 字段 | 说明 |
|------|------|
| `properties` | 对象子字段集合，`Record<string, ISchema>` |
| `patternProperties` | 正则匹配动态 key 的子字段 |
| `additionalProperties` | 附加属性 Schema |
| `items` | 数组项 Schema（单个或数组） |
| `additionalItems` | 附加数组项 Schema |
| `definitions` | Schema 定义集，供 `$ref` 引用 |
| `x-reactions` | 联动规则（编译时做 shallowCompile） |

## x-pattern 取值

| 值 | 说明 |
|----|------|
| `editable` | 可编辑（默认） |
| `readOnly` | 只读，值存在但不可修改 |
| `disabled` | 禁用 |
| `readPretty` | 阅读态，无输入框，只展示文本 |

## x-display 取值

| 值 | 说明 |
|----|------|
| `visible` | 正常显示（默认） |
| `hidden` | 隐藏但保留 DOM 占位，值仍存在 |
| `none` | 完全不渲染，值也被清除 |

## enum / dataSource 格式

`enum` 数组元素支持以下格式，会自动规范化为 `{ label, value }` 结构：

```json
["选项A", "选项B"]
[1, 2, 3]
[{ "label": "选项A", "value": "a" }]
[{ "label": "选项A", "value": "a", "disabled": true }]
```

## x-validator 格式

```json
"required"                              // 内置规则名
"email"                                 // 内置格式名
{ "required": true, "message": "必填" }
{ "min": 0, "max": 100 }
[{ "required": true }, { "min": 6 }]   // 多条规则
"{{ (value) => !value ? '必填' : '' }}" // 自定义函数表达式
```

内置 format 值：`email` / `url` / `phone` / `idcard` / `integer` / `number` / `qq` / `zh` / `date` / `zip`

## SchemaReaction 完整结构

```typescript
{
  dependencies?: string[] | { name?, type?, source?, property? }[] | Record<string, string>
  when?: string | boolean              // '{{ ... }}' 表达式，省略视为 true
  target?: string                      // 主动联动目标字段路径
  effects?: SchemaEffectTypes[]        // 触发时机，默认 ['onFieldInit', 'onFieldValueChange']
  fulfill?: {
    state?: Partial<IGeneralFieldState> // 字段状态补丁
    schema?: ISchema                    // Schema 补丁
    run?: string                        // 函数体字符串
  }
  otherwise?: {                        // 条件不满足时
    state?: Partial<IGeneralFieldState>
    schema?: ISchema
    run?: string
  }
}
```

## 特殊字段

| 字段 | 说明 |
|------|------|
| `version` | Schema 版本，默认 `"2.0"` |
| `name` | 字段 key（通常由父级 properties 的 key 决定，不需要手写） |
| `$ref` | 引用 `#/definitions/...` 路径，用于复用 Schema 片段 |
| `$namespace` | 命名空间，扩展用 |
| `x-index` | 同级 properties 中的渲染排序（数字，从 0 开始） |
| `x-compile-omitted` | 字符串数组，列出不做 `{{ }}` 编译的字段名 |
| `_isJSONSchemaObject` | 内部标识，`Schema` 实例自动添加，无需手写 |
