import { css } from "../../styling/css.ts"
export const trigger = css.class({
  _b: {
    color: "onInverse",
    backgroundColor: "inverse",
    padding: "3px 6px",
    font: "600 0.85em var(--mono)",
  },
})
export const shade = css.class({
  position: "fixed",
  inset: "0",
  zIndex: 5,
  backgroundColor: "backdrop",
  backdropFilter: "blur(2px)",
})
export const viewport = css.class({
  position: "fixed",
  inset: "0",
  zIndex: 5,
  display: "flex",
  alignItems: "flex-end",
  justifyContent: "center",
  pointerEvents: "none",
})
export const sheet = css.class({
  color: "text",
  font: "500 1rem/var(--reading-line) var(--body)",
  _header: {
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    gap: "small",
    paddingBlock: "5px",
    borderBottom: "1px dashed",
  },
  _footer: {
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    gap: "small",
    paddingBlock: "5px",
    position: "sticky",
    bottom: "0",
    backgroundColor: "canvas",
    borderTop: "1px dashed",
    padding: "var(--gap) 0 calc(var(--gap) + env(safe-area-inset-bottom))",
  },
  pointerEvents: "auto",
  backgroundColor: "canvas",
  width: "min(100%, 36rem)",
  maxHeight: "94dvh",
  borderTop: "4px double",
  padding: "8px var(--gutter) 0",
  display: "flex",
  flexDirection: "column",
  transform: "translateY(var(--drawer-swipe-movement-y, 0px))",
  _before: {
    content: '""',
    width: "52px",
    borderTop: "4px solid var(--shadow)",
    marginInline: "auto",
  },
  _headerButton: { minWidth: "48px", minHeight: "48px" },
})
export const sheetBody = css.class({
  scrollPaddingBlock: "var(--gap) 6rem",
  overflowY: "auto",
  overscrollBehavior: "contain",
  padding: "0 6px",
  marginInline: "-6px",
})
