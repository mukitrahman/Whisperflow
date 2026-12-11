/**
 * Listen for menu / global-shortcut events from the Electron main process
 * and act on them (open the dictation drawer, open settings, etc).
 * Works as a no-op in tests and plain browsers — window.whisperflow is undefined there.
 */
import { useEffect } from 'react'
import { useNavigate } from 'react-router-dom'

export function useAppCommands(): void {
  const navigate = useNavigate()

  useEffect(() => {
    const api = window.whisperflow
    if (!api) return
    return api.onCommand((command, payload) => {
      if (command === 'toggle-dictation') window.whisperflow?.openDictationDrawer?.()
      if (command === 'navigate' && payload) navigate(payload)
    })
  }, [navigate])
}
