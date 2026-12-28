import { Command, UiSchema } from "effect/ui"
import { Html } from "effect/ui/html"
import { Schema } from "effect"
import * as ticket from "./ticket.ts"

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
    h.main.class(ticket.ticket).children(
      h.section
        .class(ticket.feature)
        .children(
          h.header
            .class(ticket.header)
            .children(h.span("PERSONAL FILM LIBRARY"), h.span("No. 0001")),
          h.div.class(ticket.art).attr("aria-hidden", "true").children(),
          h.h1.class(ticket.h1).children("Bobinarium"),
          h.footer
            .class(ticket.footer)
            .children(h.span("DVD  /  BLU-RAY"), h.span("PRIVATE COLLECTION")),
        ),
      h.section.class(ticket.stub).children(
        h.span.class(ticket.caption).children("SERVICE STATUS"),
        h.p
          .attr("role", "status")
          .class(
            ticket.p,
            state === "online" ? ticket.online : state === "checking" ? ticket.checking : state,
          )
          .children(label[state]),
        h.button
          .class(ticket.button)
          .disabled(state === "checking")
          .on("click", Message.Check())
          .children(state === "offline" || state === "http" ? "Retry" : "Check again"),
        h.div.class(ticket.barcode).attr("aria-hidden", "true").children(),
        h.span.class(ticket.serial).children("B O B   •   0 0 0 1"),
      ),
    ),
  ),
})
