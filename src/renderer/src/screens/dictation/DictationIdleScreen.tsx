/** WF-101 — the idle dictation screen with the big mic button and the thin usage banner. */
import { Mic } from 'lucide-react'
import { useNavigate } from 'react-router-dom'
import { StatusBar } from '@/components/dictation/StatusBar'
import { KeyCap } from '@/components/ui/KeyCap'
import { useApp } from '@/store/AppStore'
import { planLimit, usageSummary } from '@/lib/usage'
import { UsageWarningBanner } from './UsageWarning'

export function DictationIdleScreen() {
  const navigate = useNavigate()
  const { state } = useApp()
  const summary = usageSummary(state.usage.usedMinutes, planLimit(state.subscription.plan))

  return (
    <div className="flex h-full flex-col">
      {summary.level !== 'ok' ? <UsageWarningBanner onUpgrade={() => navigate('/billing')} /> : null}
      <div className="flex flex-1 flex-col items-center justify-center p-10">
        <h1 className="text-[18px] font-semibold text-primary">Dictation</h1>
        <p className="mt-1 text-[13.5px] text-secondary">Click the microphone or use your keyboard shortcut.</p>

        <button
          onClick={() => navigate('/dictation/recording')}
          aria-label="Start dictation"
          className="no-drag relative mt-10 flex h-28 w-28 items-center justify-center rounded-full border border-line bg-elevated text-secondary transition hover:border-accent hover:text-accent-text focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent/40"
        >
          <Mic className="h-10 w-10" />
        </button>

        <p className="mt-6 text-[14px] font-medium text-primary">Ready to dictate</p>
        <p className="mt-1 text-[13px] text-secondary">Your words will appear here in real time.</p>

        <div className="mt-6 flex items-center gap-3 text-[12px] text-tertiary">
          Press <KeyCap keys={['⌘', '⌥']} size="sm" /> to start dictating
        </div>
      </div>

      <StatusBar />
    </div>
  )
}
