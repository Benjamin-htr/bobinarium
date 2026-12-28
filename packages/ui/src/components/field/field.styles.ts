import { css } from "../../styling/css.ts"

export const field = css.class({
  display: "flex",
  flexDirection: "column",
  alignItems: "flex-start",
  minWidth: "0",
  flex: "1 1 7rem",
  cursor: "text",
  _focusWithin: { _span: { backgroundColor: "inverse", color: "onInverse" } },
})
export const caption = css.class({
  display: "inline-flex",
  alignItems: "center",
  gap: "small",
  fontSize: "0.875em",
  fontWeight: 750,
  backgroundColor: "accent",
  color: "onAccent",
  minHeight: "26px",
  padding: "3px 21px 3px 10px",
  clipPath: "polygon(0 0,calc(100% - 12px) 0,100% 100%,0 100%)",
  _before: {
    content: '""',
    width: "5px",
    height: "5px",
    borderRadius: "round",
    backgroundColor: "surface",
    border: "1px solid",
    flex: "none",
  },
})
export const input = css.class({
  width: "100%",
  paddingInline: "12px",
  fontSize: "max(16px,1em)",
  fontWeight: 400,
  caretColor: "var(--field-caret)",
  _focus: { outline: "none", boxShadow: "inset 0 0 0 2px var(--field-focus), 0 3px var(--shadow)" },
  _placeholder: { color: "fieldText", opacity: 0.72 },
})

export const frame = css.class({
  minHeight: "50px",
  border: "1px solid",
  backgroundColor: "fieldSurface",
  color: "fieldText",
  boxShadow: "0 3px var(--shadow)",
  _hover: { backgroundColor: "fieldHover" },
  motion: { transition: "box-shadow 150ms ease-out, background-color 150ms ease-out" },
})
