import { it } from "@effect/vitest"
import { expect } from "vitest"
import { Effect, Schema } from "effect"
import { Story } from "effect/ui/testing"
import { clear, count, select, initialSort, type Work } from "./selection.ts"
import { Library } from "./view.ts"
import { Msg, defaults, Preferences, SavePreferences } from "./model.ts"
import { read, save } from "./preferences.ts"
import { works } from "./fixtures.ts"

it.effect("discards edits without losing applied criteria or the current search", () =>
  Effect.gen(function* () {
    const story = yield* Story.make(Library, defaults)
    expect(story.model).toMatchObject({
      query: "",
      paused: false,
      preferences: { size: 0, density: 1 },
      sort: { field: "title", descending: false },
    })
    const value = { ...clear, kind: ["Films"], box: true }
    story
      .send(Msg.EditFilters({ value }))
      .send(Msg.ApplyFilters())
      .send(Msg.Search({ query: "Knock" }))
    story.send(Msg.EditFilters({ value: clear })).send(Msg.Dismiss())
    expect(story.model.filterDraft).toBeNull()
    story.send(Msg.OpenAdd())
    expect(story.model.adding).toBe(true)
    story.send(Msg.Dismiss())
    expect(story.model.adding).toBe(false)
    expect(story.model.filters).toEqual(value)
    expect(count(story.model.filters)).toBe(2)
    expect(select(works, "", story.model.filters, initialSort).map((w) => w.title)).toEqual([
      "Jurassic Park",
    ])
    expect(story.model.query).toBe("Knock")
    story.send(Msg.Pause())
    expect(story.model.paused).toBe(true)
    story.send(Msg.Pause())
    expect(story.model.filters).toEqual(value)
    expect(story.model.paused).toBe(false)
    story.send(Msg.Pause()).send(Msg.Search({ query: "Knock 2017" }))
    expect(story.model.paused).toBe(true)
    story.send(Msg.Search({ query: "  " }))
    expect(story.model.paused).toBe(false)
    expect(story.model.filters).toEqual(value)
    story
      .send(Msg.Search({ query: "Knock" }))
      .send(Msg.Pause())
      .send(Msg.Reset())
    expect(story.model.paused).toBe(false)
    expect(story.model.filters).toEqual(clear)
  }),
)
it("finds both namesakes, disambiguates by year and folds accents", () => {
  const search = (q: string) => select(works, q, clear, initialSort).map((w) => w.year)
  expect(search("knock")).toEqual([1951, 2017])
  expect(search("KNOCK 2017")).toEqual([2017])
  expect(search("asterix")).toEqual([1999])
  expect(search("Ridley Scott")).toEqual([1979])
  expect(search("Kconk")).toEqual([])
  expect(search("Alien1979")).toEqual([])
  expect(search("2017 / Knock")).toEqual([2017])
  expect(select([{ ...base, title: "L’Œuvre" }], "oeuvre", clear, initialSort)).toHaveLength(1)
})
const copy = Schema.Struct({
  fmt: Schema.Literals(["DVD", "HD"]),
  source: Schema.Literals(["gift", "shop"]),
  box: Schema.Boolean,
})
const base: Work = {
  title: "Example",
  year: 2000,
  genre: "Drama",
  kind: "Film",
  added: 1,
  director: "Example",
  copies: [{ fmt: "DVD", source: "gift", box: false }],
}
it.prop(
  "counts a work once only when a single copy meets all three conditions",
  [Schema.Array(copy)],
  ([copies]) => {
    const selected = select(
      [{ ...base, copies }],
      "",
      { ...clear, fmt: ["DVD"], source: ["gift"], box: true },
      initialSort,
    )
    const eligible = copies.filter((c) => c.box && c.source === "gift" && c.fmt === "DVD")
    expect(selected.length).toBe(eligible.length ? 1 : 0)
    expect(selected[0]?.copies ?? []).toEqual(eligible)
  },
)
it("includes year boundaries and counts a range as one category", () => {
  const range = { ...clear, min: "1999", max: "2000", genre: ["Drama", "Comedy"] }
  expect(count(range)).toBe(2)
  expect(
    select(
      [1998, 1999, 2000, 2001].map((year) => ({ ...base, year })),
      "",
      range,
      initialSort,
    ).map((w) => w.year),
  ).toEqual([1999, 2000])
})
it.prop(
  "keeps unknown durations last and ties stable in either direction",
  [Schema.Array(Schema.NullOr(Schema.Literals([5, 20, 90])))],
  ([durations]) => {
    const sample: Work[] = durations.map((duration, added) =>
      duration === null ? { ...base, added } : { ...base, added, duration },
    )
    for (const descending of [false, true]) {
      const buckets = descending ? [90, 20, 5, null] : [5, 20, 90, null]
      const expected = buckets.flatMap((value) =>
        sample.filter((w) => (w.duration ?? null) === value),
      )
      expect(select(sample, "", clear, { field: "duration", descending })).toEqual(expected)
    }
  },
)
it.prop(
  "persists all preferences independently without touching other storage",
  [Preferences],
  ([prefs]) => {
    const data = new Map<string, string>()
    const store = () => ({
      getItem: (key: string) => data.get(key) ?? null,
      setItem: (key: string, value: string) => data.set(key, value),
    })
    save(prefs, store)
    expect(read(store)).toEqual(prefs)
    expect([...data.keys()]).toEqual(["bobinarium.preferences"])
  },
)
it("tolerates blocked storage and invalid settings", () => {
  const blocked = () => {
    throw new Error("blocked")
  }
  expect(read(blocked)).toEqual(defaults)
  expect(() => save(defaults, blocked)).not.toThrow()
  for (const value of ["{", '{"size":12,"density":0}', null]) {
    expect(read(() => ({ getItem: () => value, setItem: () => {} }))).toEqual(defaults)
  }
})
it("combines format, genre and open year ranges without changing the original holdings", () => {
  const filters = { ...clear, fmt: ["4K UHD"], genre: ["Science-fiction"], min: "1979" }
  const [alien] = select(works, "", filters, initialSort)
  expect(alien?.copies.map((c) => c.fmt)).toEqual(["4K UHD"])
  expect(select(works, "Alien", clear, initialSort)[0]?.copies.map((c) => c.fmt)).toEqual([
    "Blu-ray",
    "4K UHD",
  ])
  expect(select(works, "", { ...filters, min: "1980" }, initialSort)).toEqual([])
  expect(count({ ...clear, max: "2000" })).toBe(1)
})
it("sorts titles by French collation, independently of addition order", () => {
  const sample = ["Zèbre", "école", "École", "Ami 10", "Ami 2"].map((title, added) => ({
    ...base,
    title,
    added,
  }))
  const ordered = (sort: typeof initialSort) => select(sample, "", clear, sort).map((w) => w.title)
  expect(ordered(initialSort)).toEqual(["Ami 2", "Ami 10", "école", "École", "Zèbre"])
  expect(ordered({ field: "added", descending: true })).toEqual([
    "Ami 2",
    "Ami 10",
    "École",
    "école",
    "Zèbre",
  ])
})
it.effect("only applies pending display and sort options on confirmation", () =>
  Effect.gen(function* () {
    const story = yield* Story.make(Library, defaults)
    const sort = { field: "year", descending: true } as const
    const display = { size: 2, density: 0, language: "en" } as const
    story.send(Msg.EditSort({ value: sort })).send(Msg.Dismiss())
    expect(story.model.sort).toEqual(initialSort)
    expect(story.model.sortDraft).toBeNull()
    story.send(Msg.EditSort({ value: sort })).send(Msg.ApplySort())
    expect(story.model.sort).toEqual(sort)
    expect(story.model.sortDraft).toBeNull()
    story.send(Msg.EditDisplay({ value: display })).send(Msg.Dismiss())
    expect(story.model.preferences).toEqual(defaults)
    expect(story.model.displayDraft).toBeNull()
    story.send(Msg.EditDisplay({ value: display })).send(Msg.ApplyDisplay())
    story.resolve(SavePreferences, Msg.Saved())
    expect(story.model.preferences).toEqual(display)
    expect(story.model.displayDraft).toBeNull()
  }),
)

it("reads legacy preferences until the first save under the application key", () => {
  const legacy = "guichet.preferences"
  const data = new Map([[legacy, '{"density":0,"size":2}']])
  const store = () => ({
    getItem: (key: string) => data.get(key) ?? null,
    setItem: (key: string, value: string) => data.set(key, value),
  })
  expect(read(store)).toEqual({ density: 0, size: 2, language: "auto" })
  const previous = { density: 0, size: 2, language: "en" } as const
  data.set(legacy, JSON.stringify(previous))
  expect(read(store)).toEqual(previous)
  save(defaults, store)
  expect(data.get(legacy)).toBe(JSON.stringify(previous))
  expect(read(store)).toEqual(defaults)
  expect(data.has("bobinarium.preferences")).toBe(true)
})

it("reads each persisted language independently of the schema generator", () => {
  const stored = (language: string) =>
    read(() => ({
      getItem: () => JSON.stringify({ language, size: 1, density: 2 }),
      setItem: () => {},
    }))
  for (const language of ["auto", "fr", "en"])
    expect(stored(language)).toEqual({ language, size: 1, density: 2 })
  expect(stored("unknown")).toEqual(defaults)
})
