import type { Html } from "effect/ui/html"
import type { View } from "effect/ui"
import { icon } from "../icon/icon.ts"
import * as layout from "../../layout.ts"
import * as styles from "./masthead.styles.ts"
export function masthead<M>(
  h: Html.H<M>,
  title: string,
  total: string,
  preferences: View.Content<M>,
) {
  return h.header
    .class(styles.mast)
    .children(
      h.div
        .class(styles.row, layout.container)
        .children(
          h.h1.class(styles.title).children(title, icon(h, "down")),
          h.span.class(styles.total).attr("role", "status").children(total),
          preferences,
        ),
    )
}
