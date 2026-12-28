import { css } from "../../styling/css.ts"
export const card = css.class({
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  flex: "1 1 auto",
  gap: "medium",
  minHeight: "48px",
  paddingInline: "12px",
  border: "1px solid",
  fontWeight: 750,
  cursor: "pointer",
  _focusWithin: { outline: "2px dashed currentColor", outlineOffset: "-5px" },
})
export const radio = css.class({
  width: "16px",
  height: "16px",
  margin: "0",
  accentColor: "var(--text)",
})
export const idle = css.class({
  backgroundColor: "surface",
  boxShadow: "inset 0 -4px var(--shadow)",
  paddingBottom: "3px",
  _hover: { backgroundColor: "fieldHover" },
})
export const selected = css.class({
  backgroundColor: "accent",
  boxShadow: "inset 0 3px var(--shadow)",
  paddingTop: "3px",
})
