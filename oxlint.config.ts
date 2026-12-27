import { recommended } from "@effect/tsgo/oxlint-presets"
import { defineConfig } from "oxlint"
import staged from "./tooling/oxlint-staged.json" with { type: "json" }
export default defineConfig({
  ...recommended,
  plugins: [...recommended.plugins, "typescript", "oxc", "unicorn"],
  jsPlugins: ["./tooling/boundaries.mjs"],
  ignorePatterns: ["specs/**", "**/dist/**", ".tmp/**", "packages/api-client/src/generated.ts"],
  rules: {
    ...recommended.rules,
    "effecttsgo/unstable-api-usage": "off",
    "bobinarium/boundaries": "error",
    ...staged.rules,
    "typescript/switch-exhaustiveness-check": "error",
  },
})
