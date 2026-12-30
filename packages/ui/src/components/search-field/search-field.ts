import { classes, type Xcss } from "../../styling/css.ts"
import type { Html } from "effect/ui/html"
import { frame } from "../field/field.styles.ts"
import { icon } from "../icon/icon.ts"
import * as styles from "./search-field.styles.ts"
export function search<M>(
  h: Html.H<M>,
  options: {
    readonly variant?: keyof typeof styles.variants
    readonly xcss?: Xcss
    readonly value: string
    readonly placeholder: string
    readonly clear: string
    readonly scan?: string
    readonly change: (text: string) => M
  },
) {
  return h.div
    .class(
      classes(
        frame,
        styles.root,
        styles.variants[options.variant ?? "outline"],
        !options.scan && !options.value && styles.full,
        options.xcss,
      ),
    )
    .children(
      icon(h, "search", styles.leading),
      h.input
        .class(classes(styles.input, options.variant === "inline" && styles.inlineInput))
        .attr("type", "search")
        .attr("placeholder", options.placeholder)
        .attr("aria-label", options.placeholder)
        .value(options.value)
        .on("input", ({ value }) => options.change(value)),
      options.value
        ? h.button
            .class(styles.action)
            .attr("aria-label", options.clear)
            .on("click", options.change(""))
            .children(icon(h, "close"))
        : options.scan
          ? h.button
              .class(styles.action)
              .disabled(true)
              .attr("aria-label", options.scan)
              .children(icon(h, "scan"))
          : undefined,
    )
}
