import { Effect, Layer } from "effect"
import { BrowserHost } from "effect/ui/html"
import { Catalogue } from "./catalogue.ts"

BrowserHost.mount(Catalogue, {}, document.body).pipe(Layer.launch, Effect.runFork)
