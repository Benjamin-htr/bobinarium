// Synthetic operation IDs for the verification experiment.
export function record(ids: number[], id: number): number[] {
  //@ ensures \result.length >= ids.length
  //@ ensures forall(k: nat, k < ids.length ==> \result[k] === ids[k])
  //@ ensures (exists(k: nat, k < ids.length && ids[k] === id)) ==> \result.length === ids.length
  //@ ensures !(exists(k: nat, k < ids.length && ids[k] === id)) ==> (\result.length === ids.length + 1 && \result[ids.length] === id)
  //@ type i nat
  let i = 0
  while (i < ids.length) {
    //@ invariant 0 <= i && i <= ids.length
    //@ invariant forall(k: nat, k < i ==> ids[k] !== id)
    if (ids[i] === id) return ids
    i++
  }
  return [...ids, id]
}
