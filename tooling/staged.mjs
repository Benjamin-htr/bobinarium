import { execFileSync } from "node:child_process"
import { mkdirSync, mkdtempDisposableSync, writeFileSync } from "node:fs"
import { dirname, join, resolve } from "node:path"
import { tmpdir } from "node:os"

// NUL separators preserve paths containing whitespace or newlines.
const files = execFileSync("git", ["diff", "--cached", "--name-only", "--diff-filter=ACMR", "-z"], {
  encoding: "utf8",
})
  .split("\0")
  .filter(
    (file) =>
      /\.(?:[cm]?[jt]sx?|jsonc?|ya?ml|css|html|md)$/.test(file) &&
      // pnpm and the API generator own the formatting of these files.
      ![
        "pnpm-lock.yaml",
        "packages/api-client/openapi.json",
        "packages/api-client/src/generated.ts",
      ].includes(file),
  )
if (files.length) {
  // Read each file from the Git index so unstaged edits in a partially staged
  // file cannot change the result of the hook.
  const snapshot = mkdtempDisposableSync(join(tmpdir(), "bobinarium-index-"))
  try {
    for (const file of files) {
      const path = join(snapshot.path, file)
      mkdirSync(dirname(path), { recursive: true })
      writeFileSync(
        path,
        execFileSync("git", ["show", ":" + file], { maxBuffer: 16 * 1024 * 1024 }),
      )
    }
    // Resolve tools and configs from the workspace, then run them inside the snapshot.
    const run = (tool, args) =>
      execFileSync(resolve("node_modules/.bin", tool), args, {
        cwd: snapshot.path,
        stdio: "inherit",
      })
    run("oxfmt", ["--check", "-c", resolve(".oxfmtrc.json"), "."])
    if (files.some((file) => /\.[cm]?[jt]sx?$/.test(file)))
      run("oxlint", ["-c", resolve("tooling/oxlint-staged.ts"), "--disable-nested-config", "."])
  } finally {
    snapshot.remove()
  }
}
