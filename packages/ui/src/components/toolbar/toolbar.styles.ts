import { css } from "../../styling/css.ts"
export const toolbar = css.class({
  display: "flex",
  alignItems: "center",
  minHeight: "57px",
  gap: "gap",
  flexWrap: "wrap",
  fontSize: "0.875em",
  marginBlock: "2px",
  wide: { minHeight: "4rem" },
})
export const modes = css.class({
  display: "flex",
  alignItems: "center",
  marginLeft: "auto",
  _button: { minWidth: "44px" },
  _pressedChild: {
    backgroundColor: "inverse",
    color: "onInverse",
    minHeight: "36px",
    mask: "radial-gradient(circle at left, transparent 4px, black 4.5px) left/51% 100% no-repeat, radial-gradient(circle at right, transparent 4px, black 4.5px) right/51% 100% no-repeat",
  },
  _descendant_icon: { width: "1.125rem" },
  compact: { _button: { minWidth: "36px" } },
})
