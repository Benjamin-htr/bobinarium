import { Schema } from "effect"
import { UiSchema, type View } from "effect/ui"
import { Html, HtmlHead } from "effect/ui/html"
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
import { msg } from "@lingui/core/macro"
import { translators } from "./i18n/translator.ts"
import { Locale } from "./i18n/locale.ts"
import { messages as en } from "./locales/en/catalogue.po"
import { messages as fr } from "./locales/fr/catalogue.po"
import * as samples from "./samples.ts"

const translatorFor = translators({ en, fr })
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
  locale: Locale,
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
const definition = Html.component({
  name: "Catalogue",
  props: Schema.Struct({ locale: Schema.optional(Locale) }),
  model: State,
  message: Message,
})
export const Catalogue = definition.make({
  head: ($) => [HtmlHead.lang($.model.locale)],
  init: ($) => ({
    locale: $.props.locale ?? "fr",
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
    const i18n = translatorFor(m.locale)
    const t = {
      groups: i18n._(msg`Button groups`),
      groupNames: {
        joined: i18n._(msg`Joined`),
        separate: i18n._(msg`Separate`),
        dashed: i18n._(msg`Perforated`),
      },
      tones: {
        ink: i18n._(msg`Ink`),
        coral: i18n._(msg`Coral`),
        paper: i18n._(msg`Paper`),
        danger: i18n._(msg`Danger`),
      },
      shapes: {
        simple: i18n._(msg`Simple`),
        lines: i18n._(msg`Lines`),
        punched: i18n._(msg`Punched`),
        framed: i18n._(msg`Framed`),
      },
      iconNames: {
        plus: i18n._(msg`Add`),
        check: i18n._(msg`Confirm`),
        search: i18n._(msg`Search`),
        scan: i18n._(msg`Scan`),
        arrow: i18n._(msg`Continue`),
        pen: i18n._(msg`Edit`),
        photo: i18n._(msg`Photo`),
      },
      styles: i18n._(msg`Styles`),
      colors: i18n._(msg`Palettes`),
      standard: i18n._(msg`Standard`),
      compact: i18n._(msg`Compact`),
      withIcon: i18n._(msg`With icon`),
      outline: i18n._(msg`Outline label`),
      inset: i18n._(msg`Inset label`),
      horizontal: i18n._(msg`Horizontal`),
      vertical: i18n._(msg`Vertical`),
      searches: i18n._(msg`Search fields`),
      badgeTones: [
        i18n._(msg`Ink`),
        i18n._(msg`Coral`),
        i18n._(msg`Charcoal`),
        i18n._(msg`Red`),
        i18n._(msg`Sage`),
      ],
      messages: i18n._(msg`Alerts`),
      success: i18n._(msg`Saved`),
      successText: i18n._(msg`Your changes have been saved.`),
      waitingText: i18n._(msg`Waiting for confirmation.`),
      more: i18n._(msg`Learn more`),
      less: i18n._(msg`Show less`),
      buttons: i18n._(msg`Buttons`),
      icons: i18n._(msg`Icon buttons`),
      fields: i18n._(msg`Fields`),
      selection: i18n._(msg`Selection`),
      switches: i18n._(msg`Switch`),
      segments: i18n._(msg`Segmented control`),
      tabs: i18n._(msg`Tabs`),
      badges: i18n._(msg`Badges`),
      modal: i18n._(msg`Modal panel`),
      apply: i18n._(msg`Confirm`),
      cancel: i18n._(msg`Cancel`),
      disabled: i18n._(msg`Unavailable`),
      title: i18n._(msg`Title`),
      modeLabels: [i18n._(msg`Grid`), i18n._(msg`List`), i18n._(msg`Book`)],
      options: [i18n._(msg`Text`), i18n._(msg`Image`), i18n._(msg`Sound`)],
      sizes: [i18n._(msg`Small`), i18n._(msg`Medium`), i18n._(msg`Large`)],
      views: [i18n._(msg`Day`), i18n._(msg`Week`), i18n._(msg`Month`)],
      sectionNames: [i18n._(msg`Overview`), i18n._(msg`Details`), i18n._(msg`Notes`)],
      sectionText: [
        i18n._(msg`The essentials at a glance.`),
        i18n._(msg`Additional information.`),
        i18n._(msg`Personal notes.`),
      ],
      new: i18n._(msg`New`),
      open: i18n._(msg`Edit selection`),
    }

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
        h.legend(i18n._(msg`Multiple choice`)),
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
        placeholder: numeric ? i18n._(msg`E.g. 1983`) : i18n._(msg`E.g. Les Compères`),
        ...(numeric ? { digits: 4 } : {}),
        error:
          numeric && state.value.length > 0 && state.value.length < 4
            ? { id: key + "-error", message: i18n._(msg`Enter four digits.`) }
            : undefined,
      })
    }
    const result = () =>
      h.output
        .class(samples.counter)
        .children(
          i18n._(msg`Last button pressed`),
          " · ",
          m.action || "—",
          " (",
          String(m.count),
          ")",
        )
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
            h.h1.class(samples.title).children(i18n._(msg`Guichet`)),
            h.a.attr("href", "/").children(i18n._(msg`Library`)),
          ),
        segmentedControl(h, {
          label: i18n._(msg`Language`),
          items: [
            { label: "Français", value: "fr" },
            { label: "English", value: "en" },
          ],
          value: m.locale,
          change: (value) => edit({ locale: value === "en" ? "en" : "fr", action: "" }),
        }),
        h.nav
          .class(samples.index)
          .attr("aria-label", i18n._(msg`Primitives`))
          .children(
            ...sections.map((key) =>
              h.a
                .class(samples.link)
                .attr("href", "#" + key)
                .children(t[key]),
            ),
          ),
        heading("buttons"),
        h.p(i18n._(msg`Hover, use Tab or hold a button to test its states.`)),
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
        h.p(i18n._(msg`Click a field to test focus.`)),
        ...(["outline", "inset"] as const).map((variant) =>
          h.div(
            caption(t[variant]),
            grid(
              input(variant + "-empty", variant, t.title),
              input(variant + "-filled", variant, t.title),
              input(variant + "-invalid", variant, i18n._(msg`Year`), true),
            ),
          ),
        ),
        caption(i18n._(msg`Range`)),
        row(
          input("from", "outline", i18n._(msg`From`), true),
          input("to", "outline", i18n._(msg`To`), true),
        ),
        heading("searches"),
        ...(["outline", "inline"] as const).map((variant) =>
          h.div(
            caption(variant === "outline" ? i18n._(msg`Bordered`) : i18n._(msg`Inline`)),
            grid(
              ...["empty", "filled"].map((mode) =>
                search(h, {
                  variant,
                  placeholder: i18n._(msg`Search…`),
                  clear: i18n._(msg`Clear search`),
                  ...binding((variant === "inline" ? "inline" : "outline-search") + "-" + mode),
                }),
              ),
            ),
          ),
        ),
        heading("selection"),
        checkboxes("selected"),
        h.fieldset(
          h.legend(i18n._(msg`Single choice`)),
          ...t.sizes.map((label, size) =>
            radioCard(h, "size", label, m.size === size, edit({ size })),
          ),
        ),
        caption(i18n._(msg`Options`)),
        ...t.options.map((label, i) => optionItem(h, label, m.option === i, edit({ option: i }))),
        heading("switches"),
        toggle(h, i18n._(msg`Enlarge text`), m.large, (large) => edit({ large })),
        toggle(h, i18n._(msg`Notifications`), m.enabled, (enabled) => edit({ enabled })),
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
          Badge(h, {
            label: i18n._(msg`Draft`),
            variant: "outline",
            colorPalette: "ink",
            marker: "none",
          }),
          Badge(h, {
            label: i18n._(msg`Pending`),
            variant: "dashed",
            colorPalette: "ink",
            marker: "question",
          }),
          Badge(h, {
            label: i18n._(msg`Available`),
            variant: "subtle",
            colorPalette: "sage",
            marker: "check",
          }),
          Badge(h, {
            label: i18n._(msg`Archived`),
            variant: "stamp",
            colorPalette: "red",
            marker: "none",
          }),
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
        caption(i18n._(msg`Markers`)),
        row(
          ...(["none", "single", "double", "triple", "check", "question"] as const).map((marker) =>
            Badge(h, { label: t.new, variant: "solid", colorPalette: "ink", marker }),
          ),
        ),
        heading("messages"),
        stack(
          notice(h, "success", t.success, t.successText),
          notice(h, "pending", i18n._(msg`In progress`), t.waitingText),
          notice(h, "error", i18n._(msg`Error`), i18n._(msg`Check the highlighted fields.`)),
        ),
        caption(i18n._(msg`Inline message`)),
        stack(
          inlineNotice(h, {
            variant: "info",
            title: i18n._(msg`Information`),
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
            closeLabel: i18n._(msg`Close`),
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
              i18n._(msg`Current selection`),
              " · ",
              t.options.filter((_, i) => m.selected.includes(i)).join(", ") ||
                i18n._(msg`No selection`),
            ),
        ),
      )
  }),
})
