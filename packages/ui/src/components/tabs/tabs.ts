import type { View } from "effect/ui"
import type { Html } from "effect/ui/html"
import { Tabs } from "effect/ui/kit"
import * as styles from "./tabs.styles.ts"

interface Tab<M> {
  readonly value: string
  readonly label: string
  readonly content: View.Content<M>
  readonly disabled?: boolean
}

export function tabs<M>(
  h: Html.H<M>,
  options: {
    readonly label: string
    readonly items: readonly Tab<M>[]
    readonly value: string
    readonly change: (value: string) => M
  },
) {
  return Tabs(h, {
    props: {
      value: options.value,
      activateOnFocus: true,
      tabs: options.items.map(({ value, disabled }) => ({ value, disabled: disabled ?? false })),
    },
    onEmit: { Selected: ({ value }) => options.change(value) },
    view: (p) =>
      p.root(h.div).children(
        p.list(h.div.class(styles.list).attr("aria-label", options.label)).children(
          ...options.items.map((item) =>
            p
              .tab({
                element: h.button.class(
                  styles.tab,
                  item.value === options.value ? styles.active : styles.idle,
                ),
                value: item.value,
              })
              .children(item.label),
          ),
        ),
        ...options.items.map((item) =>
          p
            .panel({ element: h.div.class(styles.panel), value: item.value })
            ?.children(item.content),
        ),
      ),
  })
}
