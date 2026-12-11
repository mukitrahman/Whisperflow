import { describe, expect, it } from 'vitest'
import { groupByDay, searchHistory } from '@/lib/history'
import type { HistoryEntry } from '@/data/types'

const now = new Date(2026, 11, 11, 15, 0) // Dec 11 2026, local time
const at = (d: number, h: number) => new Date(2026, 11, d, h, 0).toISOString()
const e = (id: string, createdAt: string, text: string, formats: HistoryEntry['formats'] = ['TXT']): HistoryEntry => ({
  id,
  title: text,
  text,
  createdAt,
  durationSec: 10,
  formats
})

const entries = [
  e('a', at(11, 10), 'design review note'),
  e('b', at(11, 14), 'Q4 planning follow up', ['MD']),
  e('c', at(10, 9), 'sprint planning'),
  e('d', at(6, 9), 'old note')
]

describe('groupByDay', () => {
  it('groups newest first under Today, Yesterday and a date label', () => {
    const groups = groupByDay(entries, now)
    expect(groups.map((g) => g.label)).toEqual(['Today', 'Yesterday', 'Sun, Dec 6'])
    expect(groups[0].entries.map((x) => x.id)).toEqual(['b', 'a'])
  })
})

describe('searchHistory', () => {
  it('matches text case-insensitively', () => {
    expect(searchHistory(entries, 'PLANNING', 'all').map((x) => x.id)).toEqual(['b', 'c'])
  })

  it('filters by format', () => {
    expect(searchHistory(entries, '', 'MD').map((x) => x.id)).toEqual(['b'])
  })
})
