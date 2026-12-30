import { css } from "../../styling/css.ts"
export const glyphs = {
  check: css.class({ "--art": 'url("/art/check.svg")' }),
  arrow: css.class({ "--art": 'url("/art/arrow.svg")' }),
  pen: css.class({ "--art": 'url("/art/pen.svg")' }),
  photo: css.class({ "--art": 'url("/art/photo.svg")' }),
  plus: css.class({ "--art": 'url("/art/plus.svg")' }),
  minus: css.class({ "--art": 'url("/art/minus.svg")' }),
  grid: css.class({ "--art": 'url("/art/grid.svg")' }),
  list: css.class({ "--art": 'url("/art/list.svg")' }),
  book: css.class({ "--art": 'url("/art/book.svg")' }),
  library: css.class({ "--art": 'url("/art/library.svg")' }),
  explore: css.class({ "--art": 'url("/art/explore.svg")' }),
  profile: css.class({
    "--art": 'url("/art/profile.svg")',
    "--icon-width": "2rem",
    "--icon-height": "2rem",
  }),
  filter: css.class({ "--art": 'url("/art/filter.svg")', "--icon-width": "1.05rem" }),
  down: css.class({ "--art": 'url("/art/down.svg")', "--icon-width": "0.75rem" }),
  close: css.class({ "--art": 'url("/art/close.svg")' }),
  search: css.class({ "--art": 'url("/art/search.svg")' }),
  scan: css.class({
    "--art": 'url("/art/scan.svg")',
    "--icon-width": "1.5rem",
    "--icon-height": "1.5rem",
  }),
  empty: css.class({
    "--art": 'url("/art/empty.svg")',
    "--icon-width": "50%",
    "--icon-height": "auto",
    aspectRatio: "1",
    color: "accent",
  }),
}
export const icon = css.class({
  display: "inline-block",
  background: "currentColor",
  mask: "var(--art) center/contain no-repeat",
  width: "var(--icon-width, 1.28rem)",
  height: "var(--icon-height, 1.28rem)",
  flex: "none",
})
