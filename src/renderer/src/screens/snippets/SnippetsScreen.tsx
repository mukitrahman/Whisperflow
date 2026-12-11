/** WF-201/202/203: snippet grid, with create / edit / delete. */
import { useState } from 'react'
import { Plus, SquareStack } from 'lucide-react'
import { Badge } from '@/components/ui/Badge'
import { Button } from '@/components/ui/Button'
import { useApp } from '@/store/AppStore'
import { SnippetModal } from './SnippetModal'
import type { Snippet } from '@/data/types'

export function SnippetsScreen() {
  const { state } = useApp()
  const [editing, setEditing] = useState<Snippet | null>(null)
  const [creating, setCreating] = useState(false)

  return (
    <div className="flex flex-col">
      <header className="flex items-center justify-between">
        <div>
          <h1 className="title text-primary">Snippets</h1>
          <p className="body mt-1 text-secondary">
            Say a short phrase, insert a long response. Great for repetitive replies.
          </p>
        </div>
        <Button variant="primary" onClick={() => setCreating(true)}>
          <Plus className="h-4 w-4" /> New snippet
        </Button>
      </header>

      {state.snippets.length === 0 ? (
        <EmptyState onCreate={() => setCreating(true)} />
      ) : (
        <div className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
          {state.snippets.map((snippet) => (
            <button
              key={snippet.id}
              onClick={() => setEditing(snippet)}
              className="wf-card wf-card--pad no-drag flex min-h-[180px] flex-col text-left transition hover:-translate-y-px hover:bg-surface-hover"
            >
              <div className="flex items-start justify-between gap-2">
                <div>
                  <h3 className="card-title text-primary">{snippet.name}</h3>
                  <span className="body-strong mt-1 inline-flex rounded-sm bg-surface-chip px-2 py-0.5 text-primary">
                    /{snippet.trigger}
                  </span>
                </div>
                <div className="flex flex-wrap items-center justify-end gap-1">
                  {snippet.quiet ? <Badge tone="muted">Quiet</Badge> : null}
                  <Badge tone={snippet.language === 'EN' ? 'default' : 'accent'}>{snippet.language}</Badge>
                </div>
              </div>
              <p className="body mt-3 line-clamp-3 flex-1 text-secondary">{snippet.content}</p>
              <div className="label mt-4 flex items-center justify-between text-secondary">
                <span>Used {snippet.uses} times</span>
                <span>{snippet.category}</span>
              </div>
            </button>
          ))}
        </div>
      )}

      {creating ? <SnippetModal open onOpenChange={setCreating} /> : null}
      {editing ? <SnippetModal open onOpenChange={(open) => !open && setEditing(null)} snippet={editing} /> : null}
    </div>
  )
}

function EmptyState({ onCreate }: { onCreate: () => void }) {
  return (
    <div className="mt-10 flex flex-col items-center justify-center rounded-xl border border-dashed border-line py-16 text-center">
      <SquareStack className="h-10 w-10 text-secondary" />
      <h3 className="card-title mt-4 text-primary">No snippets yet</h3>
      <p className="body mt-1 max-w-[320px] text-secondary">
        Snippets turn long, repetitive responses into a single spoken phrase. Try one for sign-offs or support
        greetings.
      </p>
      <Button variant="primary" className="mt-5" onClick={onCreate}>
        <Plus className="h-4 w-4" /> Create your first snippet
      </Button>
    </div>
  )
}
