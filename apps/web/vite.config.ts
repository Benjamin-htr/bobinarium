import { defineConfig } from "vite"
import { yumcssExtractVite } from "yumcss/vite"
import { css } from "./src/css.ts"
export default defineConfig({
  plugins: [yumcssExtractVite(css)],
  server: {
    host: "127.0.0.1",
    port: 5173,
    strictPort: true,
    proxy: { "/health": "http://127.0.0.1:3000" },
  },
})
