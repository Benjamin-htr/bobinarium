import { css } from "@bobinarium/ui/css"
export const title = css.class({ font: "700 2em var(--book)" })
export const catalogue = css.class({
  maxWidth: "52rem",

  _sectionHeading: { margin: "2rem 0 1rem", borderBottom: "1px dashed", paddingBottom: "8px" },
  _descendant_shelves: { marginTop: "var(--gap)" },
  _descendant_navigation: { position: "relative", marginTop: "var(--gutter)" },
})
export const swatches = css.class({
  display: "flex",
  flexWrap: "wrap",
  marginBottom: "var(--gap)",
  _span: { padding: "1em", fontFamily: "mono" },
})
export const swatch = {
  text: css.class({ backgroundColor: "inverse", color: "onInverse" }),
  accent: css.class({ backgroundColor: "accent", color: "onAccent" }),
  canvas: css.class({ backgroundColor: "canvas", color: "text" }),
  surface: css.class({ backgroundColor: "surface", color: "text" }),
  emphasis: css.class({ backgroundColor: "emphasis", color: "surface" }),
  success: css.class({
    colorPalette: "sage",
    backgroundColor: "colorPalette.contrast",
    color: "colorPalette.solid",
  }),
}
export const samples = css.class({
  display: "flex",
  flexWrap: "wrap",
  gap: "gap",
  alignItems: "center",
})

export const ticket = css.class({
  display: "flex",
  justifyContent: "center",
  padding: "16px 0",
  backgroundColor: "inverse",
})

export const fields = css.class({
  display: "grid",
  gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 10.5em), 1fr))",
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
