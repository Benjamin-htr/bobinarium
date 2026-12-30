import { defineConfig } from "oxlint"

// The hook sees only staged files, so rules that need the full TypeScript project
// belong in oxlint.config.ts. That config also imports these shared rules.
export default defineConfig({
  plugins: ["typescript", "oxc", "unicorn"],
  rules: {
    "typescript/no-explicit-any": "error",
    "typescript/no-non-null-assertion": "error",
    "typescript/consistent-type-imports": "error",
  },
})
