import { classes } from "../../styling/css.ts"
import type { Html } from "effect/ui/html"
import * as styles from "./notice.styles.ts"

const marks = { success: "✓", pending: "◷", error: "!" }
export function notice<M>(h: Html.H<M>, kind: keyof typeof marks, title: string, detail: string) {
  return h.div
    .class(classes(styles.root, styles.tones[kind]))
    .children(
      h.span.class(styles.mark).attr("aria-hidden", "true").children(marks[kind]),
      h.div(h.strong(title), h.p.class(styles.detail).children(detail)),
    )
}
export function inlineNotice<M>(
  h: Html.H<M>,
  options: {
    readonly variant: "info" | "success"
    readonly title: string
    readonly detail: string
    readonly action: string
    readonly onClick: M
  },
) {
  return h.div
    .class(
      classes(
        styles.root,
        styles.inline,
        styles.tones[options.variant === "info" ? "pending" : "success"],
      ),
    )
    .children(
      h.strong(options.title),
      options.detail,
      h.button
        .attr("type", "button")
        .class(styles.action)
        .on("click", options.onClick)
        .children(options.action),
    )
}
