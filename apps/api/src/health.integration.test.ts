import { createClient, TypedStatusError } from "@bobinarium/api-client"
import { it, expect } from "@effect/vitest"
import { Effect } from "effect"
import { HttpServer } from "effect/http"
import { server } from "./server.ts"

it.live("reads the real HTTP response through the generated client", () =>
  HttpServer.addressFormattedWith((origin) =>
    Effect.promise(async () => {
      expect(await createClient(origin).get("/health")).toEqual({ status: "ok" })
    }),
  ).pipe(Effect.provide(server(0))),
)

it("distinguishes an HTTP failure from a network failure", async () => {
  const origin = "http://localhost"
  const failed = createClient(origin, async () =>
    Response.json({ error: "unavailable" }, { status: 503 }),
  )
  await expect(failed.get("/health")).rejects.toBeInstanceOf(TypedStatusError)
  const offline = createClient(origin, async () => {
    throw new TypeError("offline")
  })
  await expect(offline.get("/health")).rejects.toThrow("offline")
})
