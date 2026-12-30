import { createCss } from "yumcss/css"
import { preset } from "./preset.ts"
export const css = createCss(preset)

export type Xcss = ReturnType<typeof css>

// Effect HTML takes class tokens. Accept only static maps so no inline variables are lost.
export function classes(...maps: readonly (Xcss | false | undefined)[]) {
  return css.props(...maps).className ?? ""
}
