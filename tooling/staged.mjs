import { execFileSync } from "node:child_process"
import { mkdirSync, mkdtempDisposableSync, writeFileSync } from "node:fs"
import { dirname, join, resolve } from "node:path"
import { tmpdir } from "node:os"

// Read the index, including partial hunks, without changing the working tree.
const files = execFileSync("git", ["diff", "--cached", "--name-only", "--diff-filter=ACMR", "-z"], {
  encoding: "utf8",
})
  .split("\0")
  .filter(
    (file) =>
      /\.(?:[cm]?[jt]sx?|jsonc?|ya?ml|css|html|md)$/.test(file) &&
      ![
        "pnpm-lock.yaml",
        "packages/api-client/openapi.json",
        "packages/api-client/src/generated.ts",
      ].includes(file),
  )
if (files.length) {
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
    const run = (tool, args) =>
      execFileSync(resolve("node_modules/.bin", tool), args, {
        cwd: snapshot.path,
        stdio: "inherit",
      })
    run("oxfmt", ["--check", "-c", resolve(".oxfmtrc.json"), "."])
    if (files.some((file) => /\.[cm]?[jt]sx?$/.test(file)))
      run("oxlint", ["-c", resolve("tooling/oxlint-staged.json"), "--disable-nested-config", "."])
  } finally {
    snapshot.remove()
  }
}
