# Testing

Keep tests next to the code they exercise. Use Vitest for pure functions and `@effect/vitest` for Effect operations. Supply in-memory Layers for ports.

- Story sends messages and checks the model.
- Scene drives the view and resolves commands manually. Cover loading, failure and retry.
- Play runs commands on an in-memory host. Check the result of multiple interactions.
- The integration test starts a real HTTP server on a free port and calls it through the generated client.

Import the shared test host and Story from `effect/ui/testing`. Import HTML helpers from `effect/ui/html/testing`.

For a visual check, keep `pnpm dev` running, run `pnpm build`, then `pnpm --filter @bobinarium/web exec vite preview`. Open the printed address. Follow the [Guichet review](frontend.md) and check the ticket and retry button at `/status` when relevant. These checks require no Playwright setup.

## Risk-based verification

Apply these rules to new work. Start with the observable regression a test would catch. Strengthen an existing assertion when that covers the risk. Skip redundant examples and avoid snapshots of incidental details. A refactor preserving the contract should keep passing. If types rule out a state, focus runtime checks on boundaries that can still receive invalid data.

Use a concrete example for a simple rule. When order, retries or combinations matter, use `it.prop` for pure code or `it.effect.prop` for effects from `@effect/vitest`. Generate valid inputs with Schema or Arbitrary. Check an independent invariant, as in the [operation pilot](../tooling/pilot/record.test.ts). Keep a separate example if it covers a different failure, such as a lost HTTP response.

- `pnpm test` and `pnpm check` use the fixed property seed `bobinarium`. Leave seed selection to the shared setup.
- `pnpm test:explore` prints a new seed. Pass a test path to narrow the run. Repeat with `EXPLORE_SEED=<seed> pnpm test:explore <path>`.
- To replay just the failing case, temporarily pass `{ arbitrary: { replay: token } }` as the fourth argument of the property test. Copy the full text after `Replay:` as a string. Use the same generator and Effect version. Remove the override after diagnosis.

For business rules, persistence, migrations and synchronization, demonstrate a failure on the intended defect. A reproduced bug or a matching automatic mutation suffices. Otherwise inject the fault in an isolated copy. Confirm the relevant assertion fails, restore only the injected edit, verify the original source is intact and run the test again. Compilation failures and timeouts alone do not establish this.

## Local mutation review

At the end of an affected task, including a test-only change, run `pnpm test:mutation` from the root. This runs outside Git hooks and `pnpm check`. Use a trusted checkout. Stryker starts a temporary logging server and the integration tests open local ports.

- The baseline is the merge base of HEAD and local `develop`. Use `--base <ref>` to change it. On develop itself the default covers uncommitted changes. The other snapshot includes the current working tree, including new non-ignored sources.
- Check the printed modules. Changed TypeScript files select the first directory below a workspace's `src`, or all of `src` for top-level files. The pilot has its own directory. The generated client is excluded from automatic selection. For shared helpers, cross-module dependencies and indirectly affected rules, add each missing directory with `--module packages/core/src/collection` or its equivalent. A run with no targets supplies no evidence.
- Inspect `before.json`, `after.json` and `review.json` under the printed `.tmp/mutations/` directory. Exit 0 means no findings or no targets, 1 requests review and 2 means incomplete. An absent module on one side has an empty report. Both runs use installed dependencies. Check any changes in generators, dependency versions or test configuration before attributing a difference to the tests.
- Triage new survivors, lost coverage and timeouts. Confirm ambiguous matches and moved code against the diff. Separate nontermination from infrastructure failures. Do not chase an aggregate score or reopen unchanged historical findings.
- Improve the test and rerun, or have a fresh second agent assess the contract, code and report before showing the proposed justification. Record the finding, rationale and verdict in the local run directory. Recheck if the relevant code or test changes. Escalate disagreements to a human. Missing review or execution errors leave verification incomplete. Review is a local procedure. The command keeps reporting exceptions even after approval.

See [the pilot results and limitations](../plans/0002-test-strategy.md) for proof reproduction and tool choices.
