import { defineConfig } from "oxlint"

export default defineConfig({
  plugins: ["typescript", "oxc", "unicorn"],
  rules: {
    "typescript/no-explicit-any": "error",
    "typescript/no-non-null-assertion": "error",
    "typescript/consistent-type-imports": "error",
  },
})
