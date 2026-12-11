/**
 * WF-301, WF-302: searchable, grouped history with per-entry copy and a global export dialog.
 * Used inside the History module's Dictation tab; `hideHeader` drops its own title row.
 */
import { useMemo, useState } from 'react'
import { Check, Copy, Download, Filter, Mic, Search } from 'lucide-react'
import { Badge } from '@/components/ui/Badge'
import { Button } from '@/components/ui/Button'
import { Input } from '@/components/ui/Input'
import { Select } from '@/components/ui/Select'
import { groupByDay, searchHistory, type FormatFilter } from '@/lib/history'
import { formatDuration } from '@/lib/usage'
import { wordCount } from '@/lib/transcript'
import { useApp } from '@/store/AppStore'
import type { HistoryEntry } from '@/data/types'
import { ExportDialog } from './ExportDialog'

const FORMAT_OPTIONS: Array<{ value: FormatFilter; label: string }> = [
  { value: 'all', label: 'All formats' },
  { value: 'MD', label: 'Markdown only' },
  { value: 'TXT', label: 'Plain text only' }
]

export function HistoryPanel({ hideHeader = false }: { hideHeader?: boolean }) {
  const { state } = useApp()
  const [query, setQuery] = useState('')
  const [format, setFormat] = useState<FormatFilter>('all')
  const [copiedId, setCopiedId] = useState<string | null>(null)
  const [exportTarget, setExportTarget] = useState<HistoryEntry[] | null>(null)

  const filtered = useMemo(() => searchHistory(state.history, query, format), [state.history, query, format])
  const groups = useMemo(() => groupByDay(filtered), [filtered])

  const copy = async (entry: HistoryEntry) => {
    await navigator.clipboard?.writeText(entry.text)
    setCopiedId(entry.id)
    setTimeout(() => setCopiedId(null), 1200)
  }

  return (
    <section>
      {hideHeader ? null : (
        <header className="flex items-center justify-between">
          <div>
            <h2 className="title text-primary">History</h2>
            <p className="body mt-1 text-secondary">All your past dictations, saved locally.</p>
          </div>
          <Button variant="secondary" onClick={() => setExportTarget(state.history)} disabled={state.history.length === 0}>
            <Download className="h-4 w-4" /> Export all
          </Button>
        </header>
      )}

      <div className="mt-6 flex items-center gap-3">
        <div className="relative max-w-[420px] flex-1">
          <Search className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-secondary" />
          <Input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search transcripts"
            className="pl-10"
          />
        </div>
        <div className="flex items-center gap-2 text-secondary">
          <Filter className="h-4 w-4" />
          <Select
            value={format}
            onChange={(e) => setFormat(e.target.value as FormatFilter)}
            options={FORMAT_OPTIONS}
            className="w-[180px]"
          />
        </div>
        {hideHeader ? (
          <div className="ml-auto">
            <Button
              variant="secondary"
              onClick={() => setExportTarget(state.history)}
              disabled={state.history.length === 0}
            >
              <Download className="h-4 w-4" /> Export all
            </Button>
          </div>
        ) : null}
      </div>

      {filtered.length === 0 ? (
        <div className="body mt-12 text-center text-secondary">No entries match your search.</div>
      ) : (
        <div className="mt-8 space-y-8">
          {groups.map((group) => (
            <div key={group.label}>
              <h3 className="label text-secondary">{group.label}</h3>
              <div className="wf-card wf-list mt-3">
                {group.entries.map((entry) => (
                  <article key={entry.id} className="wf-row">
                    <span className="wf-row__tile">
                      <Mic className="h-5 w-5" />
                    </span>
                    <time className="label w-20 flex-shrink-0 text-secondary">
                      {new Date(entry.createdAt).toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit' })}
                    </time>
                    <div className="wf-row__body">
                      <h3 className="card-title text-primary">{entry.title}</h3>
                      <p className="body mt-1 line-clamp-2 text-secondary">{entry.text}</p>
                      <div className="label mt-2 flex flex-wrap items-center gap-3 text-secondary">
                        <span>{formatDuration(entry.durationSec)}</span>
                        <span>·</span>
                        <span>{wordCount(entry.text)} words</span>
                        <div className="ml-1 flex items-center gap-1">
                          {entry.formats.map((f) => (
                            <Badge key={f} tone={f === 'MD' ? 'accent' : 'default'}>
                              {f}
                            </Badge>
                          ))}
                        </div>
                      </div>
                    </div>
                    <div className="flex flex-shrink-0 items-center gap-2">
                      <Button variant="ghost" size="sm" onClick={() => copy(entry)}>
                        {copiedId === entry.id ? (
                          <>
                            <Check className="h-4 w-4" /> Copied
                          </>
                        ) : (
                          <>
                            <Copy className="h-4 w-4" /> Copy
                          </>
                        )}
                      </Button>
                      <Button variant="ghost" size="sm" onClick={() => setExportTarget([entry])}>
                        <Download className="h-4 w-4" /> Export
                      </Button>
                    </div>
                  </article>
                ))}
              </div>
            </div>
          ))}
        </div>
      )}

      {exportTarget ? (
        <ExportDialog
          open
          onOpenChange={(open) => !open && setExportTarget(null)}
          entries={exportTarget}
        />
      ) : null}
    </section>
  )
}
