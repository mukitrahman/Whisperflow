/** Keyboard keys, one .wf-key per key, joined by a muted plus sign. */
import { Fragment } from 'react'

interface Props {
  keys: string[]
  size?: 'sm' | 'md'
  /** Symbols only, for tight cards. The full label stays available to assistive tech. */
  compact?: boolean
}

const LABELS: Record<string, string> = {
  '⌘': '⌘ Command',
  '⌥': '⌥ Option',
  '⇧': '⇧ Shift',
  '⌃': '⌃ Control',
  Space: 'Space'
}

export function KeyCap({ keys, size = 'md', compact = false }: Props) {
  return (
    <span
      className={`inline-flex items-center ${compact ? 'flex-nowrap gap-1' : 'flex-wrap gap-2'}`}
      data-size={size}
    >
      {keys.map((k, i) => {
        const label = LABELS[k] ?? k
        return (
          <Fragment key={`${k}-${i}`}>
            <kbd
              className={`wf-key ${compact ? 'wf-key--compact' : ''}`}
              aria-label={compact ? label : undefined}
              title={compact ? label : undefined}
            >
              {compact ? k : label}
            </kbd>
            {i < keys.length - 1 ? <span className="text-secondary">+</span> : null}
          </Fragment>
        )
      })}
    </span>
  )
}
