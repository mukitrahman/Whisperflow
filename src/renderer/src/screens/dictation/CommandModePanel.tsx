/** Command-mode panel shown inside the shared top drawer. */
import { useEffect, useState } from 'react'
import { Check, Mic, X } from 'lucide-react'
import { BrandIcon } from '@/components/ui/BrandIcon'
import { Button } from '@/components/ui/Button'
import { useApp } from '@/store/AppStore'

const COMMANDS = [
  { id: 'slack', label: 'Send the recap to #general in Slack', result: 'Sent to #general in Slack' },
  { id: 'notion', label: 'Create a Notion page from this dictation', result: 'Created “Weekly recap” in Notion' },
  { id: 'gmail', label: 'Draft an email in Gmail', result: 'Draft saved in Gmail' }
]

type Phase = 'listening' | 'heard' | 'done'

interface Props {
  closing: boolean
  onClose: () => void
}

export function CommandModePanel({ closing, onClose }: Props) {
  const { dispatch } = useApp()
  const [phase, setPhase] = useState<Phase>('listening')
  const [result, setResult] = useState('')

  useEffect(() => {
    const timer = setTimeout(() => setPhase('heard'), 1200)
    return () => clearTimeout(timer)
  }, [])

  const run = (command: (typeof COMMANDS)[number]) => {
    dispatch({
      type: 'addCommand',
      entry: {
        id: `cmd-${Date.now()}`,
        command: command.label,
        app: command.id,
        result: command.result,
        createdAt: new Date().toISOString()
      }
    })
    setResult(command.result)
    setPhase('done')
  }

  const title = phase === 'listening' ? 'Listening…' : phase === 'done' ? 'Command complete' : 'Command mode'
  const description = phase === 'listening' ? 'Say “Hey WhisperFlow” to activate command mode.' : 'Heard: “Hey WhisperFlow”'

  return (
    <div
      className={`w-[600px] rounded-xl border border-line bg-surface p-4 ${
        closing ? 'animate-drawer-out' : 'animate-drawer-in'
      }`}
    >
      <div className="flex items-start gap-3">
        <span className="relative flex h-9 w-9 flex-shrink-0 items-center justify-center rounded-full bg-accent-subtle">
          {phase === 'listening' ? (
            <span className="absolute inset-0 animate-pulse-ring rounded-full border border-accent" />
          ) : null}
          {phase === 'done' ? <Check className="h-4 w-4 text-success" /> : <Mic className="h-4 w-4 text-accent" />}
        </span>

        <div className="min-w-0 flex-1">
          <div className="flex items-start justify-between gap-3">
            <div>
              <h2 className="card-title text-primary">{title}</h2>
              <p className="body mt-1 text-secondary">{description}</p>
            </div>
            <button
              aria-label="Close command mode"
              onClick={onClose}
              className="rounded-full p-1.5 text-secondary transition hover:bg-surface-chip hover:text-primary"
            >
              <X className="h-4 w-4" />
            </button>
          </div>

          {phase === 'listening' ? (
            <div className="flex items-center gap-3 py-4">
              <span className="relative flex h-12 w-12 items-center justify-center rounded-full bg-accent-subtle">
                <span className="absolute inset-0 animate-pulse-ring rounded-full border border-accent" />
                <Mic className="h-5 w-5 text-accent" />
              </span>
              <p className="body text-secondary">Listening for the wake word…</p>
            </div>
          ) : phase === 'heard' ? (
            <div className="mt-4 space-y-2">
              <p className="body text-secondary">Command mode is active. Pick an action:</p>
              {COMMANDS.map((command) => (
                <button
                  key={command.id}
                  onClick={() => run(command)}
                  className="flex w-full items-center gap-3 rounded-md border border-line bg-surface-chip p-3 text-left body text-primary transition hover:bg-surface-chip-hover"
                >
                  <BrandIcon id={command.id} className="h-4 w-4 flex-shrink-0" />
                  {command.label}
                </button>
              ))}
            </div>
          ) : (
            <div className="mt-4 flex flex-col items-center gap-3 py-3 text-center">
              <span className="flex h-12 w-12 items-center justify-center rounded-full bg-success/15 text-success">
                <Check className="h-5 w-5" />
              </span>
              <p className="body-strong text-primary">{result}</p>
              <p className="label text-secondary">Simulated for the prototype.</p>
            </div>
          )}

          <div className="mt-4 flex justify-end">
            {phase === 'done' ? (
              <Button variant="primary" size="sm" onClick={onClose}>
                Done
              </Button>
            ) : (
              <Button variant="secondary" size="sm" onClick={onClose}>
                Cancel
              </Button>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
