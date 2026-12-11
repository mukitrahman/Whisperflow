/**
 * App-wide keyboard shortcuts:
 * - ⌘K opens Snippets, ⌘, opens Settings.
 * - The ⌘⌥ chord (both pressed and released with no other key) opens the floating
 *   dictation drawer instead of navigating to the Dictation screen.
 *
 * Electron cannot register a modifier-only global hotkey (`globalShortcut.register('Command+Alt')`
 * throws), so the ⌘⌥ chord is handled here and works while the WhisperFlow window is focused.
 */
import { useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { useApp } from '@/store/AppStore'

export function useKeyboardShortcuts(): void {
  const navigate = useNavigate()
  const { state } = useApp()

  useEffect(() => {
    let chordDown = false
    let otherKey = false
    const dialogOpen = () => Boolean(document.querySelector('[role="dialog"]'))

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.metaKey && !e.ctrlKey && !e.altKey) {
        if (e.key === 'k' || e.key === 'K') {
          e.preventDefault()
          if (!dialogOpen()) navigate('/snippets')
        }
        if (e.key === ',') {
          e.preventDefault()
          if (!dialogOpen()) navigate('/settings')
        }
      }

      if (e.metaKey && e.altKey) {
        if (!chordDown) {
          chordDown = true
          otherKey = false
        }
        if (e.key !== 'Meta' && e.key !== 'Alt') otherKey = true
      }
    }

    const onKeyUp = (e: KeyboardEvent) => {
      if (!chordDown) return
      if (e.key === 'Meta' || e.key === 'Alt') {
        if (!otherKey && state.authenticated && state.onboarded && !dialogOpen()) {
          if (window.whisperflow?.openDictationDrawer) window.whisperflow.openDictationDrawer()
          else navigate('/overlay')
        }
        chordDown = false
        otherKey = false
      }
    }

    window.addEventListener('keydown', onKeyDown)
    window.addEventListener('keyup', onKeyUp)
    return () => {
      window.removeEventListener('keydown', onKeyDown)
      window.removeEventListener('keyup', onKeyUp)
    }
  }, [navigate, state.authenticated, state.onboarded])
}
