import type { Html } from "effect/ui/html"
import { icon } from "../icon/icon.ts"
import { sheet, type Panel } from "../sheet/sheet.ts"
import * as styles from "./navigation.styles.ts"
const methods = ["/art/barcode.svg", "/art/jacket.svg", "/art/catalogue.svg", "/art/manual.svg"]
export function navigation<M>(
  h: Html.H<M>,
  labels: {
    readonly nav: string
    readonly collection: string
    readonly add: string
    readonly close: string
    readonly methods: readonly string[]
    readonly preview: string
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
      sheet(h, {
        ...panel,
        key: "add",
        label: labels.add,
        closeLabel: labels.close,
        hostClass: styles.addHost,
        triggerClass: styles.add,
        trigger: [
          h.span
            .attr("aria-hidden", "true")
            .children(
              h.svg
                .attr("width", "21")
                .attr("height", "21")
                .attr("viewBox", "0 0 24 24")
                .children(
                  h.path
                    .attr("d", "M12 3v18M3 12h18")
                    .attr("stroke", "currentColor")
                    .attr("stroke-width", "2"),
                ),
            ),
          labels.add,
        ],
        content: h.div(
          h.p(labels.preview),
          h.div
            .class(styles.methods)
            .children(
              ...methods.map((src, i) =>
                h.button
                  .disabled(true)
                  .children(h.img.attr("alt", "").attr("src", src), labels.methods[i]),
              ),
            ),
        ),
      }),
      h.button.disabled(true).children(icon(h, "explore"), labels.explore),
    )
}
