import { css } from "@bobinarium/ui/css"
export const body = css.class({
  margin: "0",
  minHeight: "100svh",
  display: "grid",
  placeItems: "center",
  background: "radial-gradient(ellipse at 50% 32%, #45392c, transparent 70%), #171714",
  color: "statusInk",
  fontFamily: "status",
  padding: "6vw",
})
export const ticket = css.class({
  display: "grid",
  gridTemplateColumns: "2.45fr 1fr",
  width: "min(88vw, 850px)",
  borderRadius: "ticket",
  background: "var(--paper)",
  boxShadow: "0 40px 70px -24px #000b",
  overflow: "hidden",
  stacked: { gridTemplateColumns: "1fr", maxWidth: "430px" },
})
export const feature = css.class({ padding: "clamp(20px, 3vw, 34px)", background: "var(--accent)" })
export const stub = css.class({
  padding: "clamp(20px, 3vw, 34px)",
  borderLeft: "2px dashed #211e1a66",
  stacked: { borderLeft: "0", borderTop: "2px dashed #211e1a66" },
  display: "flex",
  flexDirection: "column",
  alignItems: "center",
  justifyContent: "center",
  textAlign: "center",
})
export const header = css.class({
  font: "bold clamp(10px, 1vw, 12px) monospace",
  letterSpacing: "0.07em",
  display: "flex",
  justifyContent: "space-between",
  gap: "gap",
  paddingBottom: "12px",
  borderBottom: "2px solid",
})
export const footer = css.class({
  font: "bold clamp(10px, 1vw, 12px) monospace",
  letterSpacing: "0.07em",
  display: "flex",
  justifyContent: "space-between",
  gap: "gap",
  paddingTop: "12px",
  borderTop: "2px solid",
})
export const caption = css.class({
  font: "bold clamp(10px, 1vw, 12px) monospace",
  letterSpacing: "0.07em",
  marginBottom: "auto",
})
export const serial = css.class({
  font: "bold clamp(10px, 1vw, 12px) monospace",
  letterSpacing: "0.07em",
})
export const art = css.class({
  height: "clamp(145px, 19vw, 210px)",
  background: "url(/art/reel.svg) center/contain no-repeat",
  margin: "15px auto 0",
})
export const h1 = css.class({
  fontSize: "clamp(44px, 7vw, 86px)",
  margin: "0 0 0.36em",
  lineHeight: 1,
  letterSpacing: "-0.075em",
  stacked: { fontSize: "min(14vw, 68px)" },
  fontWeight: "bold",
  textAlign: "center",
})
export const p = css.class({
  fontSize: "clamp(20px, 2.1vw, 28px)",
  fontWeight: "bold",
  letterSpacing: "-0.045em",
  lineHeight: 1.04,
  maxWidth: "10em",
  margin: "28px 0 20px",
  _before: {
    content: '""',
    display: "block",
    width: "14px",
    height: "14px",
    background: "var(--accent)",
    borderRadius: "round",
    margin: "0 auto var(--space)",
  },
  stacked: {
    maxWidth: "none",
    margin: "20px auto 14px",
    _before: { display: "inline-block", margin: "0 12px 1px 0", width: "10px", height: "10px" },
  },
})
export const online = css.class({
  _before: { background: "#237348", boxShadow: "0 0 0 5px #23734820" },
})
export const checking = css.class({ _before: { background: "#cc881f" } })
export const button = css.class({
  color: "statusPaper",
  background: "var(--ink)",
  padding: "13px 15px",
  border: "none",
  borderRadius: "control",
  cursor: "pointer",
  font: "bold 14px Arial",
  marginBottom: "32px",
  _hover: { background: "#483f33" },
  _focusVisible: { outline: "3px solid var(--accent)", outlineOffset: "3px" },
  _disabled: { opacity: 0.6, cursor: "progress" },
  stacked: { marginBottom: "20px" },
})
export const barcode = css.class({
  height: "36px",
  width: "100%",
  margin: "auto 0 9px",
  background:
    "repeating-linear-gradient( 90deg, var(--ink) 0 2px, transparent 2px 6px, var(--ink) 6px 7px, transparent 7px 10px, var(--ink) 10px 15px, transparent 15px 18px, var(--ink) 18px 21px, transparent 21px 23px )",
  stacked: { height: "24px" },
})
