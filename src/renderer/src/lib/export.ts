/**
 * Export formatters (WF-302): Markdown for Notion, plain text for Slack,
 * rich text (RTF) for Google Docs / Word.
 */
import type { HistoryEntry } from '@/data/types'
import { wordCount } from './transcript'

export type ExportFormat = 'md' | 'txt' | 'rtf'

const dateLabel = (iso: string) =>
  new Date(iso).toLocaleString('en-US', { month: 'short', day: 'numeric', year: 'numeric', hour: 'numeric', minute: '2-digit' })

/** Escape the characters RTF treats as control characters. */
const rtfEscape = (s: string) => s.replace(/[\\{}]/g, (c) => `\\${c}`)

function asMarkdown(e: HistoryEntry): string {
  return `# ${e.title}\n\n_${dateLabel(e.createdAt)} · ${wordCount(e.text)} words_\n\n${e.text}`
}

function asText(e: HistoryEntry): string {
  return `${e.title}\n\n${e.text}`
}

function asRtfBody(e: HistoryEntry): string {
  const body = rtfEscape(e.text).split('\n').join('\\par\n')
  return `{\\b ${rtfEscape(e.title)}}\\par\\par\n${body}`
}

/** Format one or more history entries for export. */
export function formatExport(entries: HistoryEntry[], format: ExportFormat): string {
  if (format === 'rtf') {
    const body = entries.map(asRtfBody).join('\\par\\par\n')
    return `{\\rtf1\\ansi\\deff0{\\fonttbl{\\f0 Helvetica;}}\\f0\\fs24\n${body}\n}`
  }
  const one = format === 'md' ? asMarkdown : asText
  return entries.map(one).join('\n\n---\n\n')
}

/** "API rate limiting!" + md → "api-rate-limiting.md". */
export function exportFilename(title: string, format: ExportFormat): string {
  const slug = title
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '')
  return `${slug || 'whisperflow-export'}.${format}`
}

export const MIME_TYPES: Record<ExportFormat, string> = {
  md: 'text/markdown',
  txt: 'text/plain',
  rtf: 'application/rtf'
}
