import { Effect, Layer, Schema } from "effect"
import { UiSchema } from "effect/ui"
import { BrowserHost, Html } from "effect/ui/html"
import {
  Badge,
  checkbox,
  radioCard,
  notice,
  masthead,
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

const sections = [
  "input",
  "addButton",
  "buttons",
  "fields",
  "selectionGroup",
  "switches",
  "modal",
  "header",
  "actions",
  "badges",
  "messages",
  "empty",
  "cards",
  "navigation",
  "foundation",
] as const
const formats = ["DVD", "Blu-ray", "4K UHD"] as const
const State = Schema.Struct({
  profile: Schema.Boolean,
  modal: Schema.Boolean,
  empty: Schema.Boolean,
  descending: Schema.Boolean,
  formats: Schema.Array(Schema.String),
  pendingFormats: Schema.Array(Schema.String),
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
    profile: false,
    modal: false,
    empty: true,
    descending: false,
    formats: ["DVD"],
    pendingFormats: [],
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
    const heading = (key: (typeof sections)[number]) => h.h2.attr("id", key).children(labels[key])
    const checkboxes = (key: "formats" | "pendingFormats") =>
      h.fieldset(
        h.legend(t.categories.fmt),
        ...formats.map((label) => {
          const list = m[key]
          const checked = list.includes(label)
          return checkbox(
            h,
            label,
            checked,
            edit({ [key]: checked ? list.filter((x) => x !== label) : [...list, label] }),
          )
        }),
      )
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
        h.h1.class(samples.title).children(labels.name),
        h.a.attr("href", "/").children(labels.back),
        h.nav
          .class(samples.index)
          .attr("aria-label", labels.index)
          .children(
            ...sections.map((key) =>
              h.a
                .class(samples.link)
                .attr("href", "#" + key)
                .children(labels[key]),
            ),
          ),
        heading("input"),
        search(h, {
          value: m.query,
          placeholder: t.search,
          clear: t.clear,
          scan: t.scan,
          change: (query) => edit({ query }),
        }),
        heading("addButton"),
        h.div.class(samples.ticket).children(
          addButton(h, t, {
            key: "ticket-preview",
            open: m.ticket,
            show: edit({ ticket: true }),
            dismiss: edit({ ticket: false }),
          }),
        ),
        heading("buttons"),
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
        heading("fields"),
        h.div.class(samples.fields).children(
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
        heading("selectionGroup"),
        checkboxes("formats"),
        h.fieldset(
          h.legend(t.order),
          ...[false, true].map((descending) =>
            radioCard(
              h,
              "order",
              descending ? t.desc : t.asc,
              m.descending === descending,
              edit({ descending }),
            ),
          ),
        ),
        heading("switches"),
        ...controls(["large", "compact"]),
        heading("modal"),
        sheet(h, {
          key: "formats",
          label: labels.samplePanel,
          closeLabel: t.close,
          triggerClass: samples.opener,
          trigger: [labels.samplePanel],
          open: m.modal,
          show: edit({ modal: true, pendingFormats: m.formats }),
          dismiss: edit({ modal: false }),
          content: h.div(
            checkboxes("pendingFormats"),
            h.footer(
              button(h, t.cancel, edit({ modal: false })),
              button(h, t.apply, edit({ modal: false, formats: m.pendingFormats }), true),
            ),
          ),
        }),
        h.p.attr("role", "status").children(m.formats.join(" · ") || labels.noFormat),
        heading("header"),
        masthead(
          h,
          t.library,
          t.works(works.length),
          sheet(h, {
            key: "profile",
            label: t.profile,
            closeLabel: t.close,
            trigger: [icon(h, "profile")],
            open: m.profile,
            show: edit({ profile: true }),
            dismiss: edit({ profile: false }),
            content: h.div(...controls(["large", "compact"])),
          }),
          "h3",
        ),
        heading("actions"),
        toolbar(
          h,
          t,
          sheet(h, {
            key: "preview",
            label: t.filters,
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
        heading("badges"),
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
          Badge(h, {
            label: labels.unknown,
            variant: "dashed",
            colorPalette: "ink",
            marker: "question",
          }),
          Badge(h, {
            label: labels.available,
            variant: "subtle",
            colorPalette: "sage",
            marker: "check",
          }),
          Badge(h, { label: t.stamp, variant: "stamp", colorPalette: "red", marker: "none" }),
        ),
        heading("messages"),
        h.div
          .class(samples.stack)
          .children(
            notice(h, "success", labels.saved, labels.savedDetail),
            notice(h, "pending", labels.pending, labels.pendingDetail),
            notice(h, "error", labels.error, labels.errorDetail),
          ),
        heading("empty"),
        m.empty
          ? h.section
              .class(layout.noResults)
              .children(
                icon(h, "empty"),
                h.h3(t.empty),
                h.p(t.tryAgain),
                button(h, t.reset, edit({ empty: false })),
              )
          : button(h, labels.showEmpty, edit({ empty: true })),
        heading("cards"),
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
        heading("navigation"),
        navigation(h, t, {
          open: m.adding,
          show: edit({ adding: true }),
          dismiss: edit({ adding: false }),
        }),
        heading("foundation"),
        h.div
          .class(samples.swatches)
          .children(
            ...Object.entries(samples.swatch).map(([tone, style]) =>
              h.span.class(style).children(tone),
            ),
          ),
      )
  }),
})
BrowserHost.mount(Catalogue, {}, document.body).pipe(Layer.launch, Effect.runFork)
