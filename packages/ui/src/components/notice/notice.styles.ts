import { css } from "../../styling/css.ts"
export const root = css.class({
  display: "flex",
  alignItems: "center",
  gap: "gap",
  padding: "13px 15px",
  borderLeft: "4px solid",
  fontSize: "0.9375em",
  lineHeight: 1.28,
})
export const tones = {
  success: css.class({
    colorPalette: "sage",
    backgroundColor: "colorPalette.solid",
    color: "colorPalette.contrast",
  }),
  pending: css.class({ backgroundColor: "fieldHover", color: "text" }),
  error: css.class({
    colorPalette: "red",
    backgroundColor: "colorPalette.solid",
    color: "colorPalette.contrast",
    outline: "1px solid",
    outlineOffset: "-1px",
  }),
}
export const mark = css.class({
  display: "grid",
  placeItems: "center",
  flex: "none",
  width: "31px",
  height: "31px",
  borderRadius: "round",
  border: "1px solid",
  fontWeight: 750,
})
export const detail = css.class({ paddingTop: "3px", fontSize: "0.933em" })
