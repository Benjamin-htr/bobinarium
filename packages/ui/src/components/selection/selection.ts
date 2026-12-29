import { icon } from "../icon/icon.ts"
import { classes, type Xcss } from "../../styling/css.ts"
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
    .class(classes(styles.card, checked ? styles.selected : styles.idle))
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
    readonly orientation?: "horizontal" | "vertical"
    readonly xcss?: Xcss
    readonly items: readonly {
      readonly value: string
      readonly label: string
      readonly icon?: Parameters<typeof icon>[1]
    }[]
    readonly change: (value: string) => M
  },
) {
  return h.div
    .attr("role", "group")
    .attr("aria-label", options.label)
    .class(
      classes(styles.segments, options.orientation === "vertical" && styles.vertical, options.xcss),
    )
    .children(
      ...options.items.map((item) =>
        h.button
          .attr("type", "button")
          .class(classes(styles.segment, item.value === options.value && styles.active))
          .attr("aria-label", item.label)
          .attr("aria-pressed", item.value === options.value ? "true" : "false")
          .on("click", options.change(item.value))
          .children(item.icon ? icon(h, item.icon) : item.label),
      ),
    )
}
export function optionItem<M>(h: Html.H<M>, label: string, selected: boolean, message: M) {
  return h.button
    .attr("type", "button")
    .attr("aria-pressed", selected ? "true" : "false")
    .class(classes(styles.option, selected && styles.checked))
    .on("click", message)
    .children(label)
}
