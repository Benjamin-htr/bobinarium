import type { Html } from "effect/ui/html"
import * as styles from "./field.styles.ts"

type Field<M> = {
  readonly label: string
  readonly placeholder: string
  readonly value: string
  readonly change: (value: string) => M
  readonly digits?: number
}

export function field<M>(h: Html.H<M>, options: Field<M>) {
  const input = h.input
    .attr("type", "text")
    .class(styles.frame, styles.input)
    .attr("placeholder", options.placeholder)
    .value(options.value)
  const control =
    options.digits === undefined
      ? input
      : input.attr("inputmode", "numeric").attr("maxlength", String(options.digits))
  return h.label.class(styles.field).children(
    h.b
      .class(styles.caption)
      .children(h.span.class(styles.punch).attr("aria-hidden", "true").children(), options.label),
    control.on("input", ({ value }) =>
      options.change(
        options.digits === undefined ? value : value.replace(/\D/g, "").slice(0, options.digits),
      ),
    ),
  )
}
