import { recommended } from "@effect/tsgo/oxlint-presets"
import { defineConfig } from "oxlint"
import staged from "./tooling/oxlint-staged.ts"

export default defineConfig({
  ...recommended,
  plugins: [...(recommended.plugins ?? []), ...staged.plugins],
  jsPlugins: ["./tooling/boundaries.mjs"],
  ignorePatterns: ["specs/**", "**/dist/**", ".tmp/**", "packages/api-client/src/generated.ts"],
  rules: {
    ...recommended.rules,
    "effecttsgo/unstable-api-usage": "off",
    "experimental-api-usage": "off",
    "bobinarium/boundaries": "error",
    ...staged.rules,
    "typescript/switch-exhaustiveness-check": "error",
  },
})
