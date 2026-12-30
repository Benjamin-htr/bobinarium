# Project plans

Keep plans for architectural changes, migrations and major features here. Number them in creation order. Record context, decisions, rationale, implementation steps, checks and limitations. Set the plan’s `status` in YAML front matter to `draft`, `accepted`, `in-progress`, `completed` or `superseded`. Keep the index below in sync. Link superseded plans to their replacements. Keep current conventions in the [guides](../docs/architecture.md).

| Plan                                                        | Status    |
| ----------------------------------------------------------- | --------- |
| [0001 · Initialization](0001-initialization.md)             | completed |
| [0002 · Risk-based testing](0002-test-strategy.md)          | completed |
| [0003 · Guichet](0003-guichet.md)                           | completed |
| [0004 · Guichet internationalization](0004-guichet-i18n.md) | completed |

## Decision tags

The plan status tracks delivery. Tags describe individual requirements, choices and questions. A completed plan can still have open questions for a later milestone.

| Tag           | Meaning                                                              |
| ------------- | -------------------------------------------------------------------- |
| `[MUST]`      | A requirement every acceptable implementation must satisfy.          |
| `[DECIDED]`   | An approved choice. Record the reason when revisiting it.            |
| `[PREFERRED]` | The default approach when alternatives are acceptable.               |
| `[CANDIDATE]` | An option to evaluate before adoption.                               |
| `[OPEN]`      | A question that still needs an answer.                               |
| `[DEFERRED]`  | A decision or task explicitly postponed. Include when to revisit it. |
| `[REJECTED]`  | An option considered and ruled out. Explain why.                     |

Start each decision bullet with one uppercase tag. Split items that can change independently. Leave context and numbered verification steps untagged. When a question is resolved, replace its tag and record the outcome. Link to the successor plan if a later decision supersedes it.
