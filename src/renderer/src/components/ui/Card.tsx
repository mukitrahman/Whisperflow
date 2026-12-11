/** Base surface for grouped content: surface fill, hairline border, radius-xl. */
import type { HTMLAttributes, ReactNode } from 'react'

interface Props extends HTMLAttributes<HTMLDivElement> {
  padded?: boolean
  children: ReactNode
}

export function Card({ padded = true, className = '', children, ...rest }: Props) {
  return (
    <div className={`wf-card ${padded ? 'wf-card--pad' : ''} ${className}`} {...rest}>
      {children}
    </div>
  )
}
