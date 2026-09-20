# Migration from Ant Design / Fusion adapters

This release is a breaking change. Schema adapters only support **Sue Design Web 0.0.6** on **React 19** and **Vue 3.5**.

## Package mapping

| Removed | Replacement |
| --- | --- |
| `@schema/antd`, `@sue/schema-extend-antd`, `@sue/schema-antd` | `@sue/schema-extend-react` + `@sue/design-web-react` |
| `@schema/antdv`, `@schema/antdv-next`, `ant-design-vue` adapters | `@sue/schema-extend-vue` + `@sue/design-web-vue` |
| `@schema/next`, `@alifd/next` | `@sue/schema-extend-react` (Fusion is no longer supported) |
| `@designable/schema-antd` | `@designable/schema-react` |
| `@designable/schema-next` | removed |

`x-component` names (`Input`, `Select`, `FormItem`, `FormDialog`, `FormStep`, …) are unchanged. Component props follow Sue Design Web, not Ant Design.

## Runtime changes

- React peer: `^19.0.0`. Use `createRoot` instead of `ReactDOM.render`.
- Vue peer: `^3.5.0`.
- Date values stay schema strings via `dayjs` / `valueFormat`. Do not add `moment`.
- Styles: import `@sue/design-spec/reset.css`, then `@sue/design-web-react/dist/sue.css` or `@sue/design-web-vue/dist/sue.css` when not using zeroRuntime CSS-in-JS.
- FormStep no longer uses Steps; it keeps the same state API and renders local step navigation.
- FormDialog / FormDrawer keep the imperative API (`open` / `close` / `Footer`) but use Sue `open` and explicit footer slots.

## Install

```bash
npm install @sue/schema-view-react @sue/schema-extend-react @sue/design-web-react @sue/design-spec
# or
npm install @sue/schema-view-vue @sue/schema-extend-vue @sue/design-web-vue @sue/design-spec
```
