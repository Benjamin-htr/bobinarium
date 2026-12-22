# Bobinarium

Bobinarium manages a physical collection on the web, with a native client planned. Keep collection rules independent of the DOM, storage and network. Write all tracked content in English, including UI strings, tests and documentation. Preserve the local `specs/Bobinarium` link and the original language of those untracked files. Keep family data out of Git.

## Before editing

| Area                                | Read                                 |
| ----------------------------------- | ------------------------------------ |
| Boundaries, imports or dependencies | [Architecture](docs/architecture.md) |
| apps/api and generated client       | [Backend](docs/backend.md)           |
| apps/web and design                 | [Frontend](docs/frontend.md)         |
| packages/core                       | [Domain](docs/domain.md)             |
| Tests                               | [Testing](docs/testing.md)           |
| Git and contributions               | [Conventions](CONTRIBUTING.md)       |

Read the [plans](plans/README.md) for architectural decisions. Use [adopt-from-reference](.agents/skills/adopt-from-reference/SKILL.md) when comparing external solutions. Keep rationale in the plan and current conventions in the guides.

## Verification

Use pnpm. Reference runtime dependencies with `catalog:` and development-only tools with `catalog:dev`. After HTTP contract changes, run `pnpm api:generate` and inspect the diff. Regenerate artifacts from source instead of editing them by hand. Start with focused tests, then run `pnpm check` and `pnpm build`. Report any limits on verification. Follow Conventional Commits.
