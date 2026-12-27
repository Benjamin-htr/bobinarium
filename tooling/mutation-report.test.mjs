import { expect, it } from "vitest"
import { compareReports } from "./mutation-report.mjs"

function report(statuses, offset = 0) {
  const mutants = statuses.map((status, i) => {
    const line = i + offset + 1
    return {
      id: String(line),
      status,
      mutatorName: "BooleanLiteral",
      replacement: "false",
      location: { start: { line, column: 1 }, end: { line, column: 5 } },
    }
  })
  return {
    files: {
      "rule.ts": { source: "\n".repeat(offset) + "true\n".repeat(statuses.length), mutants },
    },
  }
}

it("flags a weakened test even when the source has not changed", () => {
  const { review } = compareReports(report(["Killed"]), report(["Survived"]))
  expect(review).toMatchObject([{ prior: "Killed", status: "Survived" }])
})

it("ignores an existing survivor after a line shift and ID change", () => {
  expect(compareReports(report(["Survived"]), report(["Survived"], 3)).review).toEqual([])
})

it("asks for review when duplicate edits make the match ambiguous", () => {
  expect(compareReports(report(["Killed", "Survived"]), report(["Survived"])).review).toMatchObject(
    [{ prior: "ambiguous" }],
  )
})

it("distinguishes uncovered code, timeouts and runner errors from assertion failures", () => {
  const result = compareReports(
    report([]),
    report(["NoCoverage", "Timeout", "RuntimeError", "Killed"]),
  )
  expect(result.review.map((item) => item.status)).toEqual(["NoCoverage", "Timeout"])
  expect(result.incomplete).toMatchObject([{ status: "RuntimeError" }])
})
