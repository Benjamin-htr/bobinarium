import { expect, it } from "vitest"
import { detect } from "./locale.ts"

it("respects browser order, regional tags and the French fallback", () => {
  expect(detect(["de-DE", "EN-gb", "fr"])).toBe("en")
  expect(detect(["fr-CA", "en-US"])).toBe("fr")
  expect(detect(["es", "nl"])).toBe("fr")
  expect(detect([])).toBe("fr")
})
