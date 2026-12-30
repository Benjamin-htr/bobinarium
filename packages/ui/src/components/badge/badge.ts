import { classes, type Xcss } from "../../styling/css.ts"
import type { Html } from "effect/ui/html"
import * as styles from "./badge.styles.ts"
interface BadgeStyle {
  readonly xcss?: Xcss
  readonly label: string
  readonly colorPalette: keyof typeof styles.palettes
  readonly marker: keyof typeof styles.markers
  readonly variant: keyof typeof styles.variants
}
export function Badge<M>(h: Html.H<M>, style: BadgeStyle) {
  return h.span
    .class(
      classes(
        styles.root,
        styles.palettes[style.colorPalette],
        styles.variants[style.variant],
        styles.markers[style.marker],
        style.xcss,
      ),
    )
    .children(style.label)
}
export function formatBadge<M>(h: Html.H<M>, label: string) {
  const blue = label === "Blu-ray"
  const uhd = label === "4K UHD"
  return Badge(h, {
    label,
    variant: "solid",
    colorPalette: uhd ? "charcoal" : blue ? "coral" : "ink",
    marker: uhd ? "triple" : blue ? "double" : "single",
  })
}
