import { css } from "../../styling/css.ts"
export const root = css.class({
  display: "flex",
  alignItems: "center",
  minHeight: "50px",
  borderBlock: "1px solid",
  backgroundColor: "fieldSurface",
  color: "fieldText",
  boxShadow: "0 3px var(--shadow)",
  position: "relative",
  _focusWithin: { boxShadow: "inset 0 0 0 2px var(--field-focus), 0 3px 0 var(--shadow)" },
  _hover: { backgroundColor: "fieldHover" },
  motion: { transition: "box-shadow 150ms ease-out, background-color 150ms ease-out" },
  _after: {
    content: '""',
    position: "absolute",
    inset: "auto 60px 6px 59px",
    borderBottom: "1px dotted var(--shadow)",
    pointerEvents: "none",
  },
})
export const leading = css.class({
  marginInline: "14px",
  "--icon-width": "20px",
  "--icon-height": "20px",
})
export const input = css.class({
  alignSelf: "stretch",
  flex: 1,
  background: "none",
  border: "0",
  borderLeft: "1px solid var(--shadow)",
  paddingInline: "10px 4px",
  fontWeight: 400,
  fontSize: "max(16px, 1em)",
  caretColor: "var(--field-caret)",
  _focus: { outline: "none", boxShadow: "none" },
  _placeholder: { color: "fieldText", opacity: 0.8, fontWeight: 400 },
  _searchCancel: { display: "none" },
})
export const action = css.class({
  _focusVisible: { outline: "2px solid currentColor", outlineOffset: "-4px", boxShadow: "none" },
  borderLeft: "1px dashed",
  minWidth: "48px",
  backgroundColor: "fieldAction",
  margin: "2px 2px 2px 0",
  minHeight: "44px",
})
