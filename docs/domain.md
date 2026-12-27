# Collection domain

Keep pure functions in `packages/core/src/collection/domain/`. Deduplicate work, edition and copy IDs independently. A shared title alone never establishes identity. An edition with unknown contents contributes no identified works.

Fallible rules return `Effect<A, E, never>` with tagged errors. Pass timestamps and IDs as arguments. Introduce `application/` when a use case coordinates multiple operations and `ports/` for the external services it needs. Applications provide implementations through Layers.

The offline pilot must persist a holding and its pending synchronization operation together. This rule must work without the network or DOM.
