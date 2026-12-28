import { css } from "../../styling/css.ts"
export const add = css.class({
  mask: "radial-gradient(circle at left, transparent 5px, black 5.5px) left/51% 100% no-repeat, radial-gradient(circle at right, transparent 5px, black 5.5px) right/51% 100% no-repeat",
  _span: { borderRight: "1px dashed", paddingRight: "6px", display: "flex" },
  backgroundColor: "accent",
  color: "onAccent",
  width: "min(132px,100%)",
  minHeight: "50px",
  fontSize: "1rem",
  fontWeight: 800,
  gap: "ticket",
  tiny: { fontSize: "0.8rem" },
  rotate: "-3deg",
  outline: "1px dashed",
  outlineOffset: "-5px",
  _focusVisible: { outline: "3px solid currentColor", outlineOffset: "-5px" },
  _active: { boxShadow: "none" },
})
export const addHost = css.class({
  minWidth: "min(132px, 38%)",
  display: "flex",
  justifyContent: "center",
  filter: "drop-shadow(0 3px 0 rgb(84 29 45 / 28%))",
  motion: { transition: "filter 120ms ease-out" },
  _hasActive: { filter: "none" },
})
export const methods = css.class({
  display: "grid",
  gridTemplateColumns: "repeat(2,1fr)",
  gap: "gap",
  paddingBlock: "1rem 2rem",
  _button: {
    border: "1px solid",
    backgroundColor: "surface",
    padding: "12px",
    flexDirection: "column",
  },
})
