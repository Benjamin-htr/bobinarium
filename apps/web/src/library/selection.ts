import type { Locale } from "../i18n/locale.ts"
import { Schema } from "effect"

export interface Work {
  readonly title: string
  readonly director: string
  readonly year: number
  readonly kind: string
  readonly genre: string
  readonly wrap?: boolean
  readonly stamped?: boolean
  readonly poster?: string
  readonly duration?: number
  readonly added: number
  readonly copies: readonly {
    readonly fmt: string
    readonly box: boolean
    readonly source: string
  }[]
}

const options = Schema.Array(Schema.String)
export const Filters = Schema.Struct({
  kind: options,
  genre: options,
  fmt: options,
  source: options,
  box: Schema.Boolean,
  min: Schema.String,
  max: Schema.String,
})
export type Filters = typeof Filters.Type
export const clear: Filters = {
  kind: [],
  genre: [],
  fmt: [],
  source: [],
  box: false,
  min: "",
  max: "",
}
export const fields = ["title", "year", "added", "duration"] as const
export const Sort = Schema.Struct({ field: Schema.Literals(fields), descending: Schema.Boolean })
export type Sort = typeof Sort.Type
export const initialSort: Sort = { field: "title", descending: false }
export const count = (f: Filters) =>
  [f.kind.length, f.genre.length, f.fmt.length, f.source.length, f.box, f.min || f.max].filter(
    Boolean,
  ).length
const accepts = (list: readonly string[], value: string) => !list.length || list.includes(value)
function matches(work: Work, f: Filters) {
  return (
    (!f.min || work.year >= Number(f.min)) &&
    (!f.max || work.year <= Number(f.max)) &&
    accepts(f.kind, work.kind) &&
    accepts(f.genre, work.genre)
  )
}
const normalize = (text: string) =>
  text
    .toLowerCase()
    .normalize("NFD")
    .replace(/\p{M}/gu, "")
    .replace(/œ/g, "oe")
    .replace(/[^\p{L}\d]+/gu, " ")
    .trim()
const optionsForSort = { sensitivity: "base", numeric: true } as const
const collators = {
  fr: new Intl.Collator("fr", optionsForSort),
  en: new Intl.Collator("en", optionsForSort),
}
export function select(
  works: readonly Work[],
  query: string,
  filters: Filters,
  sort: Sort,
  locale: Locale = "fr",
) {
  const terms = normalize(query).split(" ")
  return works
    .flatMap((w) => {
      const text = normalize([w.title, w.year, w.director].join(" "))
      if (!terms.every((t) => text.includes(t)) || !matches(w, filters)) return []
      // Show the matching format even when the first owned copy did not qualify.
      const copies = w.copies.filter(
        (copy) =>
          accepts(filters.fmt, copy.fmt) &&
          accepts(filters.source, copy.source) &&
          (!filters.box || copy.box),
      )
      return copies.length ? [{ ...w, copies }] : []
    })
    .sort((a, b) => {
      const x = a[sort.field],
        y = b[sort.field]
      if (x === undefined || y === undefined)
        return Number(x === undefined) - Number(y === undefined)
      const diff =
        typeof x === "number" && typeof y === "number"
          ? x - y
          : collators[locale].compare(String(x), String(y))
      return sort.descending ? -diff : diff
    })
}
