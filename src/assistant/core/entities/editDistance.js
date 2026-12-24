/** True when one insertion, deletion, substitution or swap turns `a` into `b`. */
export function withinOneEdit(a, b) {
  if (a === b) return true
  if (Math.abs(a.length - b.length) > 1) return false
  let start = 0
  while (start < a.length && a[start] === b[start]) start += 1
  const restA = a.slice(start)
  const restB = b.slice(start)
  return (
    restA.slice(1) === restB.slice(1) || // substitution
    restA.slice(1) === restB || // deletion
    restA === restB.slice(1) || // insertion
    (restA[0] === restB[1] && restA[1] === restB[0] && restA.slice(2) === restB.slice(2)) // swap
  )
}

/** True when `b` is `a` with two neighbouring letters swapped. */
export function isSwap(a, b) {
  return a !== b && a.length === b.length && withinOneEdit(a, b) && [...a].sort().join('') === [...b].sort().join('')
}
