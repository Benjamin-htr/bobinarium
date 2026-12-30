import { Effect, Layer } from "effect"
import { BrowserHost } from "effect/ui/html"
import { detect } from "./i18n/locale.ts"
import { Catalogue } from "./catalogue.ts"

BrowserHost.mount(Catalogue, { locale: detect(navigator.languages) }, document.body).pipe(
  Layer.launch,
  Effect.runFork,
)
