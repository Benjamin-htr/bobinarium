# Bobinarium

Bobinarium manages a physical collection on the web, with a native client planned. Keep collection rules independent of the DOM, storage and network. Write code, tests and documentation in English. Keep localized Guichet copy and sample metadata in their original language. Preserve the local `specs/Bobinarium` link and the original language of those untracked files. Keep family data out of Git.

## Before editing

| Area                                | Read                                 |
| ----------------------------------- | ------------------------------------ |
| Boundaries, imports or dependencies | [Architecture](docs/architecture.md) |
| apps/api and generated client       | [Backend](docs/backend.md)           |
| apps/web, UI and design             | [Frontend](docs/frontend.md)         |
| packages/core                       | [Domain](docs/domain.md)             |
| Tests                               | [Testing](docs/testing.md)           |
| Git and contributions               | [Conventions](CONTRIBUTING.md)       |

Read the [plans](plans/README.md) for architectural decisions. Use [design-engineering](.agents/skills/design-engineering/SKILL.md) when building or reviewing Guichet components and screens. Use [adopt-from-reference](.agents/skills/adopt-from-reference/SKILL.md) when comparing external solutions. Keep rationale in the plan and current conventions in the guides.

## Verification

Use pnpm. Reference runtime dependencies with `catalog:` and development-only tools with `catalog:dev`. After HTTP contract changes, run `pnpm api:generate` and inspect the diff. Regenerate artifacts from source instead of editing them by hand. Start with focused tests, then run `pnpm check` and `pnpm build`. Report any limits on verification. For UI changes follow the manual review in docs/frontend.md and summarize the results in the PR. Follow Conventional Commits.

For new tests, identify the regression each one detects. For changes to business rules, data integrity or their tests, follow [risk-based verification](docs/testing.md#risk-based-verification). Run `pnpm test:mutation` at the end of the task. Include indirectly affected modules with `--module`. On develop, keep the starting commit for `--base` if you make commits.

For each proposed mutation exception, delegate the review to a second agent in a fresh context. Request an independent assessment before sharing your rationale. Record the verdict locally and summarize it in the PR. Ask a human to resolve disagreements. Report verification as incomplete if the comparison or independent review is missing.
