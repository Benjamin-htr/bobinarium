import { Effect, Layer, Schema } from "effect"
import { UiSchema } from "effect/ui"
import { BrowserHost, Html } from "effect/ui/html"
import {
  Badge,
  addButton,
  choice,
  field,
  layout,
  logo,
  navigation,
  toolbar,
  toggle,
  card,
  formatBadge,
  search,
  button,
  sheet,
  icon,
} from "@bobinarium/ui"
import { fr as t } from "./library/fr.ts"
import { works } from "./library/fixtures.ts"

import { labels } from "./catalogue.fr.ts"
import * as samples from "./samples.ts"

const State = Schema.Struct({
  missing: Schema.Boolean,
  long: Schema.Boolean,
  box: Schema.Boolean,
  large: Schema.Boolean,
  compact: Schema.Boolean,
  adding: Schema.Boolean,
  ticket: Schema.Boolean,
  draft: Schema.Boolean,
  selected: Schema.Boolean,
  open: Schema.Boolean,
  query: Schema.String,
  title: Schema.String,
  year: Schema.String,
})
const Message = UiSchema.TaggedEnum({ Change: { value: State } })
const definition = Html.component({ name: "Catalogue", model: State, message: Message })
const Catalogue = definition.make({
  init: () => ({
    missing: false,
    long: false,
    box: false,
    large: false,
    compact: false,
    adding: false,
    ticket: false,
    draft: false,
    selected: false,
    open: false,
    query: "",
    title: "",
    year: "",
  }),
  update: { Change: ($, { value }) => $.set(value) },
  view: definition.view((h, m) => {
    const edit = (patch: Partial<typeof m>) => Message.Change({ value: { ...m, ...patch } })
    const dismiss = edit({ open: false })
    const controls = (keys: readonly ("large" | "compact" | "long" | "box" | "missing")[]) =>
      keys.map((key) => toggle(h, labels[key], m[key], (v) => edit({ [key]: v })))
    const sample = {
      title: "Alien",
      poster: works[0]?.poster,
      wrap: false,
      missing: t.missing,
      box: undefined,
      year: 1979,
      format: "Blu-ray",
    }
    return h.main
      .class(layout.guichet, samples.catalogue, layout.container)
      .attr("data-size", m.large ? "2" : "0")
      .attr("data-density", m.compact ? "0" : "1")
      .children(
        logo(h),
        h.h1(labels.name),
        h.a.attr("href", "/").children(labels.back),
        h.h2(labels.input),
        search(h, {
          value: m.query,
          placeholder: t.search,
          clear: t.clear,
          scan: t.scan,
          change: (query) => edit({ query }),
        }),
        h.h2(labels.addButton),
        h.div.class(samples.ticket).children(
          addButton(h, t, {
            key: "ticket-preview",
            open: m.ticket,
            show: edit({ ticket: true }),
            dismiss: edit({ ticket: false }),
          }),
        ),
        h.h2(labels.buttons),
        h.div
          .class(samples.samples)
          .children(
            button(h, t.cancel, edit({ selected: false })),
            button(h, t.apply, edit({ selected: true }), true),
          ),
        h.fieldset(
          h.legend(labels.selection),
          choice(h, labels.example, m.selected, edit({ selected: !m.selected })),
        ),
        h.h2(labels.fields),
        h.div.class(samples.samples).children(
          field(h, {
            label: labels.title,
            placeholder: labels.titleHint,
            value: m.title,
            change: (title) => edit({ title }),
          }),
          field(h, {
            label: t.fields.year,
            placeholder: labels.yearHint,
            digits: 4,
            value: m.year,
            change: (year) => edit({ year }),
          }),
        ),
        h.h2(labels.foundation),
        h.div
          .class(samples.swatches)
          .children(
            ...Object.entries(samples.swatch).map(([tone, style]) =>
              h.span.class(style).children(tone),
            ),
          ),
        ...controls(["large", "compact"]),
        h.h2(labels.actions),
        toolbar(
          h,
          t,
          sheet(h, {
            key: "preview",
            label: labels.samplePanel,
            closeLabel: t.close,
            trigger: [icon(h, "filter"), t.filters],
            open: m.open,
            show: edit({ open: true, draft: m.selected }),
            dismiss,
            content: h.div(
              h.fieldset(
                h.legend(labels.selection),
                choice(h, labels.example, m.draft, edit({ draft: !m.draft })),
              ),
              h.footer(
                button(h, t.cancel, dismiss),
                button(h, t.apply, edit({ open: false, selected: m.draft }), true),
              ),
            ),
          }),
        ),
        h.h2(labels.badges),
        h.div.class(samples.samples).children(
          formatBadge(h, "DVD"),
          formatBadge(h, "Blu-ray"),
          formatBadge(h, "4K UHD"),
          Badge(h, {
            label: t.boxLabel,
            variant: "outline",
            colorPalette: "ink",
            marker: "single",
          }),
          Badge(h, { label: t.stamp, variant: "stamp", colorPalette: "red", marker: "none" }),
        ),
        h.h2(labels.cards),
        ...controls(["missing", "long", "box"]),
        h.div.class("shelves", layout.shelves).children(
          card(h, {
            ...sample,
            title: m.long ? labels.sample : sample.title,
            poster: m.missing ? undefined : sample.poster,
            box: m.box ? t.boxLabel : undefined,
          }),
          card(h, {
            ...sample,
            title: "Knock",
            year: 1951,
            format: "DVD",
            poster: undefined,
          }),
          card(h, {
            ...sample,
            title: "Jurassic Park",
            year: 1993,
            format: "DVD",
            poster: works[3]?.poster,
            box: t.boxLabel,
            wrap: true,
          }),
        ),
        h.h2(labels.navigation),
        navigation(h, t, {
          open: m.adding,
          show: edit({ adding: true }),
          dismiss: edit({ adding: false }),
        }),
      )
  }),
})
BrowserHost.mount(Catalogue, {}, document.body).pipe(Layer.launch, Effect.runFork)
