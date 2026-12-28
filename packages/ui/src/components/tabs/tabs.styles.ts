import { css } from "../../styling/css.ts"
export const list = css.class({
  display: "flex",
  gap: "tight",
  overflowX: "auto",
  alignItems: "end",
  position: "relative",
  marginBottom: "-1px",
})
export const tab = css.class({
  position: "relative",
  isolation: "isolate",
  flex: "1 0 auto",
  whiteSpace: "nowrap",
  paddingInline: "12px",
  fontSize: "0.875em",
  minHeight: "46px",
  backgroundColor: "inverse",
  color: "text",
  clipPath: "polygon(0 0,calc(100% - 8px) 0,100% 8px,100% 100%,0 100%)",
  _before: {
    content: '""',
    position: "absolute",
    inset: "1px 1px 0",
    zIndex: -1,
    backgroundColor: "surface",
    clipPath: "polygon(0 0,calc(100% - 7px) 0,100% 7px,100% 100%,0 100%)",
  },
  _focusVisible: { outlineOffset: "-5px", outlineColor: "currentColor" },
})
export const active = css.class({ minHeight: "52px", fontWeight: 800 })
export const idle = css.class({
  fontWeight: 650,
  borderBottom: "1px solid",
  _before: { backgroundColor: "fieldHover" },
})
export const panel = css.class({ padding: "16px", backgroundColor: "surface", border: "1px solid" })
