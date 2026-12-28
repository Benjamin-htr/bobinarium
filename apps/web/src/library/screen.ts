import { Effect, Layer } from "effect"
import { BrowserHost } from "effect/ui/html"
import { Msg, Save } from "./model.ts"
import { read, save } from "./preferences.ts"
import { Library } from "./view.ts"

const live = Save.toLayer(
  Effect.succeed((preferences) =>
    Effect.sync(() => {
      save(preferences)
      return Msg.Saved()
    }),
  ),
)
BrowserHost.mount(Library, read(), document.body).pipe(
  Layer.provide(live),
  Layer.launch,
  Effect.runFork,
)
