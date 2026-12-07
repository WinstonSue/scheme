# Sue Design 0.2 同步验收

日期：2026-10-23。Schema 自身未发布，两个仓库原有未提交改动保留。

## 私服发布与版本

已按计划依次向现有私服发布 `latest`，显式使用 `restricted`：

- `@sue/design-spec@0.2.0`
- `@sue/cssinjs@0.0.7`
- `@sue/design-web-vue@0.2.0`
- `@sue/design-web-react@0.2.0`
- `@sue/design-web-skill@0.1.0`

消费验证发现两项兼容问题，另行发布补丁版本，未覆盖已发布版本：

- React `0.2.1`：补齐 React 19 严格类型消费所需的 JSX 类型兼容声明。
- Vue `0.2.1`：OTP 挂载后动态修改 disabled / mask 时，重新读取输入属性。

当前私服 latest 已确认：spec `0.2.0`、cssinjs `0.0.7`、React/Vue `0.2.1`、Web skill `0.1.0`。本项目开发、应用和消费示例精确锁定上述版本；组件包 peer 保持 `^0.2.0`。

上游独立发布脚本为 `ui-design/scripts/release-schema-dependencies.mjs`，仅发布指定归档，发布前运行归档消费验证，核对已有版本完整性并禁止覆盖。验收 tgz 位于本机 `/private/tmp/sue02-release`。

## 实施结果

- React/Vue 新增 AutoComplete、Mentions、Rate、Slider、Segmented、ColorPicker，补齐 Input.Search/OTP、只读展示、选项来源与禁用绑定。OTP 每次输入/删除同步字符串，同时保留完成回调。
- `ColorPickerValue` 导出单色字符串或 `{ color, percent }[]`，清空值为 `''`；混合颜色物料不强制字符串类型。
- 修复 Vue Tabs 内容、Collapse key、Upload/Dragger fileList、ArrayTable 标准列结构及样式前缀；映射事件关闭重复 attrs 透传，避免业务回调重复执行及字段值被原始事件覆盖。
- ArrayTable 保留列宽、最小/最大宽度、可拖动属性和业务回调。保留日期/时间字符串、范围数组与旧组件名称、尺寸及 Select/Slider 属性兼容。
- 适配层通过公开 `theme.useToken()` 建立局部变量；设计器映射 `--dn-*`，同步明暗、品牌色、尺寸、嵌套主题、画布、属性栏、预览与浮层。用户变量可覆盖、更新和移除。
- Sandbox 复用父级已解析的 token，动态更新现有 iframe React root，保留组件 DOM/状态并同步或移除自定义变量；避免重复执行暗色算法导致品牌色偏移。
- 新物料、属性设置、中英韩文案、资源分组、预览与代码导出同步。快速编辑标题后切换视图会先提交修改。
- 示例默认使用 reset 与运行时样式，保留适配器现有 style/CSS 发布入口。中英文接入、迁移、扩展和设计器文档及 Schema skill 已更新。
- 本次变更记录位于 [Changeset](.changeset/sue-design-02.md)。

## 已通过的验证

- 上游：目标包类型检查、规范/skill 校验、构建；主题/表格等专项 51 项，Vue OTP 专项 20 项；浏览器专项 10 项通过、2 项按原规则跳过。
- 上游归档与私服纯版本全新项目消费：ESM、React 19/Vue SSR、主题值、严格类型检查（`skipLibCheck: false`）、React/Vue Vite 构建通过。私服消费未使用 file/workspace 依赖替代 Sue Design。
- Schema：73 个单测套件、751 项测试、7 个快照通过；类型检查 40 个任务通过，包构建 22 个任务通过。最终 Sandbox 变更另行通过包构建及类型检查。
- React 设计器、Vue 应用和文档站构建通过；打包导出检查通过；既有消费检查通过，包含 Settings 的 React 18/19 严格类型、ESM/CJS、Vite 与浏览器消费。
- Schema skill 校验及 `git diff --check` 通过。
- 实际 tgz 安装后的三个 Vite 消费示例与设计器共 **20 项 Playwright 验收全部通过**。Sue 组件来自私服真实版本，覆盖新增控件、评分/单双滑块输入、OTP 输入/删除/完成、颜色/渐变/清空、日期及时间范围字符串数组、上传、Tabs/Collapse、数组增删、列宽拖拽限制及回调、只读/禁用/错误反馈、明暗/品牌/28-32-36px/嵌套主题，以及打开的日期面板、弹窗、抽屉。
- 设计器浏览器验证完成“拖入 → 编辑 → 预览 → 导出 Schema → 重新加载 → 导出代码”；物料单测覆盖全部新物料的导出和重载。Sandbox 验证切换主题时 DOM 保留、品牌色一致、自定义变量更新及移除。

## 复验

先配置本机现有私服认证，然后顺序执行。类型检查会构建依赖包，勿与打包或浏览器服务同时运行。

```sh
pnpm install --frozen-lockfile
pnpm build:packages
pnpm typecheck
pnpm test:unit --runInBand
pnpm build:apps
pnpm build:docs
pnpm pack:check
pnpm exec playwright install chromium
pnpm consumer-check
pnpm test:sue-design
```

`test:sue-design` 将 16 个 Schema/Designable 包打包，在独立目录安装并构建 React、Vue、Sandbox 消费示例，再运行真实浏览器验收。CI 已把应用构建放在该验收之前。

本机最终日志：`/private/tmp/schema-sue02-{unit,types,apps,docs,pack,consumer,browser}-final.log`、`/private/tmp/schema-sue02-existing-consumer-final.log`、`/private/tmp/sue02-registry-final.log`。

## 上游全量门禁现状

遵循已确认的专项发布策略，没有扩大为上游全量修复。上游既有验收记录仍包含 **2,199 项测试失败及 8 个错误**，涉及旧快照、尺寸测量、demo 路径和 mock 等；不宣称上游全量测试通过。详情见 `ui-design/docs/reliability/FOUNDATION-0.2-VALIDATION.zh-CN.md`。
