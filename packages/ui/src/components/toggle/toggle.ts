import type { Html } from "effect/ui/html"
import { Switch } from "effect/ui/kit"
import * as styles from "./toggle.styles.ts"
export function toggle<M>(
  h: Html.H<M>,
  label: string,
  checked: boolean,
  onToggle: (value: boolean) => M,
) {
  return Switch(h, {
    props: { checked },
    onToggle: ({ checked }) => onToggle(checked),
    view: (p) =>
      p.root(h.button.class(styles.toggle)).children(p.thumb(h.span.class(styles.thumb)), label),
  })
}
