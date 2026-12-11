/**
 * History list helpers: grouping by day and search/filter (WF-301).
 */
import type { HistoryEntry, HistoryFormat } from '@/data/types'

export interface DayGroup {
  label: string
  entries: HistoryEntry[]
}

const dayKey = (d: Date) => `${d.getFullYear()}-${d.getMonth()}-${d.getDate()}`

/** Group entries by local day, newest first: "Today", "Yesterday", then "Sun, Dec 6". */
export function groupByDay(entries: HistoryEntry[], now = new Date()): DayGroup[] {
  const yesterday = new Date(now)
  yesterday.setDate(now.getDate() - 1)

  const label = (d: Date) => {
    if (dayKey(d) === dayKey(now)) return 'Today'
    if (dayKey(d) === dayKey(yesterday)) return 'Yesterday'
    return d.toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric' })
  }

  const sorted = [...entries].sort((a, b) => b.createdAt.localeCompare(a.createdAt))
  const groups: DayGroup[] = []
  for (const entry of sorted) {
    const l = label(new Date(entry.createdAt))
    const last = groups[groups.length - 1]
    if (last?.label === l) last.entries.push(entry)
    else groups.push({ label: l, entries: [entry] })
  }
  return groups
}

export type FormatFilter = 'all' | HistoryFormat

/** Case-insensitive text search plus an optional format filter. Keeps the input order. */
export function searchHistory(entries: HistoryEntry[], query: string, filter: FormatFilter): HistoryEntry[] {
  const q = query.trim().toLowerCase()
  return entries.filter(
    (e) =>
      (filter === 'all' || e.formats.includes(filter)) &&
      (!q || e.text.toLowerCase().includes(q) || e.title.toLowerCase().includes(q))
  )
}
