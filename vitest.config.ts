import { randomUUID } from "node:crypto"
import { defineConfig } from "vitest/config"

export default defineConfig(({ mode }) => {
  const seed = mode === "explore" ? process.env.EXPLORE_SEED || randomUUID() : "bobinarium"
  if (mode === "explore") console.log("Property seed", seed)
  return {
    test: {
      env: { PROPERTY_SEED: seed },
      setupFiles: ["./tooling/properties.ts"],
      include: [
        "{apps,packages}/**/src/**/*.test.ts",
        "tooling/**/*.test.mjs",
        "tooling/pilot/**/*.test.ts",
      ],
    },
  }
})
