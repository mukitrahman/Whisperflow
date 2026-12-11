/** Left-hand sub-nav shown on every Settings screen. */
import { NavLink } from 'react-router-dom'
import { Headphones, Keyboard, Shield, UserCircle } from 'lucide-react'

interface Item {
  to: string
  label: string
  icon: React.ComponentType<{ className?: string }>
}

const items: Item[] = [
  { to: '/settings/audio', label: 'Audio', icon: Headphones },
  { to: '/settings/shortcuts', label: 'Keyboard shortcuts', icon: Keyboard },
  { to: '/settings/privacy', label: 'Privacy', icon: Shield },
  { to: '/settings/account', label: 'Account', icon: UserCircle }
]

export function SettingsNav() {
  return (
    <aside className="flex w-[200px] flex-shrink-0 flex-col gap-1 border-r border-line bg-sidebar px-3 py-6">
      {items.map((item) => {
        const Glyph = item.icon
        return (
          <NavLink
            key={item.to}
            to={item.to}
            className={({ isActive }) => `wf-nav no-drag ${isActive ? 'wf-nav--active' : ''}`}
          >
            <Glyph className="h-5 w-5" />
            <span>{item.label}</span>
          </NavLink>
        )
      })}
    </aside>
  )
}
