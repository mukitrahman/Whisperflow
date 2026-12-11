/** Left-hand nav shown on every authenticated screen. */
import { NavLink } from 'react-router-dom'
import { History, House, LayoutGrid, Settings, SquareStack } from 'lucide-react'
import { WhisperFlowLogo } from '@/components/brand/WhisperFlowLogo'
import { UsageMeter } from '@/components/ui/UsageMeter'
import { planLimit, usageSummary } from '@/lib/usage'
import { useApp } from '@/store/AppStore'

interface NavItem {
  to: string
  label: string
  icon: React.ComponentType<{ className?: string }>
}

const mainNav: NavItem[] = [
  { to: '/home', label: 'Home', icon: House },
  { to: '/history', label: 'History', icon: History },
  { to: '/snippets', label: 'Snippets', icon: SquareStack },
  { to: '/apps', label: 'Apps', icon: LayoutGrid },
  { to: '/settings', label: 'Settings', icon: Settings }
]

function NavRow({ item }: { item: NavItem }) {
  const Glyph = item.icon
  return (
    <NavLink
      to={item.to}
      className={({ isActive }) => `wf-nav no-drag ${isActive ? 'wf-nav--active' : ''}`}
    >
      <Glyph className="h-5 w-5" />
      <span>{item.label}</span>
    </NavLink>
  )
}

export function AppSidebar() {
  const { state } = useApp()
  const initials = state.user.firstName.charAt(0) + state.user.lastName.charAt(0)
  const limit = planLimit(state.subscription.plan)
  const summary = usageSummary(state.usage.usedMinutes, limit)
  const progress = limit ? summary.used / limit : 0
  const days = Math.max(
    0,
    Math.ceil((new Date(state.usage.cycleEnd).getTime() - Date.now()) / 86_400_000)
  )
  const resetText = `Resets in ${days} day${days === 1 ? '' : 's'}`

  return (
    <aside className="flex w-[260px] flex-shrink-0 flex-col border-r border-line bg-sidebar">
      <div className="drag flex items-center px-5 pb-5 pt-10">
        <WhisperFlowLogo className="h-6 w-auto" />
      </div>

      <nav className="flex flex-1 flex-col gap-1 px-4">
        {mainNav.map((item) => (
          <NavRow key={item.to} item={item} />
        ))}
      </nav>

      <div className="mt-3 border-t border-line px-4 py-4">
        <NavLink to="/billing" aria-label="Usage and billing" className="no-drag block transition hover:opacity-90">
          {({ isActive }) => (
            <UsageMeter
              className={isActive ? 'border-accent' : undefined}
              title="This month"
              rows={[
                {
                  label: 'Dictation',
                  value: limit === null ? `${summary.used} min` : `${summary.used} / ${limit} min`
                }
              ]}
              progress={progress}
              resetText={resetText}
              plan={state.subscription.plan}
            />
          )}
        </NavLink>

        <NavLink
          to="/settings/account"
          className="no-drag mt-3 flex items-center gap-2.5 rounded-md px-2 py-1.5 transition hover:bg-surface-hover"
        >
          <div className="flex h-8 w-8 items-center justify-center rounded-lg border border-line bg-surface-chip text-[12px] font-semibold text-primary">
            {initials}
          </div>
          <div className="min-w-0">
            <div className="body-strong truncate text-primary">
              {state.user.firstName} {state.user.lastName}
            </div>
            <div className="label truncate text-secondary">
              {state.subscription.plan.charAt(0).toUpperCase() + state.subscription.plan.slice(1)} plan
            </div>
          </div>
        </NavLink>
      </div>
    </aside>
  )
}
