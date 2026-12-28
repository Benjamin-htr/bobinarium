import type { Html } from "effect/ui/html"
import type { View } from "effect/ui"
import { icon } from "../icon/icon.ts"
import * as styles from "./toolbar.styles.ts"
export function toolbar<M>(
  h: Html.H<M>,
  labels: { readonly grid: string; readonly list: string; readonly book: string },
  ...actions: readonly View.Content<M>[]
) {
  return h.div.class(styles.toolbar).children(
    ...actions,
    h.div.class(styles.modes).children(
      ...(["grid", "list", "book"] as const).map((mode) =>
        h.button
          .disabled(true)
          .attr("aria-label", labels[mode])
          .attr("aria-pressed", mode === "grid" ? "true" : "false")
          .children(icon(h, mode)),
      ),
    ),
  )
}
