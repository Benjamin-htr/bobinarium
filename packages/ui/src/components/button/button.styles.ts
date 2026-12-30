import { css } from "../../styling/css.ts"
export const action = css({
  mask: "radial-gradient(circle at left, transparent 4px, black 4.5px) left/51% 100% no-repeat, radial-gradient(circle at right, transparent 4px, black 4.5px) right/51% 100% no-repeat",

  position: "relative",
  fontWeight: 800,
  _focusVisible: { mask: "none", outlineOffset: "-4px", outlineColor: "currentColor" },
})
const primary = css({ backgroundColor: "inverse", color: "onInverse" })
const secondary = css({
  backgroundColor: "surface",
  color: "text",

  fontSize: "0.875em",
  _focusVisible: { outline: "3px solid currentColor" },
})
export const primaryHost = css.class({ flex: "2 1 0", minWidth: "min-content" })
export const secondaryHost = css.class({ flex: "1 1 0", minWidth: "min-content" })
export const press = css.class({
  display: "flex",
  filter: "drop-shadow(0 3px 0 rgb(84 29 45 / 28%))",
  motion: { transition: "filter 120ms ease-out" },
  _hasActive: { filter: "none" },
})
export const tones = {
  ink: primary,
  paper: secondary,
  coral: css({ backgroundColor: "accent", color: "onAccent" }),
  danger: css({ backgroundColor: "emphasis", color: "surface" }),
}
const standard = css({ width: "100%", padding: "10px var(--gap)", minHeight: "50px" })
const compact = css({
  width: "fit-content",
  minHeight: "44px",
  padding: "6px 12px",
  fontSize: "0.875em",
})
export const square = css({ width: "48px", minHeight: "48px", padding: "0" })
export const group = css({
  display: "flex",
  alignItems: "center",
  flexWrap: "wrap",
  gap: "tight",
})
export const disabled = css.class({ display: "flex", opacity: 0.55 })
export const sizes = { standard, compact }
export const dashed = css({ outline: "1px dashed", outlineOffset: "-5px" })
export const variants = {
  simple: undefined,
  lines: css({
    _before: {
      content: '""',
      flex: 1,
      maxWidth: "52px",
      height: "4px",
      borderBlock: "1px solid",
      opacity: 0.65,
    },
    _after: {
      content: '""',
      flex: 1,
      maxWidth: "52px",
      height: "4px",
      borderBlock: "1px solid",
      opacity: 0.65,
    },
  }),
  punched: css({
    paddingInline: "26px",
    _before: {
      content: '""',
      position: "absolute",
      left: "12px",
      width: "7px",
      height: "7px",
      background: "currentColor",
      transform: "rotate(45deg)",
    },
    _after: {
      content: '""',
      position: "absolute",
      right: "12px",
      width: "7px",
      height: "7px",
      background: "currentColor",
      transform: "rotate(45deg)",
    },
  }),
  framed: css({
    _after: {
      content: '""',
      position: "absolute",
      inset: "5px 11px",
      border: "1px solid",
      borderRadius: "frame",
      opacity: 0.65,
      pointerEvents: "none",
    },
  }),
}
export const groups = {
  separate: css({ gap: "gap" }),
  joined: css({
    flexWrap: "nowrap",
    gap: "none",

    _groupStart: {
      mask: "radial-gradient(circle at left, transparent 4px, black 4.5px)",
      clipPath:
        "polygon(0 0,calc(100% - 5px) 0,100% 5px,100% calc(100% - 5px),calc(100% - 5px) 100%,0 100%)",
    },
    _groupEnd: {
      mask: "radial-gradient(circle at right, transparent 4px, black 4.5px)",
      clipPath: "polygon(5px 0,100% 0,100% 100%,5px 100%,0 calc(100% - 5px),0 5px)",
    },
    _groupNext: { borderLeft: "1px dotted" },
  }),
  dashed: css({
    flexWrap: "nowrap",
    gap: "none",
    _groupStart: { mask: "radial-gradient(circle at left, transparent 4px, black 4.5px)" },
    _groupEnd: { mask: "radial-gradient(circle at right, transparent 4px, black 4.5px)" },
    _groupNext: { borderLeft: "1px dashed" },
  }),
}
