import { css } from "../../styling/css.ts"
export const action = css.class({
  mask: "radial-gradient(circle at left, transparent 4px, black 4.5px) left/51% 100% no-repeat, radial-gradient(circle at right, transparent 4px, black 4.5px) right/51% 100% no-repeat",
  padding: "10px var(--gap)",
  minHeight: "50px",
  width: "100%",
  fontWeight: 800,
  _focusVisible: { mask: "none", outlineOffset: "-4px", outlineColor: "currentColor" },
})
export const primary = css.class({ backgroundColor: "inverse", color: "onInverse" })
export const secondary = css.class({
  backgroundColor: "surface",
  color: "text",
  outline: "1px dashed",
  outlineOffset: "-5px",
  fontSize: "0.875em",
  _focusVisible: { outline: "3px solid currentColor" },
})
export const primaryHost = css.class({ flex: "2 1 0", minWidth: "min-content" })
export const secondaryHost = css.class({ flex: "1 1 0", minWidth: "min-content" })
export const press = css.class({
  display: "flex",
  filter: "drop-shadow(0 3px 0 rgb(84 29 45 / 28%))",
  motion: { transition: "filter 120ms ease-out" },
  _hasActive: { filter: "none" },
})
