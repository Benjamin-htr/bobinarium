import { it } from "@effect/vitest"
import { Schema } from "effect"
import { expect } from "vitest"
import { record } from "./record.ts"

// A small ID space makes retries common. Distinct operations still need to survive.
it.prop(
  "records each operation once in first-seen order",
  [Schema.Array(Schema.Literals([0, 1, 2, 3]))],
  ([operations]) => {
    const recorded = operations.reduce<number[]>(record, [])
    expect(recorded).toEqual([...new Set(operations)])
  },
)
