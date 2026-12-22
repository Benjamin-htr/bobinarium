export interface Copy {
  readonly id: string
  readonly editionId: string
  readonly workIds: readonly string[]
}

/** One row per holding. A box can reference several works or none identified yet. */
export function countCollection(holdings: readonly Copy[]) {
  const works = new Set<string>()
  const editions = new Set<string>()
  const copies = new Set<string>()
  for (const copy of holdings) {
    copies.add(copy.id)
    editions.add(copy.editionId)
    for (const work of copy.workIds) works.add(work)
  }
  return { works: works.size, editions: editions.size, copies: copies.size }
}
