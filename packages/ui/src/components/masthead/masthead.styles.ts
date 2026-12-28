import { css } from "../../styling/css.ts"
export const mast = css.class({
  paddingTop: "6px",
  paddingBottom: "2px",
  backgroundImage: "repeating-linear-gradient(90deg,currentColor 0 5px,transparent 5px 9px)",
  backgroundSize: "100% 2px",
  backgroundPosition: "bottom",
  backgroundRepeat: "no-repeat",
  backgroundColor: "accent",
  color: "onAccent",
  marginBottom: "14px",
  wide: { marginBottom: "1.5rem" },
  _focusedChild: { outlineColor: "var(--on-accent)", outlineOffset: "-3px" },
  _button: { minWidth: "48px", minHeight: "48px" },
})
export const row = css.class({
  display: "flex",
  alignItems: "center",
  minHeight: "48px",
  gap: "gap",
  paddingRight: "10px",
  wide: { minHeight: "64px", paddingRight: "2rem" },
  compact: { gap: "tight" },
  tiny: { flexWrap: "wrap" },
})
export const title = css.class({
  display: "flex",
  alignItems: "center",
  fontSize: "1em",
  fontWeight: 800,
  gap: "medium",
  marginRight: "auto",
  wide: { fontSize: "1.35em" },
})
export const total = css.class({
  font: "600 var(--marker-size) var(--mono)",
  borderRight: "2px dotted",
  paddingRight: "var(--gap)",
  compact: { paddingRight: "4px" },
})
