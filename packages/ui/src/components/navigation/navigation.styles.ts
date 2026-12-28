import { css } from "../../styling/css.ts"
export const navigation = css.class({
  backgroundColor: "inverse",
  color: "onInverse",
  position: "fixed",
  inset: "auto 0 0",
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  padding: "13px 0 calc(14px + env(safe-area-inset-bottom))",
  isolation: "isolate",
  _before: {
    content: '""',
    position: "absolute",
    inset: "-4px 0 auto",
    height: "5px",
    background:
      "repeating-linear-gradient(90deg, var(--inverse) 0 7px, transparent 7px 12px), var(--canvas)",
  },
  _children: {
    width: "min(33%, 12rem)",
    display: "flex",
    alignItems: "center",
    flexDirection: "column",
    gap: "tight",
    fontSize: "var(--card-size)",
    fontWeight: 750,
  },

  wide: { gap: "section" },
  compact: { _children: { fontSize: "var(--marker-size)" } },
  tiny: { _children: { fontSize: "var(--caption-size)", overflowWrap: "anywhere" } },
})
export const add = css.class({
  mask: "radial-gradient(circle at left, transparent 4px, black 4.5px) left/51% 100% no-repeat, radial-gradient(circle at right, transparent 4px, black 4.5px) right/51% 100% no-repeat",
  _span: { borderRight: "1px dashed", paddingRight: "7px", display: "flex" },
  backgroundColor: "accent",
  color: "onAccent",
  width: "min(132px,100%)",
  minHeight: "50px",
  fontSize: "1rem",
  tiny: { fontSize: "0.8rem" },
  rotate: "-3deg",
  outline: "1px dashed",
  outlineOffset: "-5px",
  _focusVisible: { outline: "3px solid currentColor", outlineOffset: "-5px" },
  _active: { boxShadow: "none" },
})
export const addHost = css.class({
  width: "100%",
  display: "flex",
  justifyContent: "center",
  filter: "drop-shadow(0 3px 0 rgb(84 29 45 / 28%))",
  _hasActive: { filter: "none" },
})
export const methods = css.class({
  display: "grid",
  gridTemplateColumns: "repeat(2,1fr)",
  gap: "gap",
  paddingBlock: "1rem 2rem",
  _button: {
    border: "1px solid",
    backgroundColor: "surface",
    padding: "12px",
    flexDirection: "column",
  },
})

export const current = css.class({ color: "accent" })
