---
name: adopt-from-reference
description: Evaluate a Bobinarium design or tooling decision against a reference repository. Use when comparing, adopting or adapting external solutions and recording the rationale in a project plan.
---

# Evaluate a reference project

1. Start from a Bobinarium workflow or constraint. Define an observable outcome and the simplest option using existing dependencies.
2. Inspect the implementation, a call site and a relevant test. Link to the exact commit or release. Distinguish documented behavior from what you verified.
3. Apply the same criteria to each option. For offline work, trace a write through a retry after a lost response. For a web dependency, check its impact on the shared core and native imports.
4. Before reusing code or assets, check provenance, license and attribution requirements. If unclear, describe the idea and hold off on copying the material.
5. For significant decisions, record the source, disposition (adopt, adapt or reject), rationale, cost and verification method in the relevant document under `plans/`. Distinguish proposals from approved choices. Update the guide if a convention changes.

See [the initialization plan](../../../plans/0001-initialization.md) for the public entry point example.
