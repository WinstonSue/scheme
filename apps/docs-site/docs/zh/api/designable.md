# 设计器 API

- `@designable/core` — 引擎、`TreeNode`、视口
- `@designable/react` — React 设计器外壳
- `@designable/schema-react` — Sue Design Web 物料
- `@designable/schema-transformer` — 树与 JSON Schema 互转
- `@designable/schema-setters` — 属性设置器

```ts
import { transformToSchema } from '@designable/schema-transformer'
```

设计器物料同步新增 AutoComplete、Mentions、Segmented、ColorPicker、Input.Search、Input.OTP，Rate/Slider 使用表单适配器，支持只读预览。拖入、属性编辑、Schema/JSX 导出和重新加载使用相同注册表。

Sandbox 同步运行时主题及设计器变量。修改 `theme` 或 `variables` 会更新现有 iframe React root，保留字段和组件状态；使用 Vite ESM 产物时设置 `jsAssetType="module"`。
