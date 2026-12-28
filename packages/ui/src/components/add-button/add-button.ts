import type { Html } from "effect/ui/html"
import { press } from "../button/button.styles.ts"
import { sheet, type Panel } from "../sheet/sheet.ts"
import * as styles from "./add-button.styles.ts"
const methods = ["/art/barcode.svg", "/art/jacket.svg", "/art/catalogue.svg", "/art/manual.svg"]
export interface AddLabels {
  readonly add: string
  readonly close: string
  readonly methods: readonly string[]
  readonly preview: string
}
export function addButton<M>(
  h: Html.H<M>,
  labels: AddLabels,
  panel: Pick<Panel<M>, "key" | "open" | "show" | "dismiss">,
) {
  return sheet(h, {
    ...panel,
    label: labels.add,
    closeLabel: labels.close,
    hostClass: styles.addHost + " " + press,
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
                .attr("stroke-width", "1.85")
                .attr("stroke-linecap", "round"),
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
  })
}
