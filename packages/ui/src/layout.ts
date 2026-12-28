import { css } from "./styling/css.ts"
export const guichet = css.class({
  paddingBottom: "calc(7rem + env(safe-area-inset-bottom))",
  "--width": "clamp(6.6rem, 14vw, 11rem)",
  "--spacing": "var(--gap)",
  _dense: { "--width": "5.6rem", "--spacing": "var(--small)" },
  _roomy: { "--width": "clamp(8.5rem, 19vw, 14rem)", "--spacing": "var(--gutter)" },
})
export const container = css.class({
  maxWidth: "80rem",
  margin: "auto",
  paddingInline: "var(--gutter)",
  wide: { paddingInline: "2rem" },
  compact: { paddingInline: "12px" },
})
export const shelves = css.class({
  display: "grid",
  gridTemplateColumns: "repeat(auto-fill, minmax(min(100%, var(--width)), 1fr))",
  columnGap: "var(--spacing)",
  rowGap: "var(--spacing)",
  wide: { rowGap: "1.5rem" },
})
export const notice = css.class({
  display: "flex",
  alignItems: "center",
  justifyContent: "space-between",
  marginBottom: "var(--gap)",
  flexWrap: "wrap",
})
export const noResults = css.class({
  textAlign: "center",
  padding: "2rem 0",
  _descendant_icon: { width: "4rem", color: "emphasis" },
  _p: { marginBlock: "var(--gap)" },
})
export const years = css.class({
  _label: { flex: 1, minWidth: "6rem" },
  _input: { border: "none", background: "none", width: "100%", font: "600 1em var(--mono)" },
})
