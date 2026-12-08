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

After creating a package on npm, add GitHub Actions as its [trusted publisher](https://docs.npmjs.com/trusted-publishers/). Set the GitHub owner to `WinstonSue`, repository to `scheme`, workflow filename to `ci.yml`, and environment to `release`. Enable **Allow npm publish**.

Run the **CI** workflow manually with registry `npm` to publish using OIDC. Complete the first successful OIDC publish within two days of creating the trusted publisher configuration. Select `aliyun` to publish `@designable/*` with the `NPM_TOKEN` secret.
