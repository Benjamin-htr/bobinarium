import { expect, it } from "vitest"
import { classes, css } from "./css.ts"

it("lets the last map override matching properties without losing independent states", () => {
  const base = css({
    fontWeight: 500,
    _hover: { fontWeight: 600 },
    _focusVisible: { outlineOffset: "-3px" },
  })
  const variant = css({ fontWeight: 700, _hover: { fontWeight: 800 } })
  const override = css({ fontWeight: 900 })
  const expected = css.class({
    fontWeight: 900,
    _hover: { fontWeight: 800 },
    _focusVisible: { outlineOffset: "-3px" },
  })
  expect(classes(base, variant, override).split(" ").sort()).toEqual(expected.split(" ").sort())
})
