# Extend API

Adapters wrap Sue Design Web. They are not Ant Design compatible.

```ts
import { FormItem, Input, Submit, FormStep } from '@w-sue/schema-extend-react'
// or
import { FormItem, Input, Submit, FormStep } from '@w-sue/schema-extend-vue'
```

`x-component` names stay the same (`Input`, `Select`, `FormItem`, `FormDialog`, `FormStep`, …). Component props follow Sue Design Web.

`FormStep.next()` / `back()` return `Promise<boolean>` and clamp the current index to the available panes.

## Sue Design 0.3

Use `@w-sue/design-spec@0.3.0` and the matching `@w-sue/design-web-react@0.3.0` or `@w-sue/design-web-vue@0.3.0`. Vue consumes `@w-sue/cssinjs@0.3.0`; Web strategy and component-reference skills use `@w-sue/design-web-skill@0.3.0`.

The default theme adopts neutral surfaces, an 8px base radius, 28/32/36px control heights and updated light/dark elevation. Configure themes through `ConfigProvider`. Pair `data-theme` with `defaultAlgorithm` / `darkAlgorithm` when using custom page frames. Adapter styles follow the nearest provider; designer `theme` and `variables` update the canvas, settings and preview.

Use `@w-sue/design-spec/reset.css` and runtime component styles. Additional `dist/sue.css` imports are unnecessary; React's static extract omits date/time/calendar styles, so this project keeps runtime styling enabled. Existing adapter `style` and `dist/schema.css` exports remain available.

Both adapters export `AutoComplete`, `Mentions`, `Rate`, `Slider`, `Segmented`, `ColorPicker`, `Input.Search` and `Input.OTP`. Register them with `createSchemaField({ components })`; Input subcomponents resolve through the registered Input. Options accept Schema enums / field dataSource and show labels in readPretty mode.

Slider values are numbers or number arrays. OTP values are strings updated on every input/delete, while onChange retains completion semantics; mask also applies to readPretty. ColorPickerValue is a CSS color string or an array of `{ color: string, percent: number }` stops; clear produces `''`. Omit Schema type for mixed single/gradient fields; do not force string validation or store Color instances / CSS gradient strings.

Existing names and date/time string formats remain supported. Select's legacy dropdownMatchSelectWidth/bordered/showArrow and Slider's legacy tooltip properties are translated by the adapter. New settings use popupMatchSelectWidth/variant/suffixIcon and tooltip.open/tooltip.placement. The default size alias maps to medium.

ArrayTable forwards resizableColumns/onResizeColumn/onResizeColumnEnd, with column width/minWidth/maxWidth/resizable intact. Vue accepts the same items.properties column schema as React and retains legacy outer column declarations.
