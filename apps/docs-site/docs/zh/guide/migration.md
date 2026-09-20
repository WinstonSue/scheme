# 从 Ant Design / Fusion 适配层迁移

本次为破坏性变更。Schema 适配层只支持 **Sue Design Web 0.0.6**，框架基线为 **React 19** 与 **Vue 3.5**。

## 包名对照

| 已移除 | 替换 |
| --- | --- |
| `@schema/antd`、`@sue/schema-extend-antd` | `@sue/schema-extend-react` + `@sue/design-web-react` |
| `@schema/antdv`、`@schema/antdv-next`、`ant-design-vue` 适配 | `@sue/schema-extend-vue` + `@sue/design-web-vue` |
| `@schema/next`、`@alifd/next` | `@sue/schema-extend-react`（不再支持 Fusion） |
| `@designable/schema-antd` | `@designable/schema-react` |
| `@designable/schema-next` | 已删除 |

`x-component` 名称（`Input`、`Select`、`FormItem`、`FormDialog`、`FormStep` 等）保持不变。组件属性遵循 Sue Design Web，而不是 Ant Design。

## 运行时变化

- React peer：`^19.0.0`。请使用 `createRoot`，不要再用 `ReactDOM.render`。
- Vue peer：`^3.5.0`。
- 日期值仍是 Schema 字符串，通过 `dayjs` / `valueFormat` 处理，不要引入 `moment`。
- 样式：先引入 `@sue/design-spec/reset.css`，非 zeroRuntime 时再引入 `@sue/design-web-*/dist/sue.css`。
- FormStep 不再依赖 Steps，状态 API 不变，使用本地步骤导航。
- FormDialog / FormDrawer 保留命令式 API，内部改用 Sue 的 `open` 与显式 footer。

## 安装

```bash
npm install @sue/schema-view-react @sue/schema-extend-react @sue/design-web-react @sue/design-spec
# 或
npm install @sue/schema-view-vue @sue/schema-extend-vue @sue/design-web-vue @sue/design-spec
```
