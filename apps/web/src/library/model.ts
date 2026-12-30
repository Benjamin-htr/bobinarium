import { Schema } from "effect"
import { Command, UiSchema, type View } from "effect/ui"
import { Locale } from "../i18n/locale.ts"
import { Html, HtmlHead } from "effect/ui/html"
import { Filters, Sort, clear, initialSort } from "./selection.ts"

const level = Schema.Literals([0, 1, 2])
export const Preferences = Schema.Struct({
  size: level,
  density: level,
  language: Schema.Literals(["auto", "fr", "en"]),
})
export type Preferences = typeof Preferences.Type
export const defaults: Preferences = { size: 0, density: 1, language: "auto" }
const Model = Schema.Struct({
  detected: Locale,
  adding: Schema.Boolean,
  query: Schema.String,
  filters: Filters,
  paused: Schema.Boolean,
  sort: Sort,
  preferences: Preferences,
  filterDraft: Schema.NullOr(Filters),
  sortDraft: Schema.NullOr(Sort),
  displayDraft: Schema.NullOr(Preferences),
})
export type Model = typeof Model.Type
export const Msg = UiSchema.TaggedEnum({
  Search: { query: Schema.String },
  EditFilters: { value: Filters },
  EditSort: { value: Sort },
  EditDisplay: { value: Preferences },
  ApplyFilters: {},
  ApplySort: {},
  ApplyDisplay: {},
  OpenAdd: {},
  Dismiss: {},
  Pause: {},
  Reset: {},
  Saved: {},
})
export type Msg = typeof Msg.Type
export class SavePreferences extends Command.Service<SavePreferences>()("library/SavePreferences", {
  args: Preferences.fields,
  success: Msg,
  mode: "queue",
}) {}
const closed = { adding: false, filterDraft: null, sortDraft: null, displayDraft: null }
const definition = Html.component({
  name: "Library",
  props: Schema.Struct({ ...Preferences.fields, detected: Schema.optional(Locale) }),
  model: Model,
  message: Msg,
})
export const activeLocale = (m: Model) =>
  m.preferences.language === "auto" ? m.detected : m.preferences.language
export function library(view: (h: Html.H<Msg>, m: Model) => View.Content<Msg>) {
  return definition.make({
    head: ($) => [HtmlHead.lang(activeLocale($.model))],
    init: ($) =>
      $.set({
        ...closed,
        query: "",
        filters: clear,
        paused: false,
        sort: initialSort,
        detected: $.props.detected ?? "fr",
        preferences: { size: $.props.size, density: $.props.density, language: $.props.language },
      }),
    update: {
      Search: ($, { query }) =>
        $.evolve({ query, paused: $.model.paused && query.trim().length > 0 }),
      EditFilters: ($, { value }) => $.evolve({ filterDraft: value }),
      EditSort: ($, { value }) => $.evolve({ sortDraft: value }),
      EditDisplay: ($, { value }) => $.evolve({ displayDraft: value }),
      OpenAdd: ($) => $.evolve({ ...closed, adding: true }),
      Dismiss: ($) => $.evolve(closed),
      ApplyFilters: ($) =>
        $.evolve({ ...closed, filters: $.model.filterDraft ?? $.model.filters, paused: false }),
      ApplySort: ($) => $.evolve({ ...closed, sort: $.model.sortDraft ?? $.model.sort }),
      ApplyDisplay: ($) => {
        const preferences = $.model.displayDraft ?? $.model.preferences
        return $.evolve({ ...closed, preferences }).run(SavePreferences.make(preferences))
      },
      Pause: ($) => $.evolve({ paused: !$.model.paused }),
      Reset: ($) => $.evolve({ paused: false, filters: clear }),
      Saved: ($) => $.evolve({}),
    },
    view: definition.view(view),
  })
}
