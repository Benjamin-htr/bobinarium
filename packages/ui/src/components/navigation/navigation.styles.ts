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
    height: "4px",
    background:
      "repeating-linear-gradient(90deg, var(--inverse) 0 4px, transparent 4px 12px), var(--canvas)",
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
export const current = css.class({ color: "accent" })
