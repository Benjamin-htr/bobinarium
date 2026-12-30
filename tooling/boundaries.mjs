import { relative, resolve, dirname } from "node:path"
import { readFileSync } from "node:fs"

export function checkImport(file, source, reexport) {
  const [, kind, name, local] = /^(apps|packages)\/([^/]+)\/(.+)$/.exec(file) ?? []
  if (!kind) return
  const root = kind + "/" + name
  if (reexport) {
    // The file doing the re-export must be a public entry point. Its source may be internal.
    const pkg = JSON.parse(readFileSync(root + "/package.json", "utf8"))
    if (!Object.values(pkg.exports ?? {}).includes("./" + local))
      return "Keep re-exports at declared public entry points."
  }
  if (source.startsWith(".")) {
    const target = relative(process.cwd(), resolve(dirname(file), source))
    if (!target.startsWith(root + "/")) return "Import another package via its public exports."
  }
  if (source.startsWith("@bobinarium/")) {
    if (root === "packages/ui" && source === "@bobinarium/design/tokens") return
    if (root === "apps/web" && ["@bobinarium/ui", "@bobinarium/ui/css"].includes(source)) return
    const dependency = source.split("/")[1]
    // API tests use the generated client to exercise the server over HTTP.
    // Allowing that dependency in production would couple the server to its own client.
    if (
      kind === "packages" ||
      ![
        "core",
        ...(name === "web"
          ? ["api-client", "design"]
          : file.endsWith(".test.ts")
            ? ["api-client"]
            : []),
      ].includes(dependency)
    )
      return "This dependency violates the workspace boundary."
  }
}
export default {
  meta: { name: "bobinarium" },
  rules: {
    boundaries: {
      create(context) {
        const file = relative(process.cwd(), context.filename)
        function inspect(node) {
          if (!node.source) return
          const message = checkImport(file, node.source.value, node.type !== "ImportDeclaration")
          if (message) context.report({ node, message })
        }
        return {
          ImportDeclaration: inspect,
          ExportAllDeclaration: inspect,
          ExportNamedDeclaration: inspect,
        }
      },
    },
  },
}
