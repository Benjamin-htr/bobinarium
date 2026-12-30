import { css } from "../../styling/css.ts"
export const root = css({
  display: "flex",
  alignItems: "center",
  position: "relative",
  boxShadow: "0 3px var(--shadow)",
  _focusWithin: { boxShadow: "inset 0 0 0 2px var(--field-focus), 0 3px 0 var(--shadow)" },
  _after: {
    content: '""',
    position: "absolute",
    inset: "auto 60px 6px 59px",
    borderBottom: "1px dotted var(--shadow)",
    pointerEvents: "none",
  },
})
export const leading = css.class({
  marginInline: "13px 14px",
  "--icon-width": "20px",
  "--icon-height": "20px",
})
export const input = css({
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
export const variants = {
  outline: undefined,
  inline: css({
    boxShadow: "none",
    border: "1px solid var(--shadow)",
    _after: { display: "none" },
  }),
}
export const inlineInput = css({ borderLeft: "0", paddingInline: "0 6px" })
export const full = css({ _after: { inset: "auto 12px 6px 59px" } })
