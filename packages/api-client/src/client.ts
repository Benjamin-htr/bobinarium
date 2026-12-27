import { createApiClient, TypedStatusError } from "./generated.ts"

export { TypedStatusError }

export function createClient(origin: string, request: typeof fetch = fetch) {
  return createApiClient(
    {
      fetch: ({ url, method, overrides }) =>
        request(url, { signal: AbortSignal.timeout(8000), ...overrides, method }),
    },
    origin,
  )
}
