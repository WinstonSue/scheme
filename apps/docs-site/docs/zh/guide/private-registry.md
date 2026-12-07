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

在 GitHub 组织的 **Settings → Secrets and variables → Actions** 中创建名为 `NPMJS_TOKEN` 的组织级 Secret，并授权给 Schema 和其他需要发包的仓库。同名的仓库或环境 Secret 优先于组织级 Secret。 [GitHub 组织级 Secret](https://docs.github.com/en/actions/how-tos/write-workflows/choose-what-workflows-do/use-secrets#creating-secrets-for-an-organization)

使用对目标包有发布权限的 npm granular access token，并启用 **Bypass two-factor authentication**，以便 CI 自动发布。令牌到期后更新这一处 Secret。 [npm 访问令牌](https://docs.npmjs.com/creating-and-viewing-access-tokens/)

手动运行 **CI** 工作流，选择 `npm`。工作流会将 `secrets.NPMJS_TOKEN` 作为 `NODE_AUTH_TOKEN` 传给 npm。选择 `aliyun` 则用 `NPM_TOKEN` 发布 `@designable/*`。
