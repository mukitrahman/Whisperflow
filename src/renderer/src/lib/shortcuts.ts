/**
 * Hotkey recording for Settings → Keyboard Shortcuts (WF-113).
 */

export interface KeyLike {
  key: string
  metaKey: boolean
  shiftKey: boolean
  altKey: boolean
  ctrlKey: boolean
}

const MODIFIER_KEYS = new Set(['Meta', 'Shift', 'Alt', 'Control', 'CapsLock'])

const KEY_NAMES: Record<string, string> = {
  ' ': 'Space',
  ArrowUp: '↑',
  ArrowDown: '↓',
  ArrowLeft: '←',
  ArrowRight: '→',
  Enter: '↩',
  Escape: 'Esc',
  Backspace: '⌫'
}

/**
 * Turn a key press into key caps (["⌘", "⇧", "W"]), or null if it isn't a
 * usable shortcut: a modifier on its own, or a plain letter that would
 * clash with typing. Space and function keys are allowed on their own.
 */
export function comboFromEvent(e: KeyLike): string[] | null {
  if (MODIFIER_KEYS.has(e.key)) return null

  const mods: string[] = []
  if (e.ctrlKey) mods.push('⌃')
  if (e.altKey) mods.push('⌥')
  if (e.metaKey) mods.push('⌘')
  if (e.shiftKey) mods.push('⇧')

  const key = KEY_NAMES[e.key] ?? (e.key.length === 1 ? e.key.toUpperCase() : e.key)
  const standalone = e.key === ' ' || /^F\d{1,2}$/.test(e.key)
  const hasModifier = e.metaKey || e.ctrlKey || e.altKey
  if (!hasModifier && !standalone) return null

  return [...mods, key]
}
