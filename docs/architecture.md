# Architecture

The server is a modular monolith. The web app and future native client share business rules. Each app owns its platform adapters.

| Workspace           | Responsibility                          | Allowed workspace imports    |
| ------------------- | --------------------------------------- | ---------------------------- |
| apps/api            | HTTP and service composition            | core, api-client in tests    |
| apps/web            | Components and browser adapters         | core, api-client, design, ui |
| packages/core       | Rules, use cases and ports              | None                         |
| packages/ui         | Guichet design system for the web       | design                       |
| packages/design     | Platform-independent design tokens      | None                         |
| packages/api-client | Generated HTTP client and fetch adapter | None                         |

Import neighboring modules directly. Reserve re-exports for declared public package entry points such as `@bobinarium/core/collection`. Use these entry points for cross-package imports. The local Oxlint rule checks static imports. See `tooling/boundaries.test.mjs` for examples.

The shared `tsconfig.base.json` enables strict TypeScript checks. Limit DOM and Node types to the environments that need them. Prefer readonly types and justify assertions. Review Effect stability warnings when upgrading.
