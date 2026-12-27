---
status: completed
---

# 0001 · Bobinarium initialization

Build the foundation of a DVD and Blu-ray library. Demonstrate an HTTP round trip and count works, editions and physical copies independently. The future PWA and native app should share these rules.

## Decisions

- [DECIDED] Pin pnpm 12.23.0 with strict catalogs and pruning.
- [DECIDED] Use strict TypeScript, Oxfmt, Oxlint with the Effect preset, Knip and lightweight Git hooks.
- [MUST] Keep local specifications outside Git.
- [DECIDED] Organize a single hexagonal core by domain. Keep total functions pure and represent domain failures with Effect.
- [MUST] Keep domain rules independent of injected services, storage, the network and the DOM.
- [DECIDED] Use Effect HttpApi and [typed-openapi](https://github.com/astahmer/typed-openapi) for portable contracts and future file transfers. Check client generation for reproducibility.
- [DECIDED] Adapt [NOTREcode's package exports](https://github.com/astahmer/NOTREcode/blob/39096c8345803d7cb6bc6862c89736f216582d10/packages/transport/package.json). Allow public barrels and lint internal re-exports.
- [REJECTED] A plugin registry would add indirection to use cases that the apps can call directly.
- [REJECTED] A custom RPC transport would add maintenance work without solving offline retry or deduplication.
- [DECIDED] Use Effect UI, Vite and YumCSS with platform-independent tokens.
- [PREFERRED] Cover UI interactions with Story, Scene and Play. Check compiled styles in a browser.
- [DECIDED] Keep shared instructions in AGENTS.md and detailed conventions in the guides. Start with one skill for evaluating reference projects.
- [MUST] Write all tracked content in English and follow Conventional Commits.

## Reference decisions after the initial build

- [DECIDED] Adopt the [Docusaurus catalog split](https://github.com/meta/docusaurus/blob/3f427e749f5d238aa386e5dfee100a3558984eeb/pnpm-workspace.yaml). Packages needed at runtime anywhere stay in the default catalog. Use the named dev catalog for tooling. This requires classifying new dependencies but keeps one version per dependency. Check the manifests and frozen installation.
- [DECIDED] Replace the initial UI snapshot with [Effect's built-in UI exports](https://github.com/Effect-TS/effect/blob/c50ac43b7994c7c7377bba2cca26fb8e3535cae6/packages/effect/package.json) from npm version 4.2.1. UI upgrades now follow the Effect release cycle. Check all four UI entry points through type checking, component tests and the web build.

## Acceptance checks

1. Install from the lockfile and verify workspace commands.
2. Test two identical DVDs and a Blu-ray of the same film (one work, two editions, three copies), a three-film box set (three works, one copy) and an unidentified edition.
3. Generate the client, call GET /health against the real server and distinguish HTTP failures from network failures.
4. Build both apps. Check the ticket, status and retry action in a browser. Run the checks in the [contribution guide](../CONTRIBUTING.md).

## Follow-up

- [DEFERRED] Implement offline storage, synchronization and PWA installation in the next pilot.
- [CANDIDATE] At the start of offline synchronization, [reevaluate LemmaScript on the actual retry rule](0002-test-strategy.md#offline-synchronization-follow-up).
- [OPEN] Which storage engine and synchronization protocol should the pilot use?
- [MUST] The pilot must reopen 2,000 works offline, distinguish two films named Knock and preserve an addition across restarts.
- [MUST] The server must deduplicate retries so a lost response never creates a second copy.
- [CANDIDATE] Evaluate the [Slayers logger](https://github.com/neolectron/slayers/tree/main/packages/effect-debug) for local debugging. The registry did not provide a latest release during initial evaluation. The server currently uses Effect HTTP logs.
