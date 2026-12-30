import { Effect } from "effect"
import { HtmlLocator, HtmlScene } from "effect/ui/html/testing"
import { Locator } from "effect/ui/testing"
import { HtmlServer } from "effect/ui/html"
import { expect, it } from "vitest"
import { Catalogue } from "./catalogue.ts"

it("mounts both tab orientations together with separate active panels", async () => {
  const { html } = await Effect.runPromise(HtmlServer.renderToHtml(Catalogue, {}))
  expect(html.match(/role="tablist"/g)).toHaveLength(2)
  expect(html.match(/role="tabpanel"/g)).toHaveLength(2)
  expect(html).toContain('aria-orientation="vertical"')
})

it("renders independent catalogue languages and declares the document language", async () => {
  for (const [locale, heading] of [
    ["en", "Button groups"],
    ["fr", "Groupes de boutons"],
  ] as const) {
    const { html, htmlAttributes } = await Effect.runPromise(
      HtmlServer.renderToHtml(Catalogue, { locale }),
    )
    expect(htmlAttributes).toContain(`lang="${locale}"`)
    expect(html).toContain(heading)
  }
})

it("switches the component examples in both directions", async () => {
  await Effect.runPromise(
    Effect.scoped(
      Effect.gen(function* () {
        const scene = yield* HtmlScene.make(Catalogue, { locale: "fr" })
        scene
          .click(HtmlLocator.role("button", { name: "English" }))
          .expect(Locator.text("Button groups"))
          .toExist()
        scene
          .click(HtmlLocator.role("button", { name: "Français" }))
          .expect(Locator.text("Groupes de boutons"))
          .toExist()
      }),
    ),
  )
})
