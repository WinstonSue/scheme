# Migration from Ant Design / Fusion adapters

This release is a breaking change. Schema adapters only support **Sue Design Web 0.3** on **React 19** and **Vue 3.5**.

## Package mapping

| Removed | Replacement |
| --- | --- |
| `@schema/antd`, `@sue/schema-extend-antd`, `@sue/schema-antd` | `@w-sue/schema-extend-react` + `@w-sue/design-web-react` |
| `@schema/antdv`, `@schema/antdv-next`, `ant-design-vue` adapters | `@w-sue/schema-extend-vue` + `@w-sue/design-web-vue` |
| `@schema/next`, `@alifd/next` | `@w-sue/schema-extend-react` (Fusion is no longer supported) |
| `@designable/schema-antd` | `@designable/schema-react` |
| `@designable/schema-next` | removed |

`x-component` names (`Input`, `Select`, `FormItem`, `FormDialog`, `FormStep`, …) are unchanged. Component props follow Sue Design Web, not Ant Design.

## Runtime changes

- React peer: `^19.0.0`. Use `createRoot` instead of `ReactDOM.render`.
- Vue peer: `^3.5.0`.
- Node.js `>=20.19` and pnpm 9.
- Date values stay schema strings via `dayjs` / `valueFormat`. Do not add `moment`.
- Styles: import `@w-sue/design-spec/reset.css` and retain runtime component styles plus the adapter style entry.
- FormStep no longer uses Steps; it keeps the same state API and renders local step navigation.
- FormDialog / FormDrawer keep the imperative API (`open` / `close` / `Footer`) but use Sue `open` and explicit footer slots.
- `{{ }}` expressions use a fail-closed safe compiler. Register `unsafeCompiler` only for trusted arbitrary JavaScript.
- `uniqueItems` now follows JSON Schema (duplicates fail; `false` disables the rule).
- Schema packages use `exports` and `files` and are configured for public release on the official npm registry. Update `@sue/schema-*` dependencies and imports to `@w-sue/schema-*`.

## Install

```bash
npm install @w-sue/schema-view-react @w-sue/schema-extend-react @w-sue/design-web-react @w-sue/design-spec
# or
npm install @w-sue/schema-view-vue @w-sue/schema-extend-vue @w-sue/design-web-vue @w-sue/design-spec
```

## Sue Design 0.3

Use `@w-sue/design-spec@0.3.0` and the matching `@w-sue/design-web-react@0.3.0` or `@w-sue/design-web-vue@0.3.0`. Vue consumes `@w-sue/cssinjs@0.3.0`; Web strategy and component-reference skills use `@w-sue/design-web-skill@0.3.0`.

The default theme adopts neutral surfaces, an 8px base radius, 28/32/36px control heights and updated light/dark elevation. Configure themes through `ConfigProvider`. Pair `data-theme` with `defaultAlgorithm` / `darkAlgorithm` when using custom page frames. Adapter styles follow the nearest provider; designer `theme` and `variables` update the canvas, settings and preview.

Use `@w-sue/design-spec/reset.css` and runtime component styles. Additional `dist/sue.css` imports are unnecessary; React's static extract omits date/time/calendar styles, so this project keeps runtime styling enabled. Existing adapter `style` and `dist/schema.css` exports remain available.

Both adapters export `AutoComplete`, `Mentions`, `Rate`, `Slider`, `Segmented`, `ColorPicker`, `Input.Search` and `Input.OTP`. Register them with `createSchemaField({ components })`; Input subcomponents resolve through the registered Input. Options accept Schema enums / field dataSource and show labels in readPretty mode.

Slider values are numbers or number arrays. OTP values are strings updated on every input/delete, while onChange retains completion semantics; mask also applies to readPretty. ColorPickerValue is a CSS color string or an array of `{ color: string, percent: number }` stops; clear produces `''`. Omit Schema type for mixed single/gradient fields; do not force string validation or store Color instances / CSS gradient strings.

Existing names and date/time string formats remain supported. Select's legacy dropdownMatchSelectWidth/bordered/showArrow and Slider's legacy tooltip properties are translated by the adapter. New settings use popupMatchSelectWidth/variant/suffixIcon and tooltip.open/tooltip.placement. The default size alias maps to medium.

ArrayTable forwards resizableColumns/onResizeColumn/onResizeColumnEnd, with column width/minWidth/maxWidth/resizable intact. Vue accepts the same items.properties column schema as React and retains legacy outer column declarations.

For imperative dialogs and drawers, mount `FormDialog.Portal` / `FormDrawer.Portal` inside the relevant Sue `ConfigProvider` to retain its theme and application context. Give each nested host a unique `id` and pass that id to the factory. Standalone calls remain supported.
