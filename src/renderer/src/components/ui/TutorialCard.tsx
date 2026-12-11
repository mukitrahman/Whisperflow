/** Flat tutorial tile from the design system: tint, optional tag/duration, play button. */
import { Icon } from './Icon'

interface Props {
  title: string
  description?: string
  tag?: string
  duration?: string
  tone?: 'a' | 'b' | 'c'
  onClick?: () => void
}

const BARS = [10, 18, 28, 20, 14]

export function TutorialCard({ title, description, tag, duration, tone = 'b', onClick }: Props) {
  return (
    <button type="button" onClick={onClick} className={`wf-tut wf-tut--${tone}`}>
      {tag ? <span className="wf-badge wf-badge--accent">{tag}</span> : null}
      {duration ? <span className="wf-tut__time">{duration}</span> : null}
      <h3>{title}</h3>
      {description ? <p>{description}</p> : null}
      <span className="wf-tut__wave" aria-hidden="true">
        {BARS.map((height, i) => (
          <i key={i} style={{ height }} />
        ))}
      </span>
      <span className="wf-tut__play" aria-hidden="true">
        <Icon name="play" size={20} />
      </span>
    </button>
  )
}
