/** History module: dictation and command histories, behind two tabs. */
import { useState } from 'react'
import { useApp } from '@/store/AppStore'
import { CommandHistory } from './CommandHistory'
import { HistoryPanel } from './HistoryPanel'

type Tab = 'dictation' | 'commands'

export function HistoryScreen() {
  const { state } = useApp()
  const [tab, setTab] = useState<Tab>('dictation')

  const tabs: Array<{ id: Tab; label: string; count: number }> = [
    { id: 'dictation', label: 'Dictation', count: state.history.length },
    { id: 'commands', label: 'Commands', count: state.commands.length }
  ]

  return (
    <div className="flex flex-col gap-6">
      <header>
        <h1 className="title text-primary">History</h1>
        <p className="body mt-1 text-secondary">
          Everything you've dictated, and every command WhisperFlow has run for you.
        </p>
      </header>

      <div
        role="tablist"
        aria-label="History type"
        className="flex w-fit items-center gap-1 rounded-xl border border-line bg-surface p-1"
      >
        {tabs.map((item) => (
          <button
            key={item.id}
            role="tab"
            aria-selected={tab === item.id}
            onClick={() => setTab(item.id)}
            className={`flex items-center gap-2 rounded-md px-4 py-2 body-strong transition ${
              tab === item.id
                ? 'bg-surface-chip text-primary'
                : 'text-secondary hover:text-primary'
            }`}
          >
            {item.label}
            <span className="label rounded-full bg-surface-chip px-2 py-0.5 text-secondary">
              {item.count}
            </span>
          </button>
        ))}
      </div>

      {tab === 'dictation' ? <HistoryPanel hideHeader /> : <CommandHistory />}
    </div>
  )
}
