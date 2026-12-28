import { css } from "./css.ts"
export const interactions = css.class({
  _buttonNotDisabledActive: { transform: "translateY(3px)", boxShadow: "none" },
  still: { _buttonNotDisabledActive: { transform: "none" } },
  motion: {
    _button: { transition: "filter 160ms, transform 120ms ease-out" },
    _buttonNotDisabledHover: { filter: "brightness(0.93)" },
  },
})
