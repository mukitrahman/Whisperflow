import { describe, expect, it } from 'vitest'
import { exportFilename, formatExport } from '@/lib/export'
import type { HistoryEntry } from '@/data/types'

const entry: HistoryEntry = {
  id: 'h1',
  title: 'API rate limiting',
  text: 'We should use a token bucket.\n1. Burst {safe}',
  createdAt: '2026-12-11T14:14:00.000Z',
  durationSec: 102,
  formats: ['MD']
}

describe('formatExport', () => {
  it('markdown: heading, metadata line, body', () => {
    const md = formatExport([entry], 'md')
    expect(md).toMatch(/^# API rate limiting\n\n_.+ · 8 words_\n\nWe should use a token bucket\./)
  })

  it('plain text: title line then body, no markdown syntax', () => {
    expect(formatExport([entry], 'txt')).toBe('API rate limiting\n\nWe should use a token bucket.\n1. Burst {safe}')
  })

  it('rich text: a valid RTF document with braces escaped and a bold title', () => {
    const rtf = formatExport([entry], 'rtf')
    expect(rtf.startsWith('{\\rtf1')).toBe(true)
    expect(rtf.endsWith('}')).toBe(true)
    expect(rtf).toContain('{\\b API rate limiting}')
    expect(rtf).toContain('Burst \\{safe\\}')
    expect(rtf).toContain('\\par')
  })

  it('joins several entries with a separator', () => {
    expect(formatExport([entry, { ...entry, title: 'Two' }], 'txt')).toContain('\n\n---\n\nTwo')
  })
})

describe('exportFilename', () => {
  it('slugifies the title and adds the extension', () => {
    expect(exportFilename('API rate limiting!', 'md')).toBe('api-rate-limiting.md')
    expect(exportFilename('', 'txt')).toBe('whisperflow-export.txt')
  })
})
