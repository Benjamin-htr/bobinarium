import { it, expect } from "vitest"
import { checkImport } from "./boundaries.mjs"
it("allows only public barrels", () => {
  expect(
    checkImport("packages/core/src/collection/index.ts", "./domain/countCollection.ts", true),
  ).toBeUndefined()
  expect(checkImport("packages/core/src/internal.ts", "./collection/index.ts", true)).toMatch(
    /public/,
  )
})
it("keeps core independent from the HTTP client", () => {
  expect(checkImport("packages/core/src/model.ts", "@bobinarium/api-client", false)).toMatch(
    /boundary/,
  )
  expect(checkImport("apps/web/src/app.ts", "../../../packages/core/src/model.ts", false)).toMatch(
    /public/,
  )
})
