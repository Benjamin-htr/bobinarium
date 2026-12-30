import { translators } from "../i18n/translator.ts"
import { messages as en } from "../locales/en/library.po"
import { messages as fr } from "../locales/fr/library.po"

export const translatorFor = translators({ en, fr })
