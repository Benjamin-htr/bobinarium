import type { Html } from "effect/ui/html"
import * as styles from "./logo.styles.ts"
export function logo<M>(h: Html.H<M>) {
  return h.span.class(styles.brand).attr("role", "img").attr("aria-label", "Bobinarium").children()
}
