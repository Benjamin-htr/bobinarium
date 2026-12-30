import { translationPlugins } from "./lingui-plugin.ts"
import { defineConfig } from "vite"
import { fileURLToPath } from "node:url"
import { yumcssExtractVite } from "yumcss/vite"
import { css } from "@bobinarium/ui/css"
export default defineConfig({
  publicDir: fileURLToPath(new URL("../../packages/ui/public", import.meta.url)),
  plugins: [
    translationPlugins(),
    yumcssExtractVite(css, {
      // Dev scans files before Vite has resolved the workspace dependency graph.
      root: fileURLToPath(new URL("../../", import.meta.url)),
      include: [/\/(apps\/web|packages\/ui)\/src\/.*\.ts$/],
      exclude: [/\/(node_modules|\.tmp)\//, /\.(test|d)\.ts$/],
      onMissingExtraction: "error",
    }),
  ],
  server: {
    host: "127.0.0.1",
    port: 5173,
    strictPort: true,
    proxy: { "/health": "http://127.0.0.1:3000" },
  },
})
