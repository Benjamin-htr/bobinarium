import { css } from "../../styling/css.ts"
export const toggle = css.class({
  display: "flex",
  width: "100%",
  justifyContent: "space-between",
  borderBlock: "1px dashed var(--shadow)",
  minHeight: "52px",
})
export const thumb = css.class({
  _checkedParent: { _after: { content: '"✓"', backgroundColor: "accent", marginLeft: "auto" } },
  order: 1,
  width: "68px",
  flex: "none",
  padding: "3px",
  border: "1px solid var(--inverse)",
  borderRadius: "radius",
  backgroundColor: "inverse",
  _after: {
    content: '"−"',
    lineHeight: "28px",
    display: "block",
    width: "28px",
    height: "28px",
    backgroundColor: "surface",
    borderRadius: "radius",
  },
})
