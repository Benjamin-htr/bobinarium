import { Effect } from "effect"
import { HtmlServer } from "effect/ui/html"
import { expect, it } from "vitest"
import { Catalogue } from "./catalogue.ts"

it("mounts both tab orientations together with separate active panels", async () => {
  const { html } = await Effect.runPromise(HtmlServer.renderToHtml(Catalogue, {}))
  expect(html.match(/role="tablist"/g)).toHaveLength(2)
  expect(html.match(/role="tabpanel"/g)).toHaveLength(2)
  expect(html).toContain('aria-orientation="vertical"')
})
