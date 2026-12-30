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
it("restricts the UI package to public presentation dependencies", () => {
  const ui = "packages/ui/src/index.ts"
  expect(checkImport(ui, "@bobinarium/design/tokens", false)).toBeUndefined()
  expect(checkImport("apps/web/src/main.ts", "@bobinarium/ui", false)).toBeUndefined()
  for (const source of [
    "@bobinarium/core",
    "@bobinarium/api-client",
    "@bobinarium/design/src/tokens",
  ])
    expect(checkImport(ui, source, false)).toMatch(/boundary/)
  expect(checkImport("packages/core/src/model.ts", "@bobinarium/ui", false)).toMatch(/boundary/)
})
