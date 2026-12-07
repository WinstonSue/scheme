# @w-sue/schema-skill

AI agent skill for writing `@w-sue/schema-*` compatible JSON Schema.

将此 skill 安装到支持 SKILL.md 协议的 AI 工具（如 Cursor）后，AI agent 将能够遵循
`@w-sue/schema-*` 的协议规范，正确编写表单 JSON Schema，包括 `x-component`、
`x-reactions` 联动、`x-validator` 校验、`void` 布局节点等。

## 安装

### 安装到项目级 Cursor skills（推荐）

```bash
npx @w-sue/schema-skill
```

默认安装到当前目录的 `.cursor/skills/schema数据生成/`，可提交到 Git 共享给团队。

### 安装到个人 Cursor skills（全局）

```bash
npx @w-sue/schema-skill --global
```

安装到 `~/.cursor/skills/schema数据生成/`，对当前用户的所有项目生效。

### 安装到自定义路径（其他 AI 工具）

```bash
npx @w-sue/schema-skill --target ~/.other-ai-tool/skills/
```

### 查看帮助

```bash
npx @w-sue/schema-skill --help
```

## 安装后

重启 Cursor（或执行 `Reload Window`）后 skill 即可生效。

在对话中提到以下关键词时，AI agent 会自动加载 skill 上下文：

- `@w-sue/schema-core`
- `x-reactions`、`x-component`、`x-decorator`
- "写 schema"、"表单 JSON Schema"

## Skill 文件结构

安装完成后，目标目录下包含：

```
schema数据生成/
├── SKILL.md        # AI agent 读取的主指南（协议速查 + 联动 + 校验）
├── reference.md    # ISchema 完整字段映射表（按需引用）
└── examples.md     # 7 类场景完整示例（按需引用）
```

## 涵盖内容

- **类型系统**：`string` / `number` / `boolean` / `array` / `object` / `void` / `date`
- **x-* 扩展**：`x-component`、`x-decorator`、`x-pattern`、`x-display`、`x-validator`、`x-reactions` 等全部扩展字段
- **`{{ }}` 表达式**：内置变量 `$self` / `$form` / `$values` / `$deps` / `$record` / `$index`
- **联动**：被动联动（`dependencies` + `when`）和主动联动（`target` + `when`）
- **校验**：标准 JSON Schema 属性 + `x-validator` 内置规则 + 自定义函数
- **布局**：`void` 容器节点、卡片分组、数组自增列表
- **复用**：`$ref` + `definitions`

## 要求

- Node >= 20.19.0

## License

UNLICENSED

Sue Design 0.3 的控件与值契约见 skill/sue-design-02.md。
