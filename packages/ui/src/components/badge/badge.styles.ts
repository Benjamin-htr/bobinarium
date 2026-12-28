import { css } from "../../styling/css.ts"
export const palettes = {
  ink: css.class({ colorPalette: "ink" }),
  coral: css.class({ colorPalette: "coral" }),
  red: css.class({ colorPalette: "red" }),
  sage: css.class({ colorPalette: "sage" }),
  charcoal: css.class({ colorPalette: "charcoal" }),
}
export const root = css.class({
  display: "inline-flex",
  alignItems: "center",
  fontWeight: 600,
  fontFamily: "mono",
})
export const variants = {
  solid: css.class({
    backgroundColor: "colorPalette.solid",
    color: "colorPalette.contrast",
    padding: "2px 9px 2px 4px",
    clipPath: "polygon(0 0, 100% 0, 100% 75%, calc(100% - 5px) 100%, 0 100%)",
  }),
  outline: css.class({
    backgroundColor: "surface",
    color: "text",
    border: "1px solid",
    padding: "2px 9px 2px 4px",
  }),
  dashed: css.class({
    backgroundColor: "surface",
    color: "text",
    border: "1px dashed",
    padding: "2px 9px 2px 4px",
  }),
  stamp: css.class({
    backgroundColor: "colorPalette.solid",
    color: "colorPalette.contrast",
    transform: "rotate(-6deg)",
    border: "2px solid",
    padding: "1px 3px",
  }),
  subtle: css.class({
    backgroundColor: "colorPalette.solid",
    color: "colorPalette.contrast",
    padding: "2px 9px 2px 4px",
  }),
}
export const markers = {
  none: "",
  single: css.class({
    _before: { content: '""', height: "1em", borderLeft: "2px solid", marginRight: "3px" },
  }),
  double: css.class({
    _before: { content: '""', height: "1em", borderLeft: "3px double", marginRight: "3px" },
  }),
  triple: css.class({
    _before: {
      content: '""',
      height: "1em",
      borderInline: "1px solid",
      width: "5px",
      marginRight: "3px",
      background: "linear-gradient(currentColor, currentColor) center/1px 100% no-repeat",
    },
  }),
  check: css.class({ _before: { content: '"✓"', marginRight: "3px" } }),
  question: css.class({ _before: { content: '"?"', marginRight: "3px" } }),
}
