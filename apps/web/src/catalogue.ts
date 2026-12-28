import { Effect, Layer, Schema } from "effect"
import { UiSchema } from "effect/ui"
import { BrowserHost, Html } from "effect/ui/html"
import {
  Badge,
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
import { layout } from "@bobinarium/ui"

const State = Schema.Struct({
  missing: Schema.Boolean,
  long: Schema.Boolean,
  box: Schema.Boolean,
  large: Schema.Boolean,
  compact: Schema.Boolean,
  adding: Schema.Boolean,
  open: Schema.Boolean,
  query: Schema.String,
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
    open: false,
    query: "",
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
        h.h2(labels.foundation),
        h.div
          .class(samples.swatches)
          .children(
            ...Object.entries(samples.swatch).map(([tone, style]) =>
              h.span.class(style).children(tone),
            ),
          ),
        ...controls(["large", "compact"]),
        h.h2(labels.input),
        search(h, {
          value: m.query,
          placeholder: t.search,
          clear: t.clear,
          scan: t.scan,
          change: (query) => edit({ query }),
        }),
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
            show: edit({ open: true }),
            dismiss,
            content: h.div(
              h.p(labels.samplePanel),
              h.footer(button(h, t.cancel, dismiss), button(h, t.apply, dismiss, true)),
            ),
          }),
          h.button.disabled(true).children(t.add),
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
