import { classes, type Xcss } from "../../styling/css.ts"
import type { Html } from "effect/ui/html"
import * as styles from "./button.styles.ts"
import type { View } from "effect/ui"
import { icon } from "../icon/icon.ts"

type ButtonOptions = {
  readonly tone?: keyof typeof styles.tones
  readonly variant?: keyof typeof styles.variants
  readonly size?: keyof typeof styles.sizes
  readonly xcss?: Xcss
  readonly disabled?: boolean
  readonly icon?: Parameters<typeof icon>[1]
}

export function button<M>(h: Html.H<M>, label: string, message: M, props: ButtonOptions = {}) {
  const tone = props.tone ?? "paper"
  return h.span
    .class(
      props.disabled ? styles.disabled : styles.press,
      tone === "paper" ? styles.secondaryHost : styles.primaryHost,
    )
    .children(
      h.button
        .attr("type", "button")
        .disabled(props.disabled ?? false)
        .class(
          classes(
            styles.action,
            styles.tones[tone],
            styles.sizes[props.size ?? "standard"],
            props.variant
              ? styles.variants[props.variant]
              : tone === "paper"
                ? styles.dashed
                : undefined,
            props.xcss,
          ),
        )
        .on("click", message)
        .children(props.icon ? icon(h, props.icon) : undefined, label),
    )
}

export function iconButton<M>(
  h: Html.H<M>,
  label: string,
  glyph: Parameters<typeof icon>[1],
  message: M,
  options: Omit<ButtonOptions, "icon" | "size" | "variant"> = {},
) {
  return h.span.class(options.disabled ? styles.disabled : styles.press).children(
    h.button
      .attr("type", "button")
      .attr("aria-label", label)
      .attr("title", label)
      .disabled(options.disabled ?? false)
      .class(
        classes(styles.action, styles.tones[options.tone ?? "ink"], styles.square, options.xcss),
      )
      .on("click", message)
      .children(icon(h, glyph)),
  )
}

export function buttonGroup<M>(
  h: Html.H<M>,
  options: {
    readonly label: string
    readonly variant: keyof typeof styles.groups
    readonly xcss?: Xcss
  },
  ...buttons: readonly View.Content<M>[]
) {
  return h.div
    .class(classes(styles.group, styles.groups[options.variant], options.xcss))
    .attr("role", "group")
    .attr("aria-label", options.label)
    .children(...buttons)
}
export function choice<M>(h: Html.H<M>, label: string, active: boolean, message: M) {
  return h.button
    .attr("aria-pressed", active ? "true" : "false")
    .on("click", message)
    .children(label)
}
