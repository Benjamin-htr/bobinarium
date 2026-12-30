# Bobinarium

Bobinarium is a personal DVD and Blu-ray library. The library displays a fictional collection using the Guichet design system. Only display preferences persist in this browser. The collection module counts works, editions and physical copies independently. Data entry and offline storage are planned for the next pilot.

## Getting started

Use Node.js 24.15 or later and Corepack. The root `package.json` pins pnpm.

```sh
corepack enable
pnpm install --frozen-lockfile
pnpm dev
```

Open [the library](http://127.0.0.1:5173), [the development catalogue](http://127.0.0.1:5173/guichet) or [the status ticket](http://127.0.0.1:5173/status). Vite proxies [GET /health](http://127.0.0.1:3000/health) to the local server. In production, serve the same route on the web app’s origin.

The web app imports Effect UI directly from `effect/ui`. The prepare script installs Lefthook hooks and patches the local Oxlint installation for Effect diagnostics.

## Workspace commands

| Command                                                 | Purpose                                                            |
| ------------------------------------------------------- | ------------------------------------------------------------------ |
| `pnpm check`                                            | Check types, lint, formatting, Knip, the HTTP contract and tests   |
| `pnpm build`                                            | Compile the API and web app into their respective dist directories |
| `pnpm api:generate`                                     | Regenerate OpenAPI and the TypeScript client                       |
| `pnpm api:check`                                        | Compare generated artifacts without changing the working tree      |
| `pnpm test`, `pnpm test:watch`, `pnpm test:integration` | Run all tests, watch for changes or run integration tests          |
| `pnpm format`, `pnpm lint:fix`                          | Apply formatting and lint fixes locally                            |

See the [architecture](docs/architecture.md), [contribution guide](CONTRIBUTING.md) and [project plans](plans/README.md).

## License

Bobinarium is licensed under the [GNU Affero General Public License, version 3 only](LICENSE) (`AGPL-3.0-only`).
