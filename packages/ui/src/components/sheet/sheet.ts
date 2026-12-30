import type { Html } from "effect/ui/html"
import type { View } from "effect/ui"
import { icon } from "../icon/icon.ts"
import { Drawer } from "effect/ui/kit"
import * as styles from "./sheet.styles.ts"
export interface Panel<M> {
  readonly key: string
  readonly label: string
  readonly closeLabel: string
  readonly hostClass?: string
  readonly triggerClass?: string
  readonly trigger: readonly (string | View.Content<M>)[]
  readonly open: boolean
  readonly show: M
  readonly dismiss: M
  readonly content: View.Content<M>
}
export function sheet<M>(h: Html.H<M>, panel: Panel<M>) {
  return Drawer(h, {
    key: panel.key,
    props: { open: panel.open, swipeDirection: "down" },
    onEmit: {
      RequestedOpen: () => panel.show,
      RequestedClose: () => panel.dismiss,
      Settled: () => undefined,
      Snapped: () => undefined,
    },
    view: (p) =>
      h.div.class(panel.hostClass ?? "sheet-host").children(
        p
          .trigger(h.button.class(panel.triggerClass ?? styles.trigger))
          .attr("aria-label", panel.label)
          .children(...panel.trigger),
        p
          .portal(h.div)
          ?.children(
            p.backdrop(h.div.class(styles.shade)),
            p
              .viewport(h.div.class(styles.viewport))
              .children(
                p
                  .popup(h.div.class(styles.sheet))
                  .children(
                    h.header(
                      p.title(h.h2).children(panel.label),
                      p
                        .close(h.button)
                        .attr("aria-label", panel.closeLabel)
                        .children(icon(h, "close")),
                    ),
                    p.content(h.div.class(styles.sheetBody)).children(panel.content),
                  ),
              ),
          ),
      ),
  })
}
