import { msg } from "@lingui/core/macro"
import { checkbox, field, button, choice, icon, sheet, toggle } from "@bobinarium/ui"
import type { Html } from "effect/ui/html"
import { works } from "./fixtures.ts"
import { translatorFor } from "./translator.ts"
import { Msg, activeLocale, type Model } from "./model.ts"
import { clear, count, fields, select } from "./selection.ts"

type H = Html.H<Msg>

const options = {
  kind: [...new Set(works.map((w) => w.kind))],
  genre: [...new Set(works.map((w) => w.genre))],
  fmt: ["DVD", "Blu-ray", "4K UHD"],
  source: [...new Set(works.flatMap((w) => w.copies.map((c) => c.source)))],
}
// Match original fixture values only within their own category.
const names = {
  kind: new Map([
    ["Films", msg`Movies`],
    ["Séries", msg`Series`],
  ]),
  genre: new Map([
    ["Animation", msg`Animation`],
    ["Aventure", msg`Adventure`],
    ["Comédie", msg`Comedy`],
    ["Documentaire", msg`Documentary`],
    ["Drame", msg`Drama`],
    ["Policier", msg`Crime`],
    ["Science-fiction", msg`Science fiction`],
  ]),
  source: new Map([
    ["Cadeau", msg`Gift`],
    ["Magasin", msg`Store`],
    ["Vide-grenier", msg`Flea market`],
  ]),
}
export function filters(h: H, m: Model) {
  const i18n = translatorFor(activeLocale(m))
  const draft = m.filterDraft ?? m.filters
  const categories = {
    kind: i18n._(msg`Type`),
    genre: i18n._(msg`Genre`),
    fmt: i18n._(msg`Format`),
    source: i18n._(msg`Source`),
  }
  const change = Msg.EditFilters
  function group(key: keyof typeof options) {
    const values = draft[key]
    return h.fieldset(
      h.legend(categories[key]),
      ...options[key].map((label) => {
        const checked = values.includes(label)
        const message = key === "fmt" ? undefined : names[key].get(label)
        return checkbox(
          h,
          message ? i18n._(message) : label,
          checked,
          change({
            value: {
              ...draft,
              [key]: checked ? values.filter((v) => v !== label) : [...values, label],
            },
          }),
        )
      }),
    )
  }
  function year(key: "min" | "max", label: string) {
    return field(h, {
      label,
      placeholder: key === "min" ? i18n._(msg`Min.`) : i18n._(msg`Max.`),
      digits: 4,
      value: draft[key],
      change: (value) => change({ value: { ...draft, [key]: value } }),
    })
  }
  const total = select(works, m.query, draft, m.sort, activeLocale(m)).length

  const n = m.paused ? 0 : count(m.filters)
  return sheet(h, {
    closeLabel: i18n._(msg`Close`),
    dismiss: Msg.Dismiss(),
    key: "filters",
    label: i18n._(msg`Filters`) + (n ? " " + n : ""),
    trigger: [icon(h, "filter"), i18n._(msg`Filters`), n ? h.b(String(n)) : ""],
    open: m.filterDraft !== null,
    show: change({ value: m.filters }),
    content: h.div(
      group("kind"),
      group("fmt"),
      toggle(h, i18n._(msg`Box sets only`), draft.box, (box) =>
        change({ value: { ...draft, box } }),
      ),
      group("genre"),
      h.fieldset(
        h.legend(i18n._(msg`Release year`)),
        year("min", i18n._(msg`From`)),
        year("max", i18n._(msg`To`)),
      ),
      group("source"),
      h.footer(
        button(h, i18n._(msg`Reset`), change({ value: clear })),
        button(
          h,
          i18n._({
            ...msg`{total, plural, =0 {View # results} one {View # result} other {View # results}}`,
            values: { total },
          }),
          Msg.ApplyFilters(),
          {
            tone: "ink",
          },
        ),
      ),
    ),
  })
}

export function sort(h: H, m: Model) {
  const i18n = translatorFor(activeLocale(m))
  const draft = m.sortDraft ?? m.sort
  const labels = {
    title: i18n._(msg`Title`),
    year: i18n._(msg`Release year`),
    added: i18n._(msg`Date added`),
    duration: i18n._(msg`Duration`),
  }
  const label =
    m.sort.field === "title"
      ? m.sort.descending
        ? "Z → A"
        : "A → Z"
      : labels[m.sort.field] + (m.sort.descending ? " ↓" : " ↑")
  return sheet(h, {
    closeLabel: i18n._(msg`Close`),
    dismiss: Msg.Dismiss(),
    key: "sort",
    label: i18n._(msg`Sort`),
    trigger: [label, icon(h, "down")],
    open: m.sortDraft !== null,
    show: Msg.EditSort({ value: m.sort }),
    content: h.div(
      h.fieldset(
        h.legend(i18n._(msg`Sort`)),
        ...fields.map((field) =>
          choice(
            h,
            labels[field],
            draft.field === field,
            Msg.EditSort({ value: { ...draft, field } }),
          ),
        ),
      ),
      h.fieldset(
        h.legend(i18n._(msg`Sort order`)),
        ...[false, true].map((descending) =>
          choice(
            h,
            descending ? i18n._(msg`Descending`) : i18n._(msg`Ascending`),
            draft.descending === descending,
            Msg.EditSort({ value: { ...draft, descending } }),
          ),
        ),
      ),
      h.footer(
        button(h, i18n._(msg`Cancel`), Msg.Dismiss()),
        button(h, i18n._(msg`Apply`), Msg.ApplySort(), { tone: "ink" }),
      ),
    ),
  })
}
export function display(h: H, m: Model) {
  const i18n = translatorFor(activeLocale(m))
  const draft = m.displayDraft ?? m.preferences
  function scale(key: "density" | "size", labels: readonly string[]) {
    return h.fieldset(
      h.legend(key === "density" ? i18n._(msg`Grid density`) : i18n._(msg`Text size`)),
      ...([0, 1, 2] as const).map((index) =>
        choice(
          h,
          labels[index] ?? "",
          draft[key] === index,
          Msg.EditDisplay({ value: { ...draft, [key]: index } }),
        ),
      ),
    )
  }
  return sheet(h, {
    closeLabel: i18n._(msg`Close`),
    dismiss: Msg.Dismiss(),
    key: "display",
    label: i18n._(msg`Display preferences`),
    trigger: [icon(h, "profile")],
    open: m.displayDraft !== null,
    show: Msg.EditDisplay({ value: m.preferences }),
    content: h.div(
      scale("size", [i18n._(msg`Standard`), i18n._(msg`Large`), i18n._(msg`Extra large`)]),
      scale("density", [i18n._(msg`Compact`), i18n._(msg`Standard`), i18n._(msg`Spacious`)]),
      h.fieldset(
        h.legend(i18n._(msg`Language`)),
        ...(["auto", "fr", "en"] as const).map((language) =>
          choice(
            h,
            language === "auto"
              ? i18n._(msg`Automatic`)
              : language === "fr"
                ? "Français"
                : "English",
            draft.language === language,
            Msg.EditDisplay({ value: { ...draft, language } }),
          ),
        ),
      ),
      h.footer(
        button(h, i18n._(msg`Cancel`), Msg.Dismiss()),
        button(h, i18n._(msg`Apply`), Msg.ApplyDisplay(), { tone: "ink" }),
      ),
    ),
  })
}
