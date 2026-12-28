import { css } from "@bobinarium/ui/css"
export const catalogue = css.class({
  maxWidth: "52rem",
  _h1: { font: "700 2em var(--book)" },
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
