import "@fontsource-variable/dm-sans"
import "@fontsource-variable/fraunces"
import "@fontsource/ibm-plex-mono/600.css"
import { interactions } from "@bobinarium/ui"
document.documentElement.dataset.guichet = ""
document.documentElement.className = interactions
// The fallback is already behind the image. Keep the card dimensions on network errors.
document.addEventListener(
  "error",
  (event) => {
    const image = event.target
    if (image instanceof HTMLImageElement && image.closest(".cover")) {
      image.hidden = true
      image.previousElementSibling?.removeAttribute("aria-hidden")
    }
  },
  true,
)
document.addEventListener(
  "load",
  (event) => {
    const image = event.target
    if (image instanceof HTMLImageElement && image.closest(".cover")) {
      image.hidden = false
      image.previousElementSibling?.setAttribute("aria-hidden", "true")
    }
  },
  true,
)
