import type { Html } from "effect/ui/html"
import * as styles from "./selection.styles.ts"

export function checkbox<M>(h: Html.H<M>, label: string, checked: boolean, change: M) {
  return h.label(h.input.attr("type", "checkbox").checked(checked).on("change", change), label)
}

export function radioCard<M>(
  h: Html.H<M>,
  name: string,
  label: string,
  checked: boolean,
  change: M,
) {
  return h.label
    .class(styles.card, checked ? styles.selected : styles.idle)
    .children(
      h.input
        .class(styles.radio)
        .attr("type", "radio")
        .attr("name", name)
        .value(label)
        .checked(checked)
        .on("change", change),
      label,
    )
}

export function segmentedControl<M>(
  h: Html.H<M>,
  options: {
    readonly label: string
    readonly value: string
    readonly items: readonly { readonly value: string; readonly label: string }[]
    readonly change: (value: string) => M
  },
) {
  return h.div
    .attr("role", "group")
    .attr("aria-label", options.label)
    .class(styles.segments)
    .children(
      ...options.items.map((item) =>
        h.button
          .attr("type", "button")
          .class(styles.segment, item.value === options.value ? styles.active : "")
          .attr("aria-pressed", item.value === options.value ? "true" : "false")
          .on("click", options.change(item.value))
          .children(item.label),
      ),
    )
}
