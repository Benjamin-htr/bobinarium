import { Schema } from "effect"

export const Locale = Schema.Literals(["fr", "en"])
export type Locale = typeof Locale.Type
export function detect(languages: readonly string[]): Locale {
  for (const language of languages) {
    const base = language.split("-")[0]?.toLowerCase()
    if (base === "fr" || base === "en") return base
  }
  return "fr"
}
