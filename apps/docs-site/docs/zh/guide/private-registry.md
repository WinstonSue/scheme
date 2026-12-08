# npm 仓库

`@w-sue` 下的 Schema 包配置为公开发布到 `https://registry.npmjs.org/`。发布后使用 npm 默认仓库即可安装。

## 安装

```bash
pnpm add @w-sue/schema-core
```

工作区需要 Node.js `>=20.19` 和 pnpm 9。

## Designable 包

安装已发布的 `@designable/*` 包时，在项目 `.npmrc` 中配置阿里云私有源，并使用有权限的账号登录。

```ini
@designable:registry=https://packages.aliyun.com/69f800449b7ce0afb00bda0e/npm/npm-registry/
```

```bash
pnpm login --registry=https://packages.aliyun.com/69f800449b7ce0afb00bda0e/npm/npm-registry/
pnpm add @designable/core
```

## CI 发布

在 npm 创建包后，将 GitHub Actions 添加为该包的 [Trusted Publisher](https://docs.npmjs.com/trusted-publishers/)。GitHub 所有者填 `WinstonSue`，仓库填 `scheme`，工作流文件填 `ci.yml`，环境填 `release`。启用 **Allow npm publish**。

手动运行 **CI** 工作流，选择 `npm` 通过 OIDC 发布。添加绑定后，两天内完成首次成功的 OIDC 发布。选择 `aliyun` 则用 `NPM_TOKEN` 发布 `@designable/*`。
