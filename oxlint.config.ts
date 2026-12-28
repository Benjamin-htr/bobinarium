import { recommended } from "@effect/tsgo/oxlint-presets"
import { defineConfig } from "oxlint"
import staged from "./tooling/oxlint-staged.ts"

export default defineConfig({
  ...recommended,
  plugins: [...(recommended.plugins ?? []), ...staged.plugins],
  jsPlugins: ["./tooling/boundaries.mjs", "@yumcss/lint-plugin"],
  ignorePatterns: ["specs/**", "**/dist/**", ".tmp/**", "packages/api-client/src/generated.ts"],
  rules: {
    ...recommended.rules,
    "effecttsgo/unstable-api-usage": "off",
    "experimental-api-usage": "off",
    "bobinarium/boundaries": "error",
    ...staged.rules,
    "yumcss-extraction/no-dynamic-values": "error",
    "yumcss-extraction/no-spreads": "error",
    "yumcss-extraction/no-dynamic-carrier-fallback": "error",
    "yumcss-extraction/no-dollar-raw": "error",
    "yumcss-extraction/prefer-typed-css-values": "error",

    "typescript/switch-exhaustiveness-check": "error",
  },
})
