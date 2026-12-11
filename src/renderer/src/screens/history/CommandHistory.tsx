/** Command history list shown in the History module's Commands tab. */
import { useMemo, useState } from 'react'
import { Check, Copy, MessageSquare } from 'lucide-react'
import { Badge } from '@/components/ui/Badge'
import { Button } from '@/components/ui/Button'
import { BrandIcon } from '@/components/ui/BrandIcon'
import { KeyCap } from '@/components/ui/KeyCap'
import { useApp } from '@/store/AppStore'
import type { CommandEntry } from '@/data/types'

const APP_NAMES: Record<string, string> = {
  slack: 'Slack',
  notion: 'Notion',
  gmail: 'Gmail',
  teams: 'Microsoft Teams'
}

const BRANDED_APPS = new Set(['slack', 'notion', 'gmail', 'teams'])

function dayLabel(iso: string): string {
  const date = new Date(iso)
  const today = new Date()
  const yesterday = new Date()
  yesterday.setDate(today.getDate() - 1)
  if (date.toDateString() === today.toDateString()) return 'Today'
  if (date.toDateString() === yesterday.toDateString()) return 'Yesterday'
  return date.toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })
}

export function CommandHistory() {
  const { state } = useApp()
  const [copiedId, setCopiedId] = useState<string | null>(null)

  const groups = useMemo(() => {
    const map = new Map<string, CommandEntry[]>()
    for (const entry of state.commands) {
      const key = dayLabel(entry.createdAt)
      map.set(key, [...(map.get(key) ?? []), entry])
    }
    return [...map.entries()]
  }, [state.commands])

  const copy = async (entry: CommandEntry) => {
    await navigator.clipboard?.writeText(entry.command)
    setCopiedId(entry.id)
    setTimeout(() => setCopiedId(null), 1200)
  }

  if (state.commands.length === 0) {
    return (
      <div className="wf-card p-10 text-center">
        <p className="card-title text-primary">No commands yet</p>
        <p className="body mt-2 flex flex-wrap items-center justify-center gap-2 text-secondary">
          <span>Press</span>
          <KeyCap keys={['⌘', '⌥']} />
          <span>and say “Hey WhisperFlow” to run your first command.</span>
        </p>
      </div>
    )
  }

  return (
    <div className="space-y-8">
      {groups.map(([label, entries]) => (
        <div key={label}>
          <h3 className="label text-secondary">{label}</h3>
          <div className="wf-card wf-list mt-3">
            {entries.map((entry) => (
              <article key={entry.id} className="wf-row">
                <span
                  className={`wf-row__tile ${BRANDED_APPS.has(entry.app) ? 'bg-white' : ''}`}
                >
                  {BRANDED_APPS.has(entry.app) ? (
                    <BrandIcon id={entry.app} className="h-5 w-5" />
                  ) : (
                    <MessageSquare className="h-5 w-5" />
                  )}
                </span>

                <div className="wf-row__body">
                  <div className="flex flex-wrap items-center gap-2">
                    <h3 className="card-title text-primary">{entry.command}</h3>
                    <Badge tone="accent">{APP_NAMES[entry.app] ?? entry.app}</Badge>
                  </div>
                  <p className="body mt-1 text-secondary">{entry.result}</p>
                </div>

                <time className="label flex-shrink-0 text-secondary">
                  {new Date(entry.createdAt).toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit' })}
                </time>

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
              </article>
            ))}
          </div>
        </div>
      ))}
    </div>
  )
}
