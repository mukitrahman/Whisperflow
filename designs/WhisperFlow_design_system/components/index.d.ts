export type IconName = 'home' | 'history' | 'apps' | 'settings' | 'mic' | 'command' | 'gift' | 'building' | 'play' | 'chevronLeft' | 'chevronRight' | 'chevronDown';
export interface IconProps { name: IconName; size?: number; className?: string }
export interface ButtonProps { variant?: 'secondary' | 'primary' | 'ghost'; icon?: IconName; onClick?: () => void; disabled?: boolean; children?: any }
export interface ShortcutKeyProps { children?: any }
export interface CardProps { padded?: boolean; className?: string; children?: any }
export interface ModeCardProps { icon: IconName; title: string; children?: any }
export interface ListRowProps { icon: IconName; title: string; description?: any; action?: any }
export interface NavItemProps { icon: IconName; label: string; active?: boolean; onClick?: () => void }
export interface BadgeProps { tone?: 'neutral' | 'accent'; children?: any }
export interface UsageMeterProps { title: string; rows: { label: string; value: string }[]; progress: number; resetText?: string; plan?: string }
export interface TutorialCardProps { tag?: string; duration?: string; title: string; description?: string; tone?: 'a' | 'b' | 'c' }
