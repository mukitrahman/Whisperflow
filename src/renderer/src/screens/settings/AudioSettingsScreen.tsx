/** Settings → Audio (WF-112, WF-204, WF-202). */
import { Mic } from 'lucide-react'
import { SettingsPage, SettingsRow, SettingsSection } from './SettingsLayout'
import { Select } from '@/components/ui/Select'
import { Toggle } from '@/components/ui/Toggle'
import { languages, microphones } from '@/data/dummy'
import { useApp } from '@/store/AppStore'

export function AudioSettingsScreen() {
  const { state, dispatch } = useApp()
  const { audio } = state

  return (
    <SettingsPage title="Audio" description="Configure your microphone and transcription preferences.">
      <SettingsSection title="Input">
        <SettingsRow
          title="Input device"
          description="Select which microphone to use for dictation"
          control={
            <Select
              className="w-[240px]"
              value={audio.micId}
              onChange={(e) => dispatch({ type: 'setAudio', patch: { micId: e.target.value } })}
              options={microphones.map((m) => ({ value: m.id, label: m.name }))}
            />
          }
        />
        <SettingsRow
          title="Input volume"
          description="Adjust microphone sensitivity"
          control={
            <div className="flex items-center gap-3">
              <input
                type="range"
                min={0}
                max={100}
                value={audio.inputVolume}
                onChange={(e) => dispatch({ type: 'setAudio', patch: { inputVolume: Number(e.target.value) } })}
                className="h-1 w-[180px] cursor-pointer appearance-none rounded-full bg-surface-chip accent-accent"
              />
              <span className="label w-10 text-right text-secondary">{audio.inputVolume}%</span>
            </div>
          }
        />
        <div className="rounded-lg border border-line bg-surface-chip p-3">
          <div className="label flex items-center gap-2 text-secondary">
            <Mic className="h-4 w-4" />
            Input level
          </div>
          <div className="mt-2 flex items-center gap-0.5">
            {Array.from({ length: 32 }).map((_, i) => (
              <span
                key={i}
                className={`h-2 w-1 rounded-sm ${i < Math.round((audio.inputVolume / 100) * 32) ? 'bg-accent' : 'bg-line'}`}
              />
            ))}
          </div>
        </div>
      </SettingsSection>

      <SettingsSection title="Voice wake">
        <SettingsRow
          title="Wake word (“Hey WhisperFlow”)"
          description="Say the phrase to open command mode and take action in Slack, Notion, Gmail and other apps"
          control={
            <Toggle
              checked={audio.wakeWord}
              onCheckedChange={(v) => dispatch({ type: 'setAudio', patch: { wakeWord: v } })}
            />
          }
        />
      </SettingsSection>

      <SettingsSection title="Processing">
        <SettingsRow
          title="Noise suppression"
          description="Filter background noise during dictation"
          control={
            <Toggle checked={audio.noiseSuppression} onCheckedChange={(v) => dispatch({ type: 'setAudio', patch: { noiseSuppression: v } })} />
          }
        />
        <SettingsRow
          title="Auto-punctuation"
          description="Automatically add periods, commas, and question marks"
          control={
            <Toggle checked={audio.autoPunctuation} onCheckedChange={(v) => dispatch({ type: 'setAudio', patch: { autoPunctuation: v } })} />
          }
        />
        <SettingsRow
          title="Voice activity detection"
          description="Pause automatically when you stop talking"
          control={
            <Toggle checked={audio.voiceActivityDetection} onCheckedChange={(v) => dispatch({ type: 'setAudio', patch: { voiceActivityDetection: v } })} />
          }
        />
        <SettingsRow
          title="Quiet (whisper) mode"
          description="Works when you speak softly, for open offices"
          control={
            <Toggle checked={audio.whisperMode} onCheckedChange={(v) => dispatch({ type: 'setAudio', patch: { whisperMode: v } })} />
          }
        />
      </SettingsSection>

      <SettingsSection title="Language">
        <SettingsRow
          title="Transcription language"
          description="Primary language for speech recognition"
          control={
            <Select
              className="w-[220px]"
              value={audio.language}
              onChange={(e) => dispatch({ type: 'setAudio', patch: { language: e.target.value } })}
              options={languages.map((l) => ({ value: l, label: l }))}
            />
          }
        />
        <SettingsRow
          title="Auto-detect language"
          description="Switch languages automatically mid-sentence (WF-204)"
          control={
            <Toggle checked={audio.autoDetectLanguage} onCheckedChange={(v) => dispatch({ type: 'setAudio', patch: { autoDetectLanguage: v } })} />
          }
        />
      </SettingsSection>
    </SettingsPage>
  )
}
