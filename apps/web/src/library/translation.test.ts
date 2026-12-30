import { it } from "@effect/vitest"
import { Effect, Layer } from "effect"
import { HtmlServer } from "effect/ui/html"
import { HtmlLocator, HtmlScene, HtmlPlay } from "effect/ui/html/testing"
import { Locator, Story, TestHost } from "effect/ui/testing"
import { expect } from "vitest"
import { Library } from "./view.ts"
import { activeLocale, defaults, Msg, SavePreferences } from "./model.ts"
import { clear } from "./selection.ts"

const saveLayer = SavePreferences.toLayer(Effect.succeed(() => Effect.succeed(Msg.Saved())))

it.effect(
  "only switches on confirmation and keeps the query, filters and sort across languages",
  () =>
    Effect.gen(function* () {
      const story = yield* Story.make(Library, { ...defaults, detected: "fr" })
      const filters = { ...clear, genre: ["Comédie"] }
      const sort = { field: "year", descending: true } as const
      const english = { ...defaults, language: "en" } as const
      story
        .send(Msg.Search({ query: "Knock" }))
        .send(Msg.EditFilters({ value: filters }))
        .send(Msg.ApplyFilters())
        .send(Msg.EditSort({ value: sort }))
        .send(Msg.ApplySort())
      story.send(Msg.Pause()).send(Msg.EditDisplay({ value: english }))

      expect(activeLocale(story.model)).toBe("fr")
      story
        .send(Msg.ApplyDisplay())
        .expectExact(SavePreferences.make(english))
        .resolve(SavePreferences, Msg.Saved())
      expect(activeLocale(story.model)).toBe("en")

      expect(story.model).toMatchObject({ query: "Knock", filters, sort, paused: true })
      story
        .send(Msg.EditDisplay({ value: defaults }))
        .send(Msg.ApplyDisplay())
        .resolve(SavePreferences, Msg.Saved())
      expect(activeLocale(story.model)).toBe("fr")
    }),
)
it.effect("renders zero, singular and plural counts from the active catalogue", () =>
  Effect.gen(function* () {
    for (const detected of ["fr", "en"] as const) {
      const scene = yield* HtmlScene.make(Library, { ...defaults, detected })
      for (const [query, fr, en] of [
        ["Kconk", "0 œuvres", "0 works"],
        ["Alien", "1 œuvre", "1 work"],
        ["Knock", "2 œuvres", "2 works"],
      ] as const) {
        scene
          .type(
            HtmlLocator.placeholder(
              detected === "fr" ? "Titre, année, personne…" : "Title, year, person…",
            ),
            query,
          )
          .expect(Locator.text(detected === "fr" ? fr : en))
          .toExist()
      }
    }
  }),
)

it.effect("uses translated controls and keeps the original genre after switching languages", () =>
  Effect.gen(function* () {
    const play = yield* HtmlPlay.make(Library, { ...defaults, detected: "en" })
    const button = (name: string) => HtmlLocator.role("button", { name })
    yield* play.type(HtmlLocator.placeholder("Title, year, person…"), "Knock")
    yield* play.click(button("Filters"))
    for (const name of [
      "Movies",
      "Series",
      "Adventure",
      "Animation",
      "Comedy",
      "Crime",
      "Documentary",
      "Drama",
      "Science fiction",
      "Store",
      "Flea market",
      "Gift",
      "DVD",
      "Blu-ray",
      "4K UHD",
    ]) {
      yield* play.expect(HtmlLocator.role("checkbox", { name })).toExist()
    }
    yield* play.click(HtmlLocator.role("checkbox", { name: "Comedy" }))
    yield* play.click(button("View 2 results"))
    yield* play.click(button("Display preferences"))
    yield* play.expect(button("Automatic")).toHaveAttribute("aria-pressed", "true")
    yield* play.click(button("English"))
    yield* play.expect(button("English")).toHaveAttribute("aria-pressed", "true")
    yield* play.expect(button("Automatic")).toHaveAttribute("aria-pressed", "false")
    yield* play.click(button("Automatic"))
    yield* play.click(button("Français"))
    yield* play.click(button("Apply"))
    yield* play.click(button("Filtres 1"))
    yield* play.expect(HtmlLocator.role("checkbox", { name: "Comédie" })).toBeChecked()
    yield* play.expect(button("Voir 2 résultats")).toExist()
    yield* play.click(HtmlLocator.role("checkbox", { name: "Magasin" }))
    yield* play.expect(button("Voir 1 résultat")).toExist()
    yield* play.click(HtmlLocator.role("checkbox", { name: "Drame" }))
    yield* play.click(HtmlLocator.role("checkbox", { name: "Comédie" }))
    yield* play.expect(HtmlLocator.role("checkbox", { name: "Drame" })).toBeChecked()
    yield* play.expect(button("Voir 0 résultats")).toExist()
  }).pipe(Effect.provide(Layer.merge(saveLayer, TestHost.layer()))),
)

it.effect("uses the saved language for both the document and accessible labels on startup", () =>
  Effect.gen(function* () {
    const { html, htmlAttributes } = yield* HtmlServer.renderToHtml(Library, {
      ...defaults,
      language: "fr",
      detected: "en",
    })
    expect(htmlAttributes).toContain('lang="fr"')
    expect(html).toContain('aria-label="Préférences d’affichage"')
    expect(html).toContain("Astérix et Obélix contre César")
  }).pipe(Effect.provide(saveLayer)),
)
