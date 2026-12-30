import { execFileSync } from "node:child_process"
import { readFileSync, mkdtempDisposableSync, writeFileSync } from "node:fs"
import { tmpdir } from "node:os"
import { join } from "node:path"
import { OpenApi } from "effect/http-api"
import { api } from "../apps/api/src/api.ts"

// Generate both files together so the client always uses the current API definition.
// In --check mode the tracked files stay untouched, even when they are stale.
const snapshot = mkdtempDisposableSync(join(tmpdir(), "bobinarium-"))
try {
  const dir = snapshot.path
  const spec = join(dir, "openapi.json")
  const client = join(dir, "generated.ts")
  writeFileSync(spec, JSON.stringify(OpenApi.fromApi(api), null, 2) + "\n")
  execFileSync("typed-openapi", [spec, "-o", client, "--format"], { stdio: "inherit" })
  for (const [file, target] of [
    [spec, "packages/api-client/openapi.json"],
    [client, "packages/api-client/src/generated.ts"],
  ]) {
    const bytes = readFileSync(file)
    if (process.argv.includes("--check")) {
      if (!readFileSync(target).equals(bytes))
        throw new Error(target + " is stale. Run pnpm api:generate")
    } else writeFileSync(target, bytes)
  }
} finally {
  snapshot.remove()
}
