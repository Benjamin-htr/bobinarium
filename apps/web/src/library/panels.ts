import { years, button, choice, icon, sheet, toggle } from "@bobinarium/ui"
import type { Html } from "effect/ui/html"
import { works } from "./fixtures.ts"
import { fr as t } from "./fr.ts"
import { Msg, type Model } from "./model.ts"
import { clear, count, fields, select } from "./selection.ts"

type H = Html.H<Msg>
const common = { closeLabel: t.close, dismiss: Msg.Dismiss() }
const options = {
  kind: [...new Set(works.map((w) => w.kind))],
  genre: [...new Set(works.map((w) => w.genre))],
  fmt: ["DVD", "Blu-ray", "4K UHD"],
  source: [...new Set(works.flatMap((w) => w.copies.map((c) => c.source)))],
}
export function filters(h: H, m: Model) {
  const draft = m.filterDraft ?? m.filters
  const change = Msg.EditFilters
  function group(key: keyof typeof options) {
    const values = draft[key]
    return h.fieldset(
      h.legend(t.categories[key]),
      ...options[key].map((label) => {
        const checked = values.includes(label)
        return h.label(
          h.input
            .attr("type", "checkbox")
            .checked(checked)
            .on(
              "change",
              change({
                value: {
                  ...draft,
                  [key]: checked ? values.filter((v) => v !== label) : [...values, label],
                },
              }),
            ),
          label,
        )
      }),
    )
  }
  function year(key: "min" | "max", label: string) {
    return h.label(
      label,
      h.input
        .attr("inputmode", "numeric")
        .attr("maxlength", "4")
        .attr("placeholder", t[key])
        .value(draft[key])
        .on("input", ({ value }) =>
          change({ value: { ...draft, [key]: value.replace(/\D/g, "") } }),
        ),
    )
  }
  const n = m.paused ? 0 : count(m.filters)
  return sheet(h, {
    ...common,
    key: "filters",
    label: t.filters + (n ? " " + n : ""),
    trigger: [icon(h, "filter"), t.filters, n ? h.b(String(n)) : ""],
    open: m.filterDraft !== null,
    show: change({ value: m.filters }),
    content: h.div(
      group("kind"),
      group("fmt"),
      toggle(h, t.box, draft.box, (box) => change({ value: { ...draft, box } })),
      group("genre"),
      h.fieldset
        .class(years)
        .children(h.legend(t.fields.year), year("min", t.from), year("max", t.to)),
      group("source"),
      h.footer(
        button(h, t.resetDraft, change({ value: clear })),
        button(
          h,
          t.results(select(works, m.query, draft, m.sort).length),
          Msg.ApplyFilters(),
          true,
        ),
      ),
    ),
  })
}

export function sort(h: H, m: Model) {
  const draft = m.sortDraft ?? m.sort
  const label =
    m.sort.field === "title"
      ? m.sort.descending
        ? "Z → A"
        : "A → Z"
      : t.fields[m.sort.field] + (m.sort.descending ? " ↓" : " ↑")
  return sheet(h, {
    ...common,
    key: "sort",
    label: t.sort,
    trigger: [label, icon(h, "down")],
    open: m.sortDraft !== null,
    show: Msg.EditSort({ value: m.sort }),
    content: h.div(
      h.fieldset(
        h.legend(t.sort),
        ...fields.map((field) =>
          choice(
            h,
            t.fields[field],
            draft.field === field,
            Msg.EditSort({ value: { ...draft, field } }),
          ),
        ),
      ),
      h.fieldset(
        h.legend(t.order),
        ...[false, true].map((descending) =>
          choice(
            h,
            descending ? t.desc : t.asc,
            draft.descending === descending,
            Msg.EditSort({ value: { ...draft, descending } }),
          ),
        ),
      ),
      h.footer(button(h, t.cancel, Msg.Dismiss()), button(h, t.apply, Msg.ApplySort(), true)),
    ),
  })
}
export function display(h: H, m: Model) {
  const draft = m.displayDraft ?? m.preferences
  function scale(key: "density" | "size", labels: readonly string[]) {
    return h.fieldset(
      h.legend(t[key]),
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
    ...common,
    key: "display",
    label: t.profile,
    trigger: [icon(h, "profile")],
    open: m.displayDraft !== null,
    show: Msg.EditDisplay({ value: m.preferences }),
    content: h.div(
      scale("size", t.sizes),
      scale("density", t.densities),
      h.footer(button(h, t.cancel, Msg.Dismiss()), button(h, t.apply, Msg.ApplyDisplay(), true)),
    ),
  })
}
