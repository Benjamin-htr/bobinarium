import { css } from "../../styling/css.ts"
export const brand = css.class({
  display: "block",
  width: "min(22rem, 100%)",
  aspectRatio: "5.2",
  background:
    'url("/art/mark.svg") left center/19.23% auto no-repeat, url("/art/word.svg") right center/76.92% auto no-repeat',
  marginBlock: "2rem",
})
