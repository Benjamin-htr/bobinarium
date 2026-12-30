import { css } from "../../styling/css.ts"
export const card = css({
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
export const idle = css({
  backgroundColor: "surface",
  boxShadow: "inset 0 -4px var(--shadow)",
  paddingBottom: "3px",
  _hover: { backgroundColor: "fieldHover" },
})
export const selected = css({
  backgroundColor: "accent",
  boxShadow: "inset 0 3px var(--shadow)",
  paddingTop: "3px",
})
export const segments = css({ display: "flex", flexWrap: "wrap", gap: "tight" })
export const segment = css({
  paddingInline: "12px",
  minHeight: "46px",
  fontSize: "0.875em",
  _focusVisible: { outlineOffset: "-5px", outlineColor: "currentColor" },
})
export const active = css({
  backgroundColor: "inverse",
  color: "onInverse",
  mask: "radial-gradient(circle at left, transparent 4px, black 4.5px) left/51% 100% no-repeat, radial-gradient(circle at right, transparent 4px, black 4.5px) right/51% 100% no-repeat",
})
export const vertical = css({ flexDirection: "column", width: "fit-content", maxWidth: "100%" })
export const option = css({
  display: "flex",
  width: "100%",
  justifyContent: "space-between",
  padding: "8px 14px",
  borderBottom: "1px dashed var(--shadow)",
})
export const checked = css({ backgroundColor: "accent", _after: { content: '"✓"' } })
