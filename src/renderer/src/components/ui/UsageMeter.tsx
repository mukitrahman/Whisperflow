/** Compact sidebar usage card: rows, a thin accent bar, reset text and plan badge. */
interface Props {
  title: string
  rows: { label: string; value: string }[]
  /** 0 to 1. */
  progress: number
  resetText?: string
  plan?: string
  className?: string
}

export function UsageMeter({ title, rows, progress, resetText, plan, className }: Props) {
  const width = `${Math.max(0, Math.min(1, progress)) * 100}%`
  return (
    <div className={`wf-usage ${className ?? ''}`}>
      <div className="wf-usage__title">{title}</div>
      {rows.map((row) => (
        <div key={row.label} className="wf-usage__row">
          <span>{row.label}</span>
          <span>{row.value}</span>
        </div>
      ))}
      <div className="wf-usage__bar">
        <i style={{ width }} />
      </div>
      <div className="wf-usage__foot">
        <span>{resetText}</span>
        {plan ? <span className="wf-badge">{plan}</span> : null}
      </div>
    </div>
  )
}
