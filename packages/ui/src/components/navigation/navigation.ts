import type { Html } from "effect/ui/html"
import { icon } from "../icon/icon.ts"
import { addButton, type AddLabels } from "../add-button/add-button.ts"
import type { Panel } from "../sheet/sheet.ts"
import * as styles from "./navigation.styles.ts"
export function navigation<M>(
  h: Html.H<M>,
  labels: AddLabels & {
    readonly nav: string
    readonly collection: string
    readonly explore: string
  },
  panel: Pick<Panel<M>, "open" | "show" | "dismiss">,
) {
  return h.nav
    .class("navigation", styles.navigation)
    .attr("aria-label", labels.nav)
    .children(
      h.span
        .class(styles.current)
        .attr("aria-current", "page")
        .children(icon(h, "library"), labels.collection),
      addButton(h, labels, { ...panel, key: "add" }),
      h.button.disabled(true).children(icon(h, "explore"), labels.explore),
    )
}
