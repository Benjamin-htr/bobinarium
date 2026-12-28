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
