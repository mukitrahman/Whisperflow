/** Settings → Keyboard Shortcuts (WF-113). Click Edit, press a new combo. */
import { useEffect, useMemo, useState } from 'react'
import { RotateCcw } from 'lucide-react'
import { Button } from '@/components/ui/Button'
import { KeyCap } from '@/components/ui/KeyCap'
import { SettingsPage, SettingsRow, SettingsSection } from './SettingsLayout'
import { comboFromEvent } from '@/lib/shortcuts'
import { useApp } from '@/store/AppStore'
import type { ShortcutGroup } from '@/data/types'

const GROUPS: ShortcutGroup[] = ['Dictation', 'AI Features', 'Navigation']

export function ShortcutsSettingsScreen() {
  const { state, dispatch } = useApp()
  const [recordingId, setRecordingId] = useState<string | null>(null)
  const grouped = useMemo(
    () => GROUPS.map((group) => ({ group, items: state.shortcuts.filter((s) => s.group === group) })),
    [state.shortcuts]
  )

  // While recording, listen for the next real key chord anywhere on the page.
  useEffect(() => {
    if (!recordingId) return
    const handler = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setRecordingId(null)
        return
      }
      const combo = comboFromEvent(e)
      if (!combo) return
      e.preventDefault()
      dispatch({ type: 'setShortcut', id: recordingId, keys: combo })
      setRecordingId(null)
    }
    window.addEventListener('keydown', handler)
    return () => window.removeEventListener('keydown', handler)
  }, [recordingId, dispatch])

  return (
    <SettingsPage title="Keyboard shortcuts" description="Customize hotkeys for dictation, navigation, and AI features.">
      {grouped.map(({ group, items }) => (
        <SettingsSection key={group} title={group}>
          {items.map((shortcut) => (
            <SettingsRow
              key={shortcut.id}
              title={shortcut.label}
              description="Press Edit, then press the keys you want to assign"
              control={
                <div className="flex items-center gap-3">
                  {recordingId === shortcut.id ? (
                    <span className="flex items-center gap-2 rounded-md border border-accent bg-accent-subtle px-3 py-1.5 text-[12px] text-accent-text">
                      <span className="h-2 w-2 animate-pulse rounded-full bg-accent" />
                      Press new shortcut…
                    </span>
                  ) : (
                    <KeyCap keys={shortcut.keys} />
                  )}
                  <Button
                    variant={recordingId === shortcut.id ? 'danger' : 'secondary'}
                    size="sm"
                    onClick={() => setRecordingId((id) => (id === shortcut.id ? null : shortcut.id))}
                  >
                    {recordingId === shortcut.id ? 'Cancel' : 'Edit'}
                  </Button>
                </div>
              }
            />
          ))}
        </SettingsSection>
      ))}

      <div className="wf-card flex items-center justify-between p-4">
        <div className="body text-secondary">Reset all shortcuts to default values</div>
        <Button variant="secondary" size="sm" onClick={() => dispatch({ type: 'resetShortcuts' })}>
          <RotateCcw className="h-4 w-4" /> Reset defaults
        </Button>
      </div>
    </SettingsPage>
  )
}
