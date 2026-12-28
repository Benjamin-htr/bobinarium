import type { Html } from "effect/ui/html"
import * as styles from "./icon.styles.ts"
export function icon<M>(h: Html.H<M>, name: keyof typeof styles.glyphs, className = "") {
  return h.span
    .class("icon", styles.icon, styles.glyphs[name], className)
    .attr("aria-hidden", "true")
    .children()
}
