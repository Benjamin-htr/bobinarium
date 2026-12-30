import { css } from "../../styling/css.ts"

export const field = css.class({
  display: "flex",
  flexDirection: "column",
  alignItems: "flex-start",
  minWidth: "0",

  cursor: "text",
  position: "relative",
  _focusWithin: { _span: { backgroundColor: "fieldFocus" } },
  _after: {
    content: '""',
    position: "absolute",
    inset: "auto 14px 7px 27px",
    borderBottom: "1px dotted var(--shadow)",
    pointerEvents: "none",
  },
})
const caption = css({
  position: "relative",
  isolation: "isolate",
  display: "inline-flex",
  alignItems: "center",
  gap: "small",
  fontSize: "0.8125em",
  lineHeight: 1.3,
  fontWeight: 750,
  backgroundColor: "inverse",
  color: "fieldText",
  minHeight: "20px",
  marginInlineStart: "21px",
  marginBottom: "-11px",
  padding: "1px 15px 1px 7px",
  clipPath: "polygon(0 0,calc(100% - 8px) 0,100% 100%,0 100%)",
  _after: {
    content: '""',
    position: "absolute",
    inset: "1px 1.5px 1px 1px",
    zIndex: -1,
    backgroundColor: "canvas",
    clipPath: "polygon(0 0,calc(100% - 7px) 0,100% 100%,0 100%)",
  },
})
export const punch = css.class({
  width: "5px",
  height: "5px",
  borderRadius: "round",
  border: "1px solid",
  flex: "none",
})
export const frame = css({
  minHeight: "50px",
  border: "1px solid",
  backgroundColor: "fieldSurface",
  color: "fieldText",
  _hover: { backgroundColor: "fieldHover" },
  motion: { transition: "box-shadow 150ms ease-out, background-color 150ms ease-out" },
})

export const input = css({
  width: "100%",
  padding: "3px 15px 0 27px",
  fontSize: "max(16px,1em)",
  fontWeight: 500,
  caretColor: "var(--field-caret)",
  backgroundImage:
    "linear-gradient(90deg, transparent 11px, var(--accent) 11px 12px, transparent 12px 15px, var(--accent) 15px 16px, transparent 16px)",
  boxShadow: "0 2px var(--shadow)",
  _focus: {
    outline: "none",
    boxShadow: "inset 0 0 0 1.5px var(--field-focus), 0 2px var(--shadow)",
  },
  _placeholder: { color: "fieldText", opacity: 0.7, fontWeight: 400 },
})

export const host = css.class({ minWidth: "0", flex: "1 1 7rem" })
export const error = css.class({
  color: "emphasis",
  fontSize: "0.875em",
  fontWeight: 650,
  paddingTop: "8px",
})
export const variants = {
  outline: { caption, input: undefined },
  inset: {
    caption: css({
      position: "absolute",
      top: "4px",
      left: "27px",
      fontSize: "0.75em",
      fontWeight: 750,
      letterSpacing: "0.35px",
      pointerEvents: "none",
    }),
    input: css({ padding: "19px 15px 0 27px", minHeight: "max(56px,3.5em)" }),
  },
}
export const invalid = css({ borderColor: "var(--emphasis)" })
export const invalidCaption = css({ color: "emphasis" })
