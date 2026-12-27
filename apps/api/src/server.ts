import { createServer } from "node:http"
import { NodeHttpServer } from "@effect/platform-node"
import { Effect, Layer } from "effect"
import { HttpRouter } from "effect/http"
import { HttpApiBuilder } from "effect/http-api"
import { api } from "./api.ts"

const handlers = HttpApiBuilder.group(api, "system", (group) =>
  group.handle("health", () => Effect.succeed({ status: "ok" as const })),
)
const routes = HttpApiBuilder.layer(api).pipe(Layer.provide(handlers))

export const server = (port: number) =>
  HttpRouter.serve(routes).pipe(
    Layer.provideMerge(NodeHttpServer.layer(createServer, { host: "127.0.0.1", port })),
  )
