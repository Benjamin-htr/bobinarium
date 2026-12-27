import { Command, UiSchema } from "effect/ui"
import { Html } from "effect/ui/html"
import { Schema } from "effect"
import { css } from "./css.ts"

const State = Schema.Literals(["checking", "online", "http", "offline"])
export const Message = UiSchema.TaggedEnum({ Check: {}, Finished: { state: State } })
export class CheckHealth extends Command.Service<CheckHealth>()("system/CheckHealth", {
  args: {},
  success: Message,
  mode: "queue",
}) {}
const label = {
  checking: "Checking…",
  online: "API online",
  http: "Server error",
  offline: "Unable to connect",
}
const stub = css.class({
  display: "flex",
  flexDirection: "column",
  alignItems: "center",
  justifyContent: "center",
  textAlign: "center",
})
const title = css.class({ fontWeight: "bold", textAlign: "center" })
const definition = Html.component({
  name: "Health",
  props: Schema.Struct({}),
  model: Schema.Struct({ state: State }),
  message: Message,
})
export const Health = definition.make({
  init: ($) => $.set({ state: "checking" }).run(CheckHealth.make({})),
  update: {
    Check: ($) => $.set({ state: "checking" }).run(CheckHealth.make({})),
    Finished: ($, { state }) => $.set({ state }),
  },
  view: definition.view((h, { state }) =>
    h.main.class("ticket").children(
      h.section
        .class("feature")
        .children(
          h.header(h.span("PERSONAL FILM LIBRARY"), h.span("No. 0001")),
          h.div.class("art").attr("aria-hidden", "true").children(),
          h.h1.class(title).children("Bobinarium"),
          h.footer(h.span("DVD  /  BLU-RAY"), h.span("PRIVATE COLLECTION")),
        ),
      h.section.class("stub", stub).children(
        h.span.class("caption").children("SERVICE STATUS"),
        h.p.attr("role", "status").class(state).children(label[state]),
        h.button
          .disabled(state === "checking")
          .on("click", Message.Check())
          .children(state === "offline" || state === "http" ? "Retry" : "Check again"),
        h.div.class("barcode").attr("aria-hidden", "true").children(),
        h.span.class("serial").children("B O B   •   0 0 0 1"),
      ),
    ),
  ),
})
