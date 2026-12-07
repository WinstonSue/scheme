# npm registries

Schema packages under `@w-sue` are configured for public release on `https://registry.npmjs.org/`. After release, install them with the default npm registry.

## Install

```bash
pnpm add @w-sue/schema-core
```

The workspace uses Node.js `>=20.19` and pnpm 9.

## Designable packages

To consume published `@designable/*` packages, configure the private registry in your project's `.npmrc` and sign in with an authorized account.

```ini
@designable:registry=https://packages.aliyun.com/69f800449b7ce0afb00bda0e/npm/npm-registry/
```

```bash
pnpm login --registry=https://packages.aliyun.com/69f800449b7ce0afb00bda0e/npm/npm-registry/
pnpm add @designable/core
```

## CI releases

In your GitHub organization's **Settings → Secrets and variables → Actions**, create an organization secret named `NPMJS_TOKEN`. Grant repository access to Schema and the other projects that publish to npm. GitHub uses a repository or environment secret of the same name in preference to the organization secret. [GitHub organization secrets](https://docs.github.com/en/actions/how-tos/write-workflows/choose-what-workflows-do/use-secrets#creating-secrets-for-an-organization)

Use an npm granular access token with publish permission for the relevant packages and **Bypass two-factor authentication** enabled for unattended publishing. Update the shared secret when the token expires. [npm access tokens](https://docs.npmjs.com/creating-and-viewing-access-tokens/)

Run the **CI** workflow manually with registry `npm`. It passes `secrets.NPMJS_TOKEN` to npm as `NODE_AUTH_TOKEN`. Select `aliyun` to publish `@designable/*` with the `NPM_TOKEN` secret.
