/** WF-123, WF-404: a thin, non-blocking banner when the free-plan cap is near or reached. */
import { AlertTriangle } from 'lucide-react'
import { planLimit, usageSummary } from '@/lib/usage'
import { useApp } from '@/store/AppStore'

export function UsageWarningBanner({ onUpgrade }: { onUpgrade: () => void }) {
  const { state } = useApp()
  const s = usageSummary(state.usage.usedMinutes, planLimit(state.subscription.plan))
  const reached = s.level === 'exceeded'

  return (
    <div className="flex items-center justify-between gap-3 border-b border-warning/30 bg-warning/10 px-6 py-2 text-[13px]">
      <div className="flex items-center gap-2 text-warning">
        <AlertTriangle className="h-4 w-4" />
        <span>
          {reached ? 'Usage limit reached.' : 'Usage limit approaching.'} You've used {s.used} of {s.limit} free
          minutes this month.
        </span>
      </div>
      <button onClick={onUpgrade} className="no-drag text-[13px] font-medium text-accent-text hover:underline">
        Upgrade for unlimited →
      </button>
    </div>
  )
}
