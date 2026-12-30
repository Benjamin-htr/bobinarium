import { lingui } from "@lingui/vite-plugin"

export const translationPlugins = () =>
  lingui({ cwd: import.meta.dirname, macroTransform: true, failOnCompileError: true })
