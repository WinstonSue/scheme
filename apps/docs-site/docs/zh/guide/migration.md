# 从 Ant Design / Fusion 适配层迁移

本次为破坏性变更。Schema 适配层只支持 **Sue Design Web 0.3**，框架基线为 **React 19** 与 **Vue 3.5**。

## 包名对照

| 已移除 | 替换 |
| --- | --- |
| `@schema/antd`、`@sue/schema-extend-antd` | `@w-sue/schema-extend-react` + `@w-sue/design-web-react` |
| `@schema/antdv`、`@schema/antdv-next`、`ant-design-vue` 适配 | `@w-sue/schema-extend-vue` + `@w-sue/design-web-vue` |
| `@schema/next`、`@alifd/next` | `@w-sue/schema-extend-react`（不再支持 Fusion） |
| `@designable/schema-antd` | `@designable/schema-react` |
| `@designable/schema-next` | 已删除 |

`x-component` 名称（`Input`、`Select`、`FormItem`、`FormDialog`、`FormStep` 等）保持不变。组件属性遵循 Sue Design Web，而不是 Ant Design。

## 运行时变化

- React peer：`^19.0.0`。请使用 `createRoot`，不要再用 `ReactDOM.render`。
- Vue peer：`^3.5.0`。
- Node.js `>=20.19`，pnpm 9。
- 日期值仍是 Schema 字符串，通过 `dayjs` / `valueFormat` 处理，不要引入 `moment`。
- 样式：引入 `@w-sue/design-spec/reset.css`，组件使用运行时样式；保留适配器自身的样式入口。
- FormStep 不再依赖 Steps，状态 API 不变，使用本地步骤导航。
- FormDialog / FormDrawer 保留命令式 API，内部改用 Sue 的 `open` 与显式 footer。
- `{{ }}` 默认使用失败即关闭的安全编译器。只有可信的任意 JavaScript 才应注册 `unsafeCompiler`。
- `uniqueItems` 现遵循 JSON Schema（重复项失败；`false` 关闭规则）。
- Schema 发布包使用 `exports` 和 `files`，并配置为在 npm 官方仓库公开发布。将依赖和导入中的 `@sue/schema-*` 更新为 `@w-sue/schema-*`。

## 安装

```bash
npm install @w-sue/schema-view-react @w-sue/schema-extend-react @w-sue/design-web-react @w-sue/design-spec
# 或
npm install @w-sue/schema-view-vue @w-sue/schema-extend-vue @w-sue/design-web-vue @w-sue/design-spec
```

## Sue Design 0.3

运行依赖使用 `@w-sue/design-spec@0.3.0` 和当前框架的 `@w-sue/design-web-react@0.3.0` / `@w-sue/design-web-vue@0.3.0`。Vue 内部使用 `@w-sue/cssinjs@0.3.0`；Web 策略与组件参考技能为 `@w-sue/design-web-skill@0.3.0`。

默认采用新中性色、8px 基础圆角、28/32/36px 控件尺寸和明暗阴影。以 `ConfigProvider` 的 `theme` 配置主题；自定义页面使用 `data-theme` 时同步切换 `defaultAlgorithm` / `darkAlgorithm`。适配器样式随最近的 Provider 更新，设计器 `theme` 切换会同步画布和属性栏，`variables` 仍可覆盖设计器变量并动态更新。

默认使用 `@w-sue/design-spec/reset.css` 与组件运行时样式。无需额外导入 `dist/sue.css`；React 静态提取未覆盖日期、时间和日历，因此本项目不启用 `zeroRuntime`。适配器已有 `style` 和 `dist/schema.css` 入口继续保留。

React/Vue 同时支持 `AutoComplete`、`Mentions`、`Rate`、`Slider`、`Segmented`、`ColorPicker`、`Input.Search`、`Input.OTP`。使用前加入 `createSchemaField({ components })`；子组件通过注册的 `Input` 解析。选项型控件接受 Schema `enum` / 字段 `dataSource`，只读态显示标签。

`Slider` 保存数字或范围数字数组；OTP 保存字符串，每次输入和删除都同步，`onChange` 保留完整输入回调，`mask` 同样作用于只读显示。`ColorPickerValue` 为单色字符串或 `{ color: string, percent: number }[]` 渐变数组，清空为 `''`。混合单色/渐变字段省略 `type`，不要强制为 `string`，也不要保存颜色类实例或 CSS 渐变字符串。

日期/时间继续保存字符串或字符串数组，并支持原有格式配置。现有 Schema 名称保留。`Select` 旧属性 `dropdownMatchSelectWidth`、`bordered`、`showArrow` 与 `Slider` 旧 tooltip 属性仍由适配器兼容；新设置使用 `popupMatchSelectWidth`、`variant`、`suffixIcon`、`tooltip.open`、`tooltip.placement`。旧尺寸 `default` 映射到 `medium`。

`ArrayTable` 支持 `resizableColumns`、`onResizeColumn`、`onResizeColumnEnd`；`ArrayTable.Column` 的 `width`、`minWidth`、`maxWidth`、`resizable` 保留并透传。Vue 表格使用与 React 相同的 `items.properties` 列 Schema，兼容原有外层列声明。

命令式弹窗和抽屉需将 `FormDialog.Portal` / `FormDrawer.Portal` 放在对应 Sue `ConfigProvider` 内以继承主题及应用上下文。嵌套宿主使用不同的 `id`，调用工厂时传入相同 id；仍支持独立调用。
