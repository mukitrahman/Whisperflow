/** Settings → Privacy (WF-119, WF-120, WF-121). */
import { useState } from 'react'
import { ShieldCheck } from 'lucide-react'
import { Button } from '@/components/ui/Button'
import { Modal } from '@/components/ui/Modal'
import { Select } from '@/components/ui/Select'
import { Toggle } from '@/components/ui/Toggle'
import { SettingsPage, SettingsRow, SettingsSection } from './SettingsLayout'
import { useApp } from '@/store/AppStore'
import type { RetentionPeriod } from '@/data/types'

const RETENTION: Array<{ value: RetentionPeriod; label: string }> = [
  { value: 'Immediately', label: 'Immediately' },
  { value: '24 hours', label: '24 hours' },
  { value: '7 days', label: '7 days' },
  { value: '30 days', label: '30 days' }
]

export function PrivacySettingsScreen() {
  const { state, dispatch } = useApp()
  const { privacy } = state
  const [deleting, setDeleting] = useState(false)

  const set = (patch: Partial<typeof privacy>) => dispatch({ type: 'setPrivacy', patch })

  return (
    <SettingsPage title="Privacy & Security" description="Control how your data is processed, stored, and protected.">
      <div className="flex items-center gap-3 rounded-xl border border-success/30 bg-success/10 p-4">
        <ShieldCheck className="h-5 w-5 text-success" />
        <div>
          <div className="body-strong text-primary">On-device processing enabled</div>
          <div className="body text-secondary">
            Audio is transcribed locally using Whisper. No audio data leaves your Mac.
          </div>
        </div>
      </div>

      <SettingsSection title="Audio Processing">
        <SettingsRow
          title="On-device transcription"
          description="Process all speech-to-text locally. Audio never leaves your device."
          control={<Toggle checked={privacy.onDevice} onCheckedChange={(v) => set({ onDevice: v })} />}
        />
        <SettingsRow
          title="Auto-delete audio after transcription"
          description="Automatically remove raw audio files once text has been generated."
          control={<Toggle checked={privacy.autoDeleteAudio} onCheckedChange={(v) => set({ autoDeleteAudio: v })} />}
        />
        <SettingsRow
          title="Audio retention period"
          description="How long to keep audio files before auto-deletion (if auto-delete is off)."
          control={
            <Select
              className="w-[160px]"
              value={privacy.retention}
              onChange={(e) => set({ retention: e.target.value as RetentionPeriod })}
              options={RETENTION}
              disabled={privacy.autoDeleteAudio}
            />
          }
        />
      </SettingsSection>

      <SettingsSection title="Data & Training">
        <SettingsRow
          title="Contribute to model improvement"
          description="Allow anonymized transcription data to improve future Whisper models. No audio is shared."
          control={<Toggle checked={privacy.trainingOptIn} onCheckedChange={(v) => set({ trainingOptIn: v })} />}
        />
        <SettingsRow
          title="End-to-end encryption"
          description="All cloud-synced data (history, snippets, settings) is encrypted with your account key."
          control={<Toggle checked={privacy.e2eEncryption} onCheckedChange={(v) => set({ e2eEncryption: v })} />}
        />
      </SettingsSection>

      <SettingsSection title="Transcript Storage">
        <SettingsRow
          title="Store transcripts locally"
          description="Save transcript history on this device for offline access."
          control={<Toggle checked={privacy.storeLocally} onCheckedChange={(v) => set({ storeLocally: v })} />}
        />
        <SettingsRow
          title="Sync transcripts to cloud"
          description="Sync encrypted transcripts across your devices. Requires encryption enabled."
          control={
            <Toggle
              checked={privacy.cloudSync}
              onCheckedChange={(v) => set({ cloudSync: v })}
              aria-label="Sync transcripts to cloud"
            />
          }
        />
      </SettingsSection>

      <section className="rounded-xl border border-danger/30 bg-danger/5 p-6">
        <h2 className="card-title text-danger">Delete all data</h2>
        <p className="body mt-1 text-secondary">
          Permanently delete all transcripts, snippets, and usage history. This action cannot be undone. Your account
          and settings will be preserved.
        </p>
        <Button variant="danger" className="mt-4" onClick={() => setDeleting(true)}>
          Delete all my data
        </Button>
      </section>

      <Modal
        open={deleting}
        onOpenChange={setDeleting}
        title="Delete all data?"
        description="This removes every transcript and snippet from this device."
        footer={
          <>
            <Button variant="secondary" onClick={() => setDeleting(false)}>
              Cancel
            </Button>
            <Button
              variant="danger"
              onClick={() => {
                dispatch({ type: 'deleteAllData' })
                setDeleting(false)
              }}
            >
              Yes, delete everything
            </Button>
          </>
        }
      >
        <p className="body text-secondary">
          You can't undo this. Export anything you'd like to keep before continuing.
        </p>
      </Modal>
    </SettingsPage>
  )
}
