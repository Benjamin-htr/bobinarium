import { define, type CsstypePreset } from "yumcss/preset"
import { conditions } from "./conditions.ts"
import { globals } from "./globals.ts"
import { guichet, tokens as status, colors, badges } from "@bobinarium/design/tokens"
const { body, mono, book, radius, gutter, gap, small } = guichet
const tokens = define.tokens({
  colors: {
    ...colors,
    fieldHover: "color-mix(in srgb, var(--field-surface) 95%, var(--accent))",
    "ink.solid": badges.ink.solid,
    "ink.contrast": badges.ink.contrast,
    "coral.solid": badges.coral.solid,
    "coral.contrast": badges.coral.contrast,
    "charcoal.solid": badges.charcoal.solid,
    "charcoal.contrast": badges.charcoal.contrast,
    "red.solid": badges.red.solid,
    "red.contrast": badges.red.contrast,
    "sage.solid": badges.sage.solid,
    "sage.contrast": badges.sage.contrast,
    statusInk: status.ink,
    statusPaper: status.paper,
  },

  fonts: { body, mono, book, status: "Helvetica Neue, Arial, sans-serif" },
  radii: { radius, frame: "10px 2px", ticket: "16px", control: "6px", round: "50%" },
  spacing: {
    none: "0",
    gutter,
    gap,
    small,
    ticket: "7px",
    tight: "4px",
    detail: "5px",
    medium: "8px",
    section: "2rem",
  },
})
const colorPalettes = tokens.defineColorPalettes({
  ink: "colors.ink",
  coral: "colors.coral",
  charcoal: "colors.charcoal",
  red: "colors.red",
  sage: "colors.sage",
})
const config: CsstypePreset["_config"] &
  Partial<
    Record<"--icon-width" | "--icon-height" | "--art" | "--width" | "--spacing" | "--shell", string>
  > = {}
export const preset = define.preset(
  { config, tokens },
  {
    strict: true,
    conditions,
    properties: define.properties({
      $all: true,
      color: { $tokens: "colors" },
      backgroundColor: { $tokens: "colors" },
      fontFamily: { $tokens: "fonts" },
      borderRadius: { $tokens: "radii" },
      gap: { $tokens: "spacing" },
    }),
    colorPalettes,
  },
  { globals },
)
