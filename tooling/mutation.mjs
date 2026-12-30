import { fileURLToPath } from "node:url"
import { execFileSync } from "node:child_process"
import {
  existsSync,
  lstatSync,
  mkdirSync,
  mkdtempSync,
  readFileSync,
  realpathSync,
  rmSync,
  symlinkSync,
  writeFileSync,
} from "node:fs"
import { dirname, join, relative, resolve } from "node:path"
import { parseArgs } from "node:util"
import { compareReports } from "./mutation-report.mjs"

const git = (...args) =>
  execFileSync("git", args, { encoding: "utf8", maxBuffer: 16 * 1024 * 1024 })
const paths = (...args) =>
  git(...args)
    .split("\0")
    .filter(Boolean)
const save = (path, data) => writeFileSync(path, JSON.stringify(data, null, 2))
const source = /^(?:(?:apps|packages)\/[^/]+\/src\/|tooling\/pilot\/).*\.ts$/
const snapshotFile =
  /^(?:(?:apps|packages)\/[^/]+\/src\/.*\.(?:[cm]?[jt]sx?|json|css|svg|po)|(?:(?:apps|packages)\/[^/]+\/)?(?:package|tsconfig[^/]*)\.json|apps\/web\/lingui(?:-plugin|\.config)\.ts|vitest\.config\.ts|tooling\/.*\.(?:ts|mjs))$/

function moduleOf(file) {
  if (!source.test(file) || file.startsWith("packages/api-client/")) return
  const parts = file.split("/")
  if (parts[0] === "tooling") return "tooling/pilot"
  return parts.slice(0, parts.length > 4 ? 4 : 3).join("/")
}

// Reuse installed third-party dependencies but keep workspace imports inside the snapshot.
function linkDependencies(root, manifest) {
  const dir = dirname(manifest)
  if (dir === ".") {
    symlinkSync(resolve("node_modules"), join(root, "node_modules"), "junction")
    return
  }
  const pkg = JSON.parse(readFileSync(join(root, manifest), "utf8"))
  for (const [name, version] of Object.entries({ ...pkg.dependencies, ...pkg.devDependencies })) {
    const path = join(dir, "node_modules", name)
    const target = realpathSync(path)
    const local = version.startsWith("workspace:")
    const link = join(root, path)
    mkdirSync(dirname(link), { recursive: true })
    symlinkSync(local ? join(root, relative(".", target)) : target, link, "junction")
  }
}

function run(label, files, modules, output, revision) {
  const selected = files.filter(
    (file) =>
      source.test(file) &&
      !/\.(?:test|d)\.ts$/.test(file) &&
      modules.some((dir) => file.startsWith(dir + "/")),
  )
  const report = join(output, label + ".json")
  if (!selected.length) {
    save(report, { files: {} })
    return { files: {} }
  }
  const root = mkdtempSync(join(output, label + "-"))
  const start = Date.now()
  try {
    for (const file of files.filter((file) => snapshotFile.test(file))) {
      const path = join(root, file)
      mkdirSync(dirname(path), { recursive: true })
      const data = revision ? git("show", revision + ":" + file) : readFileSync(file)
      writeFileSync(path, data)
      if (/^((apps|packages)\/[^/]+\/)?package\.json$/.test(file)) linkDependencies(root, file)
    }
    // Bootstrap only revisions that predate deterministic property testing.
    if (revision && !files.includes("tooling/properties.ts")) {
      mkdirSync(join(root, "tooling"), { recursive: true })
      for (const file of ["vitest.config.ts", "tooling/properties.ts"]) {
        writeFileSync(join(root, file), readFileSync(file))
      }
    }
    save(join(root, "stryker.config.json"), {
      inPlace: true,
      mutate: selected,
      testRunner: "vitest",
      vitest: { related: false },
      plugins: [import.meta.resolve("@stryker-mutator/vitest-runner")],
      concurrency: 2,
      reporters: ["json"],
      jsonReporter: { fileName: "report.json" },
    })
    execFileSync(
      process.execPath,
      [
        fileURLToPath(
          new URL("./bin/stryker.js", import.meta.resolve("@stryker-mutator/core/package.json")),
        ),
        "run",
      ],
      { cwd: root, stdio: "inherit" },
    )
    const data = JSON.parse(readFileSync(join(root, "report.json"), "utf8"))
    save(report, data)
    console.log(label, Date.now() - start, "ms")
    return data
  } finally {
    rmSync(root, { recursive: true, force: true })
  }
}

function main() {
  const { values } = parseArgs({
    options: {
      base: { type: "string", default: "develop" },
      module: { type: "string", multiple: true },
    },
  })
  const ref = git("rev-parse", "--verify", "--end-of-options", values.base + "^{commit}").trim()
  const base = git("merge-base", "HEAD", ref).trim()
  const old = paths("ls-tree", "-rz", "--name-only", base)
  const current = paths("ls-files", "-z", "--cached", "--others", "--exclude-standard").filter(
    (file) => snapshotFile.test(file) && existsSync(file) && lstatSync(file).isFile(),
  )
  const changed = [
    ...paths("diff", "--name-only", "--no-renames", "-z", base),
    ...paths("ls-files", "-z", "--others", "--exclude-standard"),
  ]
  const modules = [...new Set([...changed.map(moduleOf).filter(Boolean), ...(values.module ?? [])])]
  console.log("Base", base, "Modules", modules)
  if (!modules.length) {
    console.log(
      "No changed TypeScript modules detected. Use --module <directory> for indirect changes.",
    )
    return
  }
  for (const dir of modules) {
    if (![...old, ...current].some((file) => source.test(file) && file.startsWith(dir + "/")))
      throw new Error("Unknown module " + dir)
  }
  mkdirSync(".tmp/mutations", { recursive: true })
  const output = mkdtempSync(resolve(".tmp/mutations/run-"))
  console.log("Local reports", relative(".", output))
  const before = run("before", old, modules, output, base)
  const after = run("after", current, modules, output)
  const result = compareReports(before, after)
  save(join(output, "review.json"), { base, modules, ...result })
  console.table(result.review)
  if (result.incomplete.length) throw new Error("Incomplete mutation run. Inspect review.json")
  if (result.review.length) {
    console.error(
      "Review required. Resolve findings or obtain an independent verdict before finishing.",
    )
    process.exitCode = 1
  }
}
try {
  main()
} catch (error) {
  console.error("Mutation comparison incomplete:", error.message)
  process.exitCode = 2
}
