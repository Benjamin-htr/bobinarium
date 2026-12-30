import type { Html } from "effect/ui/html"
import { icon } from "../icon/icon.ts"
import { Badge, formatBadge } from "../badge/badge.ts"
import * as styles from "./media-card.styles.ts"
export interface Card {
  readonly title: string
  readonly year: number
  readonly poster: string | undefined
  readonly wrap: boolean
  readonly provenance?: string | undefined
  readonly format: string
  readonly missing: string
  readonly box: string | undefined
}
export function card<M>(h: Html.H<M>, item: Card) {
  return h.article
    .key(item.title + "-" + item.year)
    .class(styles.card)
    .children(
      h.div
        .class(styles.sleeve, !item.box && item.format === "Blu-ray" ? styles.blue : styles.dark)
        .children(
          h.div.class("cover", styles.cover).children(
            h.span
              .class(styles.missing)
              .attr("aria-hidden", item.poster ? "true" : "false")
              .children(icon(h, "empty"), item.missing),
            item.poster
              ? h.img
                  .key(item.poster)
                  .attr("alt", "")
                  .attr("referrerpolicy", "no-referrer")
                  .attr("loading", "lazy")
                  .class(item.wrap ? styles.wrap : styles.poster)
                  .attr("src", item.poster)
              : undefined,
            item.box
              ? h.span.class(styles.boxLabel).children(
                  Badge(h, {
                    label: item.box,
                    variant: "outline",
                    colorPalette: "ink",
                    marker: "single",
                  }),
                )
              : item.provenance
                ? h.span.class(styles.boxLabel).children(
                    Badge(h, {
                      label: item.provenance,
                      variant: "stamp",
                      colorPalette: "red",
                      marker: "none",
                    }),
                  )
                : undefined,
          ),
        ),
      h.h3.class(styles.title).children(item.title),
      h.div.class(styles.metadata).children(String(item.year), formatBadge(h, item.format)),
    )
}
