import type { Html } from "effect/ui/html"
import * as styles from "./notice.styles.ts"

const marks = { success: "✓", pending: "◷", error: "!" }
export function notice<M>(h: Html.H<M>, kind: keyof typeof marks, title: string, detail: string) {
  return h.div
    .class(styles.root, styles.tones[kind])
    .children(
      h.span.class(styles.mark).attr("aria-hidden", "true").children(marks[kind]),
      h.div(h.strong(title), h.p.class(styles.detail).children(detail)),
    )
}
