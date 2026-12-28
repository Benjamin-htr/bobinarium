import { css } from "../../styling/css.ts"
export const card = css.class({
  minWidth: "0",
  overflowWrap: "anywhere",
})
export const title = css.class({
  fontWeight: 650,
  margin: "5px 0 3px",
  fontSize: "var(--card-size)",
  wide: { fontSize: "1em" },
})
export const sleeve = css.class({
  position: "relative",
  padding: "4px 4px 4px 8px",
  aspectRatio: "0.71",
  background:
    "linear-gradient(90deg, var(--shell), var(--highlight) 4%, var(--shade) 6%, transparent 10%), var(--shell)",
  borderRadius: "radius",
  boxShadow: "inset 0 1px 2px var(--glint), 0 3px 4px var(--shadow)",
})
export const blue = css.class({ "--shell": "var(--blue)" })
export const dark = css.class({ "--shell": "var(--graphite)" })
export const cover = css.class({
  position: "relative",
  overflow: "hidden",
  height: "100%",
  background:
    "repeating-linear-gradient(-45deg, var(--stripe), transparent 1px, transparent 6px), var(--inverse)",
})
export const poster = css.class({
  position: "absolute",
  inset: "0",
  width: "100%",
  height: "100%",
  objectFit: "cover",
})
export const wrap = css.class({
  position: "absolute",
  inset: "0 0 0 auto",
  width: "216%",
  height: "100%",
  objectFit: "fill",
})
export const missing = css.class({
  position: "absolute",
  inset: "0",
  width: "100%",
  height: "100%",
  objectFit: "cover",
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  flexDirection: "column",
  gap: "gap",
  font: "600 var(--caption-size) var(--mono)",
  textTransform: "uppercase",
  letterSpacing: "var(--marker)",
  color: "surface",
})
export const boxLabel = css.class({
  position: "absolute",
  bottom: "4%",
  right: "2%",
  color: "text",
  backgroundColor: "surface",
  font: "600 var(--marker-size) var(--mono)",
  lineHeight: 1.2,
})
export const metadata = css.class({
  display: "flex",
  alignItems: "center",
  flexWrap: "wrap",
  gap: "detail",
  font: "600 var(--caption-size) var(--mono)",
  wide: { fontSize: "var(--card-size)" },
})
