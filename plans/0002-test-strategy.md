---
status: completed
---

# 0002 · Risk-based testing

A change can weaken the suite while every test stays green. The target is to detect that loss on future business and data changes without auditing existing tests. The [testing guide](../docs/testing.md) describes the daily workflow.

## Decisions

- [DECIDED] Reuse Vitest 5.1.2 and `@effect/vitest` 4.2.1. The installed property runner already generates inputs, shrinks failures and supports replay. A shared seed keeps ordinary checks reproducible. A separate exploration run varies it.
- [DECIDED] Adopt StrykerJS 10.2.0 for local comparison. Run both snapshots independently. Its [incremental cache](https://stryker-mutator.io/docs/stryker-js/incremental/) can miss indirect changes to shared helpers. Two runs cost more but expose regressions caused solely by a test edit.
- [DECIDED] Compare findings instead of imposing a score. A second agent checks exceptions and a human settles disagreements. The local report and PR preserve the reasoning without a permanent suppression list.
- [DECIDED] Keep the direct TypeScript proof as an isolated experiment. Check the same algorithm with Vitest and Dafny. Do not add a second implementation or require a solver for normal work.
- [DEFERRED] Revisit permanent adoption of LemmaScript [when offline synchronization starts](#offline-synchronization-follow-up).
- [DEFERRED] Revisit CI enforcement after measuring local cost and review quality on production changes.

## Implementation and evidence

1. Exercise the [pure operation](../tooling/pilot/record.ts) with a [sequence property](../tooling/pilot/record.test.ts). Starting from empty, the result must contain each ID once in first-seen order. In isolated copies, ignoring new additions and appending twice both failed on the single operation `[3]`. Effect replayed the failure in one attempt. Restoring the source restored the passing test.
2. Run the [comparison](../tooling/mutation.mjs) on the pilot and collection module. On the pilot machine, the base took about 4.4 seconds and the working tree 5.4 seconds. The six pre-existing mutants stayed detected. A second experiment changed only the pilot assertion to check that the result was an array. The suite passed, but the [comparator](../tooling/mutation-report.mjs) surfaced five previously killed mutants.
3. Review the pilot's ten mutations. Six caused assertion failures. Three reached execution limits because the loop stopped progressing or ran backwards. The independent reviewer confirmed nontermination for valid inputs. The remaining change from `<` to `<=` preserved returned values on dense arrays with standard prototypes and safe integer IDs. The extra read yields `undefined`. The reviewer agreed with that limited equivalence. The proof below rejected the out-of-range read.
4. Keep these controls separate from the product. Verify changes with focused tests, the local comparison for affected rules, `pnpm check` and `pnpm build`. Keep the working tree intact and raw reports under `.tmp/`.

## Offline synchronization follow-up

When designing offline synchronization, include this evaluation in the synchronization plan. Use the actual TypeScript rule that handles a retry after the server saves an addition but the client loses the response. Verify that the first attempt adds one copy, repeating the same operation preserves the state, and a distinct addition of the same edition still succeeds. Test persistence and replay across a restart separately.

Compare the proof with property tests and mutation results. Check that the specification rejects both dropping a new addition and duplicating a retry. Record assumptions, unsupported TypeScript or Effect constructs, verification time and the cost of updating the proof after a rule change. Adopt only if the proof adds a meaningful guarantee without distorting the domain model or requiring a second implementation. Record the decision in the synchronization plan.

## Reproduce the proof

The original pilot installed LemmaScript locally at `.tmp/proof/node_modules/.bin/lsc`, Dafny at `.tmp/proof/bin/dafny` and Z3 at `.tmp/proof/solver/bin/z3`. Git ignores this directory. A workspace install does not recreate it.

Use a fresh directory under `.tmp/`. Copy only `tooling/pilot/record.ts` there. The experiment used LemmaScript 0.6.25, Dafny 4.11.0 on .NET 8 and Z3 4.12.2 on macOS arm64. Put their executables on PATH in the isolated environment. The English locale avoided a model parsing error on negative controls.

```sh
export LANG=en_US.UTF-8 LC_ALL=en_US.UTF-8
lsc gen --backend=dafny record.ts
lsc check --backend=dafny record.ts
```

Dafny reported two verified obligations and zero errors in roughly two seconds of checking. The length lower bound makes the prefix assertion well-defined. The loop invariant rules out a previous match. For each negative control, copy the TypeScript to a fresh filename, change only the indicated expression, then generate and check that file again. Keep generated artifacts local.

| Change                                         | Observed diagnostic                |
| ---------------------------------------------- | ---------------------------------- |
| Replace the final return value with `ids`      | New-operation postcondition failed |
| Return `[...ids, id, id]`                      | New-operation postcondition failed |
| Change the loop condition to `i <= ids.length` | Array index out of range           |

For a repeated ID the sequence stays unchanged. For an absent ID the prefix stays intact and one ID is appended. This proves a property of the translation to mathematical integer sequences. Assume ordinary dense arrays of safe integers with room to append. The result says nothing about network delivery, persistence, conflicting payloads, JavaScript coercion or the correctness of the translator. A timeout or translation failure would be inconclusive. The extra annotations and solver setup justify keeping this opt-in.

## Limits and references

- The snapshots reuse installed dependencies. They include workspace sources, test tooling and selected configuration. Extend the file selection for new fixture formats. Module discovery follows directories, not a dependency graph. Add indirect targets explicitly. Both versions must run against the installed environment.
- Matching uses file, source context, position within the line, operator and replacement. Line shifts alone need no review. Renames, edits and repeated fragments can require manual matching. Check affected behavior when an identical fragment moves between functions.
- A local command cannot authenticate an independent reviewer. A missing verdict or unresolved disagreement leaves the task open. Keep the decision in the PR and seek human arbitration.
- StrykerJS reference inspection covered the [runner](https://github.com/stryker-mutator/stryker-js/blob/79fd471e1d1fe2d9e3bc6bebc244791aadd96915/packages/vitest-runner/src/vitest-test-runner.ts), [registration](https://github.com/stryker-mutator/stryker-js/blob/79fd471e1d1fe2d9e3bc6bebc244791aadd96915/packages/vitest-runner/src/index.ts) and [related tests](https://github.com/stryker-mutator/stryker-js/blob/79fd471e1d1fe2d9e3bc6bebc244791aadd96915/packages/vitest-runner/test/integration/related.it.spec.ts).
- LemmaScript reference inspection covered the [Dafny implementation](https://github.com/midspiral/LemmaScript/blob/1cc7e0c7b1225c551ea112187f26263165b030de/tools/src/dafny-commands.ts#L319), [CLI call](https://github.com/midspiral/LemmaScript/blob/1cc7e0c7b1225c551ea112187f26263165b030de/tools/src/lsc.ts#L730) and [negative tests](https://github.com/midspiral/LemmaScript/blob/1cc7e0c7b1225c551ea112187f26263165b030de/tools/tests/narrowing-semantic.test.ts#L131).
