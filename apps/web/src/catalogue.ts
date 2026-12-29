import { Schema } from "effect"
import { UiSchema, type View } from "effect/ui"
import { Html } from "effect/ui/html"
import {
  Badge,
  notice,
  inlineNotice,
  optionItem,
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
  "groups",
  "icons",
  "fields",
  "searches",
  "selection",
  "switches",
  "segments",
  "tabs",
  "badges",
  "messages",
  "modal",
] as const
const State = Schema.Struct({
  count: Schema.Finite,
  action: Schema.String,
  fields: Schema.Record(Schema.String, Schema.String),
  expanded: Schema.Boolean,
  confirmed: Schema.Boolean,
  iconMode: Schema.String,
  enabled: Schema.Boolean,
  verticalTab: Schema.String,
  verticalPeriod: Schema.String,
  selected: Schema.Array(Schema.Finite),
  draft: Schema.NullOr(Schema.Array(Schema.Finite)),
  size: Schema.Finite,
  option: Schema.Finite,
  large: Schema.Boolean,
  period: Schema.String,
  tab: Schema.String,
})
const Message = UiSchema.TaggedEnum({ Change: { value: State } })
const definition = Html.component({ name: "Catalogue", model: State, message: Message })
export const Catalogue = definition.make({
  init: () => ({
    count: 0,
    action: "",
    fields: {
      "outline-filled": "Les Compères",
      "inset-filled": "Les Compères",
      "outline-invalid": "198",
      "inset-invalid": "198",
      "inline-filled": "Knock",
      "outline-search-filled": "Knock",
    },
    expanded: false,
    confirmed: false,
    iconMode: "0",
    enabled: true,
    verticalTab: "0",
    verticalPeriod: "0",
    selected: [0],
    draft: null,
    size: 1,
    option: 0,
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
    const activated = (action: string) => edit({ action, count: m.count + 1 })
    const caption = (label: string) => h.h3.class(samples.caption).children(label)
    const row = (...children: readonly View.Content<ReturnType<typeof edit>>[]) =>
      h.div.class(samples.samples).children(...children)
    const grid = (...children: readonly View.Content<ReturnType<typeof edit>>[]) =>
      h.div.class(samples.fields).children(...children)
    const stack = (...children: readonly View.Content<ReturnType<typeof edit>>[]) =>
      h.div.class(samples.stack).children(...children)
    const binding = (key: string) => ({
      value: m.fields[key] ?? "",
      change: (value: string) => edit({ fields: { ...m.fields, [key]: value } }),
    })
    const input = (key: string, variant: "outline" | "inset", label: string, numeric = false) => {
      const state = binding(key)
      return field(h, {
        ...state,
        label,
        variant,
        placeholder: numeric ? t.yearHint : t.titleHint,
        ...(numeric ? { digits: 4 } : {}),
        error:
          numeric && state.value.length > 0 && state.value.length < 4
            ? { id: key + "-error", message: t.yearError }
            : undefined,
      })
    }
    const result = () =>
      h.output
        .class(samples.counter)
        .children(t.actions, " · ", m.action || "—", " (", String(m.count), ")")
    const tones = ["ink", "coral", "paper", "danger"] as const
    const orientations = ["horizontal", "vertical"] as const
    const glyphs = ["plus", "check", "search", "scan", "arrow", "pen", "photo"] as const
    const groupTones = ["ink", "coral"] as const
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
        h.p(t.test),
        caption(t.styles),
        grid(
          ...(["simple", "lines", "punched", "framed"] as const).map((variant) =>
            button(h, t.shapes[variant], activated(t.shapes[variant]), { tone: "ink", variant }),
          ),
        ),
        caption(t.colors),
        grid(...tones.map((tone) => button(h, t.tones[tone], activated(t.tones[tone]), { tone }))),
        caption(t.standard + " / " + t.compact),
        grid(
          button(h, t.standard, activated(t.standard), { tone: "ink" }),
          button(h, t.compact, activated(t.compact), { tone: "ink", size: "compact" }),
          button(h, t.disabled, activated(t.disabled), { disabled: true, tone: "ink" }),
        ),
        caption(t.withIcon),
        grid(
          ...glyphs.map((icon) =>
            button(h, t.iconNames[icon], activated(t.iconNames[icon]), { tone: "coral", icon }),
          ),
        ),
        result(),
        heading("groups"),
        ...(["joined", "separate", "dashed"] as const).map((variant) =>
          h.div(
            caption(t.groupNames[variant]),
            grid(
              ...groupTones.map((tone) =>
                buttonGroup(
                  h,
                  { label: t.groupNames[variant] + " · " + t.tones[tone], variant },
                  button(h, t.cancel, activated(t.cancel), { tone }),
                  button(h, t.apply, activated(t.apply), { tone }),
                ),
              ),
            ),
          ),
        ),
        result(),
        heading("icons"),
        ...tones.map((tone) =>
          h.div(
            caption(t.tones[tone]),
            row(
              ...glyphs.map((icon) =>
                iconButton(h, t.iconNames[icon], icon, activated(t.iconNames[icon]), { tone }),
              ),
              iconButton(h, t.disabled, "close", activated(t.disabled), { disabled: true, tone }),
            ),
          ),
        ),
        caption(t.groups),
        row(
          ...groupTones.map((tone) =>
            buttonGroup(
              h,
              { label: t.icons + " · " + t.tones[tone], variant: "joined" },
              ...(["pen", "photo", "check"] as const).map((icon) =>
                iconButton(h, t.iconNames[icon], icon, activated(t.iconNames[icon]), { tone }),
              ),
            ),
          ),
        ),
        result(),
        heading("fields"),
        h.p(t.focus),
        ...(["outline", "inset"] as const).map((variant) =>
          h.div(
            caption(t[variant]),
            grid(
              input(variant + "-empty", variant, t.title),
              input(variant + "-filled", variant, t.title),
              input(variant + "-invalid", variant, t.year, true),
            ),
          ),
        ),
        caption(t.range),
        row(input("from", "outline", t.from, true), input("to", "outline", t.to, true)),
        heading("searches"),
        ...(["outline", "inline"] as const).map((variant) =>
          h.div(
            caption(variant === "outline" ? t.bordered : t.inline),
            grid(
              ...["empty", "filled"].map((mode) =>
                search(h, {
                  variant,
                  placeholder: t.search,
                  clear: t.clear,
                  ...binding((variant === "inline" ? "inline" : "outline-search") + "-" + mode),
                }),
              ),
            ),
          ),
        ),
        heading("selection"),
        checkboxes("selected"),
        h.fieldset(
          h.legend(t.exclusive),
          ...t.sizes.map((label, size) =>
            radioCard(h, "size", label, m.size === size, edit({ size })),
          ),
        ),
        caption(t.optionItems),
        ...t.options.map((label, i) => optionItem(h, label, m.option === i, edit({ option: i }))),
        heading("switches"),
        toggle(h, t.large, m.large, (large) => edit({ large })),
        toggle(h, t.enabledLabel, m.enabled, (enabled) => edit({ enabled })),
        heading("segments"),
        ...orientations.map((orientation) =>
          h.div(
            caption(t[orientation]),
            segmentedControl(h, {
              orientation,
              label: t.segments + " · " + t[orientation],
              items: t.views.map((label, i) => ({ label, value: String(i) })),
              value: orientation === "horizontal" ? m.period : m.verticalPeriod,
              change: (value) =>
                edit(orientation === "horizontal" ? { period: value } : { verticalPeriod: value }),
            }),
          ),
        ),
        caption(t.withIcon),
        segmentedControl(h, {
          label: t.withIcon,
          value: m.iconMode,
          items: (["grid", "list", "book"] as const).map((icon, i) => ({
            label: t.modeLabels[i] ?? "",
            value: String(i),
            icon,
          })),
          change: (iconMode) => edit({ iconMode }),
        }),
        heading("tabs"),
        ...orientations.map((orientation) =>
          h.div(
            caption(t[orientation]),
            tabs(h, {
              key: orientation,
              orientation,
              label: t.tabs + " · " + t[orientation],
              value: orientation === "horizontal" ? m.tab : m.verticalTab,
              change: (value) =>
                edit(orientation === "horizontal" ? { tab: value } : { verticalTab: value }),
              items: t.sectionNames.map((label, i) => ({
                label,
                value: String(i),
                content: h.p(t.sectionText[i] ?? ""),
              })),
            }),
          ),
        ),
        heading("badges"),
        caption(t.styles),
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
        caption(t.colors),
        row(
          ...(["ink", "coral", "charcoal", "red", "sage"] as const).map((colorPalette, i) =>
            Badge(h, {
              label: t.badgeTones[i] ?? "",
              variant: "solid",
              colorPalette,
              marker: "none",
            }),
          ),
        ),
        caption(t.markers),
        row(
          ...(["none", "single", "double", "triple", "check", "question"] as const).map((marker) =>
            Badge(h, { label: t.new, variant: "solid", colorPalette: "ink", marker }),
          ),
        ),
        heading("messages"),
        stack(
          notice(h, "success", t.success, t.successText),
          notice(h, "pending", t.waiting, t.waitingText),
          notice(h, "error", t.error, t.errorText),
        ),
        caption(t.notice),
        stack(
          inlineNotice(h, {
            variant: "info",
            title: t.info,
            detail: m.expanded ? t.waitingText : "",
            action: m.expanded ? t.less : t.more,
            onClick: edit({ expanded: !m.expanded }),
          }),
          inlineNotice(h, {
            variant: "success",
            title: t.success,
            detail: m.confirmed ? t.successText : "",
            action: m.confirmed ? t.less : t.more,
            onClick: edit({ confirmed: !m.confirmed }),
          }),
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
