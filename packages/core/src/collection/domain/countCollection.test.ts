import { it, expect } from "vitest"
import { countCollection } from "./countCollection.ts"

it("counts two DVDs and a Blu-ray of one film separately", () => {
  const dvd = { id: "1", editionId: "dvd", workIds: ["film"] }
  expect(
    countCollection([dvd, { ...dvd, id: "2" }, { ...dvd, id: "3", editionId: "blu" }]),
  ).toEqual({ works: 1, editions: 2, copies: 3 })
})
it("counts a box set once even if a listing repeats it", () => {
  const box = { id: "1", editionId: "box", workIds: ["a", "b", "c"] }
  expect(countCollection([box, box])).toEqual({ works: 3, editions: 1, copies: 1 })
})
it("never guesses the contents of an unidentified edition", () => {
  expect(countCollection([{ id: "a", editionId: "local", workIds: [] }])).toEqual({
    works: 0,
    editions: 1,
    copies: 1,
  })
})
