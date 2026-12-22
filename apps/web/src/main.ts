import "yumcss:css"
import "./ticket.css"
import { createClient, TypedStatusError } from "@bobinarium/api-client"
import { tokens } from "@bobinarium/design/tokens"
import { BrowserHost } from "effect/ui/html"
import { Effect, Layer } from "effect"
import { CheckHealth, Health, Message } from "./Health.ts"

const client = createClient(location.origin)
const live = CheckHealth.toLayer(
  Effect.succeed(() =>
    Effect.tryPromise({
      try: () => client.get("/health"),
      catch: (error) =>
        error instanceof TypedStatusError ? ("http" as const) : ("offline" as const),
    }).pipe(
      Effect.match({
        onSuccess: ({ status }) => Message.Finished({ state: status === "ok" ? "online" : "http" }),
        onFailure: (state) => Message.Finished({ state }),
      }),
    ),
  ),
)
for (const [key, value] of Object.entries(tokens))
  document.body.style.setProperty("--" + key, typeof value === "number" ? value + "px" : value)
BrowserHost.mount(Health, {}, document.body).pipe(Layer.provide(live), Layer.launch, Effect.runFork)
