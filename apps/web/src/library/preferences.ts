import { Schema } from "effect"
import { defaults, Preferences } from "./model.ts"

const key = "bobinarium.preferences"
const legacyKey = "guichet.preferences"
type StorageProvider = () => Pick<Storage, "getItem" | "setItem">
const browserStorage = () => localStorage
const decode = Schema.decodeUnknownSync(
  Schema.fromJsonString(
    Schema.Struct({
      ...Preferences.fields,
      language: Schema.optionalKey(Preferences.fields.language),
    }),
  ),
)
export function read(provider: StorageProvider = browserStorage) {
  try {
    const storage = provider()
    const value = storage.getItem(key) ?? storage.getItem(legacyKey)
    return value === null ? defaults : { ...defaults, ...decode(value) }
  } catch {
    return defaults
  }
}
export function save(
  { density, size, language }: Preferences,
  provider: StorageProvider = browserStorage,
) {
  try {
    provider().setItem(key, JSON.stringify({ density, size, language }))
  } catch {
    // Private browsing can deny storage. Keep the active model for this session.
  }
}
