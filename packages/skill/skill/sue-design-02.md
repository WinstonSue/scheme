# Sue Design 0.3 表单能力


运行依赖使用 `@w-sue/design-spec@0.3.0` 和当前框架的 `@w-sue/design-web-react@0.3.0` / `@w-sue/design-web-vue@0.3.0`。Vue 内部使用 `@w-sue/cssinjs@0.3.0`；Web 策略与组件参考技能为 `@w-sue/design-web-skill@0.3.0`。

默认采用新中性色、8px 基础圆角、28/32/36px 控件尺寸和明暗阴影。以 `ConfigProvider` 的 `theme` 配置主题；自定义页面使用 `data-theme` 时同步切换 `defaultAlgorithm` / `darkAlgorithm`。适配器样式随最近的 Provider 更新，设计器 `theme` 切换会同步画布和属性栏，`variables` 仍可覆盖设计器变量并动态更新。

默认使用 `@w-sue/design-spec/reset.css` 与组件运行时样式。无需额外导入 `dist/sue.css`；React 静态提取未覆盖日期、时间和日历，因此本项目不启用 `zeroRuntime`。适配器已有 `style` 和 `dist/schema.css` 入口继续保留。

React/Vue 同时支持 `AutoComplete`、`Mentions`、`Rate`、`Slider`、`Segmented`、`ColorPicker`、`Input.Search`、`Input.OTP`。使用前加入 `createSchemaField({ components })`；子组件通过注册的 `Input` 解析。选项型控件接受 Schema `enum` / 字段 `dataSource`，只读态显示标签。

`Slider` 保存数字或范围数字数组；OTP 保存字符串，每次输入和删除都同步，`onChange` 保留完整输入回调，`mask` 同样作用于只读显示。`ColorPickerValue` 为单色字符串或 `{ color: string, percent: number }[]` 渐变数组，清空为 `''`。混合单色/渐变字段省略 `type`，不要强制为 `string`，也不要保存颜色类实例或 CSS 渐变字符串。

日期/时间继续保存字符串或字符串数组，并支持原有格式配置。现有 Schema 名称保留。`Select` 旧属性 `dropdownMatchSelectWidth`、`bordered`、`showArrow` 与 `Slider` 旧 tooltip 属性仍由适配器兼容；新设置使用 `popupMatchSelectWidth`、`variant`、`suffixIcon`、`tooltip.open`、`tooltip.placement`。旧尺寸 `default` 映射到 `medium`。

`ArrayTable` 支持 `resizableColumns`、`onResizeColumn`、`onResizeColumnEnd`；`ArrayTable.Column` 的 `width`、`minWidth`、`maxWidth`、`resizable` 保留并透传。Vue 表格使用与 React 相同的 `items.properties` 列 Schema，兼容原有外层列声明。

## 注册与 Schema 示例

```ts
import { Input, FormItem, AutoComplete, Mentions, Rate, Slider, Segmented, ColorPicker } from '@w-sue/schema-extend-react'
// Vue 使用 @w-sue/schema-extend-vue；不要混用两个框架的组件。
const SchemaField = createSchemaField({ components: { Input, FormItem, AutoComplete, Mentions, Rate, Slider, Segmented, ColorPicker } })
```

```json
{
  "type": "object",
  "properties": {
    "rating": { "type": "number", "x-component": "Rate", "x-decorator": "FormItem" },
    "channel": { "type": "string", "enum": [{ "label": "邮件", "value": "email" }], "x-component": "Segmented", "x-decorator": "FormItem" },
    "code": { "type": "string", "x-component": "Input.OTP", "x-component-props": { "length": 6, "mask": true }, "x-decorator": "FormItem" },
    "color": { "x-component": "ColorPicker", "x-component-props": { "mode": ["single", "gradient"] }, "x-decorator": "FormItem" }
  }
}
```

此技能负责 Schema 协议、字段值、注册和联动。UI props 详情分别查阅上游 design-web-skill 与 design-web-components 的当前框架资料，不复制整套组件文档。
