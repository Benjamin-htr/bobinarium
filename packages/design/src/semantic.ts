import { guichet as raw } from "./values.ts"

// These roles can evolve independently even when they currently share a swatch.
export const colors = {
  canvas: raw.paper,
  text: raw.ink,
  surface: raw.sheet,
  inverse: raw.ink,
  onInverse: raw.paper,
  accent: raw.coral,
  onAccent: raw.ink,
  emphasis: raw.stamp,
  backdrop: raw.scrim,
  fieldSurface: raw.sheet,
  fieldText: raw.ink,
  fieldFocus: raw.ink,
  fieldCaret: raw.stamp,
  fieldAction: raw.paper,
} as const

export const badges = {
  ink: { solid: raw.ink, contrast: raw.sheet },
  coral: { solid: raw.coral, contrast: raw.ink },
  charcoal: { solid: raw.graphite, contrast: raw.sheet },
  red: { solid: raw.sheet, contrast: raw.stamp },
  sage: { solid: raw.positive, contrast: raw.success },
} as const
