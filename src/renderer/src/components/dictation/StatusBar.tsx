/** The bottom status bar on every dictation screen: mic, language, model, remaining minutes. */
import { Clock, Languages, Mic, Cpu } from 'lucide-react'
import { microphones } from '@/data/dummy'
import { planLimit, usageSummary } from '@/lib/usage'
import { useApp } from '@/store/AppStore'

export function StatusBar() {
  const { state } = useApp()
  const mic = microphones.find((m) => m.id === state.audio.micId) ?? microphones[0]
  const summary = usageSummary(state.usage.usedMinutes, planLimit(state.subscription.plan))

  return (
    <div className="label flex items-center justify-between border-t border-line bg-surface px-6 py-2 text-secondary">
      <div className="flex items-center gap-5">
        <span className="flex items-center gap-1.5">
          <Mic className="h-3.5 w-3.5" />
          {mic.name}
        </span>
        <span className="flex items-center gap-1.5">
          <Languages className="h-3.5 w-3.5" />
          {state.audio.language}
        </span>
        <span className="flex items-center gap-1.5">
          <Cpu className="h-3.5 w-3.5" />
          Whisper v3
        </span>
      </div>
      <span className="flex items-center gap-1.5">
        <Clock className="h-3.5 w-3.5" />
        {summary.remaining === null ? 'Unlimited' : `${summary.remaining} min`} remaining this month
      </span>
    </div>
  )
}
