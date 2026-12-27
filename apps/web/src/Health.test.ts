import { Component } from "effect/ui"
import { HtmlLocator, HtmlPlay, HtmlScene } from "effect/ui/html/testing"
import { Story, TestHost } from "effect/ui/testing"
import { assert, it } from "@effect/vitest"
import { Effect } from "effect"
import { Health, CheckHealth, Message } from "./Health.ts"

const status = HtmlLocator.role("status")

it.effect("Story tracks the first server response", () =>
  Effect.gen(function* () {
    const story = yield* Story.make(Health, {})
    assert.strictEqual(story.model.state, "checking")
    story.resolve(CheckHealth, Message.Finished({ state: "http" }))
    assert.strictEqual(story.model.state, "http")
  }),
)
it.effect("Scene retries a failed connection", () =>
  Effect.gen(function* () {
    const scene = yield* HtmlScene.make(Health, {})
    scene
      .expect(status)
      .toHaveText("Checking…")
      .resolve(CheckHealth, Message.Finished({ state: "offline" }))
      .expect(status)
      .toHaveText("Unable to connect")
      .click("Retry")
      .expectExact(CheckHealth)
      .resolve(CheckHealth, Message.Finished({ state: "online" }))
      .expect(status)
      .toHaveText("API online")
  }),
)
it.effect("Play runs a check on mount and on request", () =>
  Effect.gen(function* () {
    let calls = 0
    const app = Health.pipe(
      Component.provide(
        CheckHealth.toLayer(
          Effect.succeed(() =>
            Effect.sync(() => Message.Finished({ state: ++calls === 1 ? "online" : "http" })),
          ),
        ),
      ),
    )
    const play = yield* HtmlPlay.make(app, {})
    yield* play.expect(status).toHaveText("API online")
    yield* play.click("Check again")
    yield* play.expect(status).toHaveText("Server error")
  }).pipe(Effect.provide(TestHost.layer())),
)
