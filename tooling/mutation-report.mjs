// IDs are local to a Stryker run. Match the edit and its source context instead.
function indexReport(report) {
  const groups = new Map()
  for (const [file, { source, mutants }] of Object.entries(report.files)) {
    const lines = source.split("\n")
    for (const { id, status, mutatorName, replacement, location } of mutants) {
      const { start, end } = location
      const context = lines.slice(start.line - 1, end.line).join("\n")
      const key = JSON.stringify([
        file,
        mutatorName,
        context,
        start.column,
        end.column,
        replacement,
      ])
      const group = groups.get(key) ?? []
      group.push({ file, id, status, line: start.line, mutatorName, replacement })
      groups.set(key, group)
    }
  }
  return groups
}

export function compareReports(before, after) {
  const previous = indexReport(before)
  const review = []
  const incomplete = []
  const errors = new Set(["CompileError", "RuntimeError", "Pending"])
  for (const group of previous.values()) {
    for (const mutation of group) {
      if (errors.has(mutation.status)) incomplete.push({ ...mutation, run: "before" })
    }
  }
  for (const [key, mutations] of indexReport(after)) {
    const matches = previous.get(key) ?? []
    for (const mutation of mutations) {
      if (mutation.status === "Killed") continue
      if (!["Survived", "NoCoverage", "Timeout"].includes(mutation.status)) {
        incomplete.push(mutation)
        continue
      }
      const ambiguous = matches.length > 0 && (matches.length > 1 || mutations.length > 1)
      const unchanged = before.files[mutation.file]?.source === after.files[mutation.file].source
      const prior = unchanged
        ? matches.find((item) => item.line === mutation.line)?.status
        : ambiguous
          ? "ambiguous"
          : matches[0]?.status
      if (prior !== mutation.status) review.push({ ...mutation, prior: prior ?? "new or moved" })
    }
  }
  return { review, incomplete }
}
