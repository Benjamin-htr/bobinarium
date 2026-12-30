import { Effect, Layer } from "effect"
import { BrowserHost } from "effect/ui/html"
import { Msg, SavePreferences } from "./model.ts"
import { detect } from "../i18n/locale.ts"
import { read, save } from "./preferences.ts"
import { Library } from "./view.ts"

const live = SavePreferences.toLayer(
  Effect.succeed((preferences) =>
    Effect.sync(() => {
      save(preferences)
      return Msg.Saved()
    }),
  ),
)
BrowserHost.mount(
  Library,
  { ...read(), detected: detect(navigator.languages) },
  document.body,
).pipe(Layer.provide(live), Layer.launch, Effect.runFork)
