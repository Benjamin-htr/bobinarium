import type { Html } from "effect/ui/html"
import * as styles from "./button.styles.ts"
export function button<M>(h: Html.H<M>, label: string, message: M, solid = false) {
  return h.span.class(styles.press, solid ? styles.primaryHost : styles.secondaryHost).children(
    h.button
      .class(solid ? styles.primary : styles.secondary, styles.action)
      .on("click", message)
      .children(label),
  )
}
export function choice<M>(h: Html.H<M>, label: string, active: boolean, message: M) {
  return h.button
    .attr("aria-pressed", active ? "true" : "false")
    .on("click", message)
    .children(label)
}
