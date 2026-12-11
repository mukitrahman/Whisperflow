/** Small pill for formats, plans and status labels. Uppercase is handled by .wf-badge. */
import type { ReactNode } from 'react'

export type BadgeTone = 'default' | 'accent' | 'success' | 'warning' | 'danger' | 'muted'

const tones: Record<BadgeTone, string> = {
  default: 'wf-badge',
  accent: 'wf-badge wf-badge--accent',
  success: 'wf-badge wf-badge--success',
  warning: 'wf-badge wf-badge--warning',
  danger: 'wf-badge wf-badge--danger',
  muted: 'wf-badge opacity-70'
}

interface Props {
  children: ReactNode
  tone?: BadgeTone
  className?: string
}

export function Badge({ children, tone = 'default', className = '' }: Props) {
  return <span className={`${tones[tone]} ${className}`}>{children}</span>
}
