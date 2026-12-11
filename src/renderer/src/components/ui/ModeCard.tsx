/** A card that teaches one mode, its shortcut and (here) the action that starts it. */
import type { ReactNode } from 'react'
import { Icon, type IconName } from './Icon'

interface Props {
  icon: IconName
  title: string
  children: ReactNode
  action?: ReactNode
  className?: string
}

export function ModeCard({ icon, title, children, action, className = '' }: Props) {
  return (
    <div className={`wf-card wf-card--pad wf-mode ${className}`}>
      <div className="wf-mode__head">
        <Icon name={icon} size={22} />
        <span>{title}</span>
      </div>
      <div className="wf-mode__body">{children}</div>
      {action ? <div className="mt-5">{action}</div> : null}
    </div>
  )
}
