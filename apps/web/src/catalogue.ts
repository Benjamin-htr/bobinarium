import { Effect, Layer, Schema } from "effect"
import { UiSchema } from "effect/ui"
import { BrowserHost, Html } from "effect/ui/html"
import {
  Badge,
  checkbox,
  radioCard,
  field,
  layout,
  toggle,
  search,
  button,
  sheet,
  iconButton,
  buttonGroup,
  segmentedControl,
  tabs,
} from "@bobinarium/ui"
import { labels as t } from "./catalogue.fr.ts"
import * as samples from "./samples.ts"

const sections = [
  "buttons",
  "icons",
  "fields",
  "selection",
  "switches",
  "segments",
  "tabs",
  "badges",
  "modal",
] as const
const State = Schema.Struct({
  count: Schema.Finite,
  saved: Schema.Finite,
  query: Schema.String,
  title: Schema.String,
  year: Schema.String,
  selected: Schema.Array(Schema.Finite),
  draft: Schema.NullOr(Schema.Array(Schema.Finite)),
  size: Schema.Finite,
  large: Schema.Boolean,
  period: Schema.String,
  tab: Schema.String,
})
const Message = UiSchema.TaggedEnum({ Change: { value: State } })
const definition = Html.component({ name: "Catalogue", model: State, message: Message })
const Catalogue = definition.make({
  init: () => ({
    count: 1,
    saved: 1,
    query: "",
    title: "",
    year: "",
    selected: [0],
    draft: null,
    size: 1,
    large: false,
    period: "0",
    tab: "0",
  }),
  update: { Change: ($, { value }) => $.set(value) },
  view: definition.view((h, m) => {
    const edit = (patch: Partial<typeof m>) => Message.Change({ value: { ...m, ...patch } })
    const heading = (key: (typeof sections)[number]) =>
      h.h2.attr("id", key).children(
        h.span
          .class(samples.number)
          .attr("aria-hidden", "true")
          .children(String(sections.indexOf(key) + 1).padStart(2, "0")),
        t[key],
      )
    const checkboxes = (key: "selected" | "draft") =>
      h.fieldset(
        h.legend(t.multiple),
        ...t.options.map((label, i) => {
          const list = m[key] ?? []
          const checked = list.includes(i)
          return checkbox(
            h,
            label,
            checked,
            edit({ [key]: checked ? list.filter((x) => x !== i) : [...list, i] }),
          )
        }),
      )
    const dismiss = edit({ draft: null })
    const clear = edit({ count: 0 })
    const add = edit({ count: m.count + 1 })
    return h.main
      .class(samples.catalogue, layout.container)
      .attr("data-size", m.large ? "2" : "0")
      .children(
        h.header
          .class(samples.header)
          .children(
            h.h1.class(samples.title).children(t.name),
            h.a.attr("href", "/").children(t.back),
          ),
        h.nav
          .class(samples.index)
          .attr("aria-label", t.index)
          .children(
            ...sections.map((key) =>
              h.a
                .class(samples.link)
                .attr("href", "#" + key)
                .children(t[key]),
            ),
          ),
        heading("buttons"),
        h.div
          .class(samples.stack)
          .children(
            h.output
              .attr("aria-live", "polite")
              .children(t.counter, " · ", String(m.count), " / ", t.saved, " · ", String(m.saved)),
            buttonGroup(
              h,
              t.buttons,
              button(h, t.cancel, edit({ count: m.saved })),
              button(h, t.apply, edit({ saved: m.count }), { tone: "ink" }),
            ),
            buttonGroup(
              h,
              t.buttons,
              button(h, t.add, add, { tone: "coral", compact: true }),
              button(h, t.remove, clear, { tone: "danger", compact: true }),
              button(h, t.disabled, clear, { tone: "ink", disabled: true, compact: true }),
            ),
          ),
        heading("icons"),
        buttonGroup(
          h,
          t.icons,
          iconButton(h, t.remove, "minus", edit({ count: m.count - 1 }), {
            disabled: m.count <= 0,
          }),
          h.output.class(samples.counter).attr("aria-label", t.counter).children(String(m.count)),
          iconButton(h, t.add, "plus", add, { tone: "coral" }),
          iconButton(h, t.reset, "close", clear, { tone: "paper", disabled: m.count === 0 }),
        ),
        heading("fields"),
        h.div.class(samples.stack).children(
          h.div.class(samples.fields).children(
            field(h, {
              label: t.title,
              placeholder: t.titleHint,
              value: m.title,
              change: (title) => edit({ title }),
            }),
            field(h, {
              label: t.year,
              placeholder: t.yearHint,
              value: m.year,
              digits: 4,
              change: (year) => edit({ year }),
              error:
                m.year.length > 0 && m.year.length < 4
                  ? { id: "year-error", message: t.yearError }
                  : undefined,
            }),
          ),
          search(h, {
            value: m.query,
            placeholder: t.search,
            clear: t.clear,
            change: (query) => edit({ query }),
          }),
        ),
        heading("selection"),
        checkboxes("selected"),
        h.fieldset(
          h.legend(t.exclusive),
          ...t.sizes.map((label, size) =>
            radioCard(h, "size", label, m.size === size, edit({ size })),
          ),
        ),
        heading("switches"),
        toggle(h, t.large, m.large, (large) => edit({ large })),
        heading("segments"),
        segmentedControl(h, {
          label: t.segments,
          items: t.views.map((label, i) => ({ label, value: String(i) })),
          value: m.period,
          change: (period) => edit({ period }),
        }),
        heading("tabs"),
        tabs(h, {
          label: t.tabs,
          value: m.tab,
          change: (tab) => edit({ tab }),
          items: t.sectionNames.map((label, i) => ({
            label,
            value: String(i),
            content: h.p(t.sectionText[i] ?? ""),
          })),
        }),
        heading("badges"),
        h.div.class(samples.samples).children(
          Badge(h, { label: t.new, variant: "solid", colorPalette: "coral", marker: "single" }),
          Badge(h, { label: t.draft, variant: "outline", colorPalette: "ink", marker: "none" }),
          Badge(h, {
            label: t.pending,
            variant: "dashed",
            colorPalette: "ink",
            marker: "question",
          }),
          Badge(h, {
            label: t.available,
            variant: "subtle",
            colorPalette: "sage",
            marker: "check",
          }),
          Badge(h, { label: t.archived, variant: "stamp", colorPalette: "red", marker: "none" }),
        ),
        heading("modal"),
        h.div.class(samples.stack).children(
          sheet(h, {
            key: "selection",
            label: t.open,
            closeLabel: t.close,
            triggerClass: samples.opener,
            trigger: [t.open],
            open: m.draft !== null,
            show: edit({ draft: m.selected }),
            dismiss,
            content: h.div(
              checkboxes("draft"),
              h.footer(
                button(h, t.cancel, dismiss),
                button(h, t.apply, edit({ selected: m.draft ?? m.selected, draft: null }), {
                  tone: "ink",
                }),
              ),
            ),
          }),
          h.p
            .attr("role", "status")
            .children(
              t.selected,
              " · ",
              t.options.filter((_, i) => m.selected.includes(i)).join(", ") || t.none,
            ),
        ),
      )
  }),
})
BrowserHost.mount(Catalogue, {}, document.body).pipe(Layer.launch, Effect.runFork)
