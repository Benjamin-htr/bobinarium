import { setupI18n, type Messages } from "@lingui/core"
import type { Locale } from "./locale.ts"

export function translators(messages: Record<Locale, Messages>) {
  const instances = {
    fr: setupI18n({ locale: "fr", messages }),
    en: setupI18n({ locale: "en", messages }),
  }
  return (locale: Locale) => instances[locale]
}
