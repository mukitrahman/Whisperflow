/** The product icon set as Lucide line icons at the design system's 1.5px stroke. */
import {
  Building2,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Command,
  Gift,
  History,
  House,
  LayoutGrid,
  Mic,
  Play,
  Settings
} from 'lucide-react'

export type IconName =
  | 'home'
  | 'history'
  | 'apps'
  | 'settings'
  | 'mic'
  | 'command'
  | 'gift'
  | 'building'
  | 'play'
  | 'chevronLeft'
  | 'chevronRight'
  | 'chevronDown'

const ICONS = {
  home: House,
  history: History,
  apps: LayoutGrid,
  settings: Settings,
  mic: Mic,
  command: Command,
  gift: Gift,
  building: Building2,
  play: Play,
  chevronLeft: ChevronLeft,
  chevronRight: ChevronRight,
  chevronDown: ChevronDown
} satisfies Record<IconName, typeof House>

interface Props {
  name: IconName
  size?: number
  className?: string
}

export function Icon({ name, size = 20, className = '' }: Props) {
  const Glyph = ICONS[name]
  return (
    <Glyph
      width={size}
      height={size}
      strokeWidth={1.5}
      className={`wf-icon ${className}`}
      aria-hidden="true"
    />
  )
}
