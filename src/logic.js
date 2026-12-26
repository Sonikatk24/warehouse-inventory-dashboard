export function groupBy(rows, key) {
  const out = {}
  for (const r of rows) out[r[key]] = (out[r[key]] || 0) + r.value
  return Object.entries(out).sort((a, b) => b[1] - a[1])
}

export const total = rows => rows.reduce((s, r) => s + r.value, 0)
