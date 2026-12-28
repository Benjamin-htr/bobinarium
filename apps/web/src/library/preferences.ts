import { Schema } from "effect"
import { defaults, Preferences } from "./model.ts"

const key = "guichet.preferences"
type StorageProvider = () => Pick<Storage, "getItem" | "setItem">
const browserStorage = () => localStorage
const decode = Schema.decodeUnknownSync(Schema.fromJsonString(Preferences))
export function read(provider: StorageProvider = browserStorage) {
  try {
    const value = provider().getItem(key)
    return value === null ? defaults : decode(value)
  } catch {
    return defaults
  }
}
export function save({ density, size }: Preferences, provider: StorageProvider = browserStorage) {
  try {
    provider().setItem(key, JSON.stringify({ density, size }))
  } catch {
    // Private browsing can deny storage. Keep the active model for this session.
  }
}
