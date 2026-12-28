import { expect, it } from "vitest"
import { badges, colors } from "./semantic.ts"

// WCAG relative luminance for the opaque sRGB swatches used by these roles.
function luminance(hex: string) {
  if (!/^#[a-f0-9]{6}$/i.test(hex))
    throw new Error("Expected an opaque six-digit color, received " + hex)
  function linear(offset: number) {
    const value = Number.parseInt(hex.slice(offset, offset + 2), 16) / 255
    return value <= 0.04045 ? value / 12.92 : ((value + 0.055) / 1.055) ** 2.4
  }
  return 0.2126 * linear(1) + 0.7152 * linear(3) + 0.0722 * linear(5)
}
function contrast(a: string, b: string) {
  const x = luminance(a),
    y = luminance(b)
  return (Math.max(x, y) + 0.05) / (Math.min(x, y) + 0.05)
}

it("keeps normal text legible on its intended surfaces", () => {
  const pairs = [
    ["text", "canvas"],
    ["text", "surface"],
    ["onAccent", "accent"],
    ["onInverse", "inverse"],
    ["accent", "inverse"],
    ["emphasis", "canvas"],
    ["fieldText", "fieldSurface"],
    ["fieldText", "fieldAction"],
  ] as const
  for (const [text, surface] of pairs)
    expect(contrast(colors[text], colors[surface]), text + " on " + surface).toBeGreaterThanOrEqual(
      4.5,
    )
  for (const [name, { solid, contrast: foreground }] of Object.entries(badges))
    expect(contrast(foreground, solid), name + " badge").toBeGreaterThanOrEqual(4.5)
})
it("distinguishes the search focus ring and caret from their backgrounds", () => {
  for (const surface of ["fieldSurface", "fieldAction", "canvas"] as const)
    expect(
      contrast(colors.fieldFocus, colors[surface]),
      "focus on " + surface,
    ).toBeGreaterThanOrEqual(3)
  expect(contrast(colors.fieldCaret, colors.fieldSurface)).toBeGreaterThanOrEqual(3)
})
