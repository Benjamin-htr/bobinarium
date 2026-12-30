import "yumcss:css"

if (location.pathname === "/status") {
  document.documentElement.lang = "en"
  document.title = "Bobinarium · Service status"
  await import("./status.ts")
} else {
  await import("./presentation.ts")
  if (import.meta.env.DEV && location.pathname === "/guichet") {
    await import("./mount-catalogue.ts")
  } else {
    await import("./library/screen.ts")
  }
}
