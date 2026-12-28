import { css } from "../../styling/css.ts"
export const action = css.class({
  mask: "radial-gradient(circle at left, transparent 4px, black 4.5px) left/51% 100% no-repeat, radial-gradient(circle at right, transparent 4px, black 4.5px) right/51% 100% no-repeat",
  padding: "10px var(--gap)",
  minHeight: "50px",
  flex: 2,
  _focusVisible: { mask: "none", outlineOffset: "-4px", outlineColor: "currentColor" },
})
export const primary = css.class({ backgroundColor: "inverse", color: "onInverse" })
export const secondary = css.class({
  textDecoration: "underline",
  textUnderlineOffset: "4px",
  fontSize: "0.875em",
})
