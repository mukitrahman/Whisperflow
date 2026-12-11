/** WF-302: export to Markdown / Plain / Rich, with clipboard, file download or Notion (simulated). */
import { useState } from 'react'
import { Check, ClipboardCopy, Download, FileCode, FileText, ScrollText, StickyNote } from 'lucide-react'
import { Button } from '@/components/ui/Button'
import { Modal } from '@/components/ui/Modal'
import { exportFilename, formatExport, MIME_TYPES, type ExportFormat } from '@/lib/export'
import { wordCount } from '@/lib/transcript'
import { formatDuration } from '@/lib/usage'
import type { HistoryEntry } from '@/data/types'

interface Props {
  open: boolean
  onOpenChange: (open: boolean) => void
  entries: HistoryEntry[]
}

type Destination = 'clipboard' | 'download' | 'notion'

const FORMATS: Array<{ id: ExportFormat; name: string; ext: string; icon: React.ComponentType<{ className?: string }> }> = [
  { id: 'md', name: 'Markdown', ext: '.md', icon: FileCode },
  { id: 'txt', name: 'Plain Text', ext: '.txt', icon: FileText },
  { id: 'rtf', name: 'Rich Text', ext: '.rtf', icon: ScrollText }
]

const DESTINATIONS: Array<{ id: Destination; name: string; description: string; icon: React.ComponentType<{ className?: string }> }> = [
  { id: 'clipboard', name: 'Save to clipboard', description: 'Copy formatted text to paste anywhere', icon: ClipboardCopy },
  { id: 'download', name: 'Download file', description: 'Save to your Downloads folder', icon: Download },
  { id: 'notion', name: 'Send to Notion', description: 'Create a new page in connected workspace', icon: StickyNote }
]

export function ExportDialog({ open, onOpenChange, entries }: Props) {
  const [format, setFormat] = useState<ExportFormat>('md')
  const [destination, setDestination] = useState<Destination>('clipboard')
  const [status, setStatus] = useState<'idle' | 'done'>('idle')

  const content = formatExport(entries, format)
  const first = entries[0]
  const summary =
    entries.length === 1
      ? `Exporting 1 transcript: “${first.title}” (${wordCount(first.text)} words, ${formatDuration(first.durationSec)})`
      : `Exporting ${entries.length} transcripts`

  const run = async () => {
    if (destination === 'clipboard') {
      await navigator.clipboard?.writeText(content)
    } else if (destination === 'download') {
      const blob = new Blob([content], { type: MIME_TYPES[format] })
      const url = URL.createObjectURL(blob)
      const a = document.createElement('a')
      a.href = url
      a.download = exportFilename(first?.title ?? 'export', format)
      document.body.appendChild(a)
      a.click()
      a.remove()
      URL.revokeObjectURL(url)
    }
    // Notion is simulated.
    setStatus('done')
    setTimeout(() => {
      onOpenChange(false)
      setStatus('idle')
    }, 900)
  }

  return (
    <Modal
      open={open}
      onOpenChange={onOpenChange}
      title="Export transcript"
      description={summary}
      width="max-w-[560px]"
      footer={
        <>
          <Button variant="secondary" onClick={() => onOpenChange(false)}>
            Cancel
          </Button>
          <Button variant="primary" onClick={run} disabled={status === 'done'}>
            {status === 'done' ? (
              <>
                <Check className="h-4 w-4" /> Exported
              </>
            ) : (
              'Export'
            )}
          </Button>
        </>
      }
    >
      <div className="flex flex-col gap-5">
        <section>
          <h3 className="label text-secondary">Format</h3>
          <div className="mt-3 grid grid-cols-3 gap-2">
            {FORMATS.map((f) => {
              const Icon = f.icon
              const active = f.id === format
              return (
                <button
                  key={f.id}
                  onClick={() => setFormat(f.id)}
                  className={`no-drag flex flex-col items-center rounded-lg border p-3 transition ${active ? 'border-accent bg-accent-subtle text-primary' : 'border-line bg-surface text-secondary hover:border-line'}`}
                >
                  <Icon className={`h-5 w-5 ${active ? 'text-accent' : ''}`} />
                  <span className="body-strong mt-2">{f.name}</span>
                  <span className="label mt-0.5 text-secondary">{f.ext}</span>
                </button>
              )
            })}
          </div>
        </section>
        <section>
          <h3 className="label text-secondary">Destination</h3>
          <div className="mt-3 flex flex-col gap-2">
            {DESTINATIONS.map((d) => {
              const Icon = d.icon
              const active = d.id === destination
              return (
                <label
                  key={d.id}
                  className={`no-drag flex cursor-pointer items-center gap-3 rounded-lg border p-3 transition ${active ? 'border-accent bg-accent-subtle' : 'border-line bg-surface hover:border-line'}`}
                >
                  <input
                    type="radio"
                    name="destination"
                    className="sr-only"
                    checked={active}
                    onChange={() => setDestination(d.id)}
                  />
                  <Icon className={`h-4 w-4 ${active ? 'text-accent' : 'text-secondary'}`} />
                  <div className="flex-1">
                    <div className="body-strong text-primary">{d.name}</div>
                    <div className="body text-secondary">{d.description}</div>
                  </div>
                  <span
                    className={`flex h-4 w-4 items-center justify-center rounded-full border ${active ? 'border-accent bg-accent' : 'border-line'}`}
                  >
                    {active ? <span className="h-1.5 w-1.5 rounded-full bg-on-accent" /> : null}
                  </span>
                </label>
              )
            })}
          </div>
        </section>
      </div>
    </Modal>
  )
}
