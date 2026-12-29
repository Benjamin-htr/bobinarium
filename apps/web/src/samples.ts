import { css } from "@bobinarium/ui/css"
export const title = css.class({ font: "700 2em var(--book)" })
export const catalogue = css.class({
  maxWidth: "52rem",

  _sectionHeading: { margin: "2rem 0 1rem", borderBottom: "1px dashed", paddingBottom: "8px" },
  paddingBottom: "5rem",
})
export const header = css.class({
  display: "flex",
  alignItems: "center",
  justifyContent: "space-between",
  paddingBlock: "1rem",
  borderBottom: "2px dashed",
  flexWrap: "wrap",
})
export const number = css.class({
  font: "600 0.62em var(--mono)",
  color: "emphasis",
  marginRight: "10px",
})
export const counter = css.class({
  display: "block",
  marginTop: "1rem",
  font: "600 0.875em var(--mono)",
  minWidth: "3em",
  textAlign: "center",
})
export const caption = css.class({ margin: "1.25rem 0 0.75rem", font: "700 1em var(--body)" })
export const samples = css.class({
  display: "flex",
  flexWrap: "wrap",
  gap: "gap",
  alignItems: "center",
})

export const fields = css.class({
  display: "grid",
  gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 13em), 1fr))",
  gap: "gap",
})
export const index = css.class({
  display: "flex",
  flexWrap: "wrap",
  gap: "small",
  marginTop: "1rem",
})
export const link = css.class({
  display: "inline-flex",
  alignItems: "center",
  minHeight: "44px",
  paddingInline: "10px",
  color: "text",
  backgroundColor: "surface",
  border: "1px dashed",
  fontWeight: 650,
  fontSize: "0.875em",
  textDecoration: "none",
  _hover: { backgroundColor: "accent" },
})
export const stack = css.class({ display: "grid", gap: "gap" })
export const opener = css.class({
  backgroundColor: "inverse",
  color: "onInverse",
  paddingInline: "16px",
  minHeight: "48px",
})
