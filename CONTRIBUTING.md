# Contributing to Bobinarium

Follow [Getting started](README.md#getting-started) from the workspace root. Use English for documentation, code, tests and commit messages. The web app uses English source messages and French translations. Follow the [translation workflow](docs/frontend.md#translations) and keep sample metadata in its original language. Follow the [frontend review](docs/frontend.md) for visual changes. The local specifications under `specs/` are untracked and keep their original language.

## Dependencies

Use pnpm and the strict catalogs in `pnpm-workspace.yaml`. Declare a version once across the workspace.

- Use `catalog:` for dependencies used at runtime by any project. The root tooling also uses `effect`, so it references the same default entry as the apps.
- Use `catalog:dev` for development-only dependencies. Add them with `pnpm add -D <package> --save-catalog-name dev` in the relevant workspace.
- Use `workspace:*` for local packages.

Review the catalog and lockfile diff after installation. pnpm prunes unused entries.

## Commits

Keep each logical change with its tests, generated files and documentation. Follow [Conventional Commits](https://www.conventionalcommits.org/en/v1.0.0/). Start the subject with a lowercase imperative verb and omit the final period. Include a domain or technical scope when it clarifies the change.

```text
fix(sync): preserve operation IDs across retries

A response may be lost after the server saves a copy.
Reuse the original ID to avoid duplicate holdings.

Refs: plans/0001-initialization.md
```

Use `feat`, `fix`, `refactor`, `perf`, `test`, `docs`, `style`, `build`, `ci`, `chore` or `revert`. Explain the motivation for nontrivial changes. Mark breaking changes with `!` and document the migration in a `BREAKING CHANGE:` footer. Add `Refs:`, `Closes:` or `Changelog:` when relevant.

## Checks

Lefthook checks a snapshot of staged content with Oxfmt and a lightweight Oxlint configuration. It leaves the index intact. Commitlint checks the message structure. Reviewers check language and clarity.

Run `pnpm check` and `pnpm build` before merging. Resolve generated client conflicts in the HTTP source, then run `pnpm api:generate`. Describe the change, checks and limitations in the pull request.

For changes affecting business rules or data integrity, follow [risk-based verification](docs/testing.md#risk-based-verification). In the PR, summarize the relevant risks, the evidence that tests detect them, new findings fixed and any exceptions with their rationale and independent verdict. Note incomplete checks. Keep raw reports and replay data local.
