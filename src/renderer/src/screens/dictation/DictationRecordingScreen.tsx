/**
 * WF-101/102/107/110: active recording with live transcript, voice commands panel,
 * session stats, and the Copy / Rephrase / Undo / Send action bar.
 */
import { useEffect, useMemo, useRef, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Clock3, Copy, Mic, Square, Undo2, Wand2, Send, Volume2, Hash, Gauge, Check, X } from 'lucide-react'
import { Button } from '@/components/ui/Button'
import { StatusBar } from '@/components/dictation/StatusBar'
import { useApp } from '@/store/AppStore'
import { useDictation } from './useDictation'
import { cleanTranscript, titleFrom, wordCount } from '@/lib/transcript'
import { formatClock } from '@/lib/usage'
import type { HistoryEntry } from '@/data/types'

const voiceCommands = [
  { phrase: 'new line', note: 'Insert line break' },
  { phrase: 'period', note: 'End sentence' },
  { phrase: 'select all', note: 'Highlight transcript' },
  { phrase: 'undo that', note: 'Revert last action' },
  { phrase: 'stop', note: 'Pause recording' }
]

export function DictationRecordingScreen() {
  const navigate = useNavigate()
  const { state, dispatch } = useApp()
  const dictation = useDictation()
  const [justCopied, setJustCopied] = useState(false)
  const [sent, setSent] = useState(false)
  const scrollRef = useRef<HTMLDivElement>(null)

  // Auto-start on mount; auto-scroll the transcript as new words arrive.
  useEffect(() => {
    dictation.start()
    return dictation.stop
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  useEffect(() => {
    scrollRef.current?.scrollTo({ top: scrollRef.current.scrollHeight, behavior: 'smooth' })
  }, [dictation.transcript])

  const cleaned = useMemo(() => cleanTranscript(dictation.transcript), [dictation.transcript])

  const finish = (): HistoryEntry => {
    dictation.stop()
    const entry: HistoryEntry = {
      id: `hi-${Date.now()}`,
      title: titleFrom(cleaned) || 'Untitled dictation',
      text: cleaned,
      createdAt: new Date().toISOString(),
      durationSec: dictation.seconds,
      formats: state.audio.autoPunctuation ? ['MD', 'TXT'] : ['TXT']
    }
    dispatch({ type: 'addHistory', entry })
    dispatch({ type: 'addUsageMinutes', minutes: Math.ceil(dictation.seconds / 60) })
    return entry
  }

  const copy = async () => {
    await navigator.clipboard?.writeText(cleaned)
    setJustCopied(true)
    setTimeout(() => setJustCopied(false), 1400)
  }

  const send = () => {
    finish()
    setSent(true)
    setTimeout(() => navigate('/dictation'), 900)
  }

  const rephrase = () => {
    finish()
    navigate('/dictation/rephrase', { state: { text: cleaned } })
  }

  /** Leave the composer without saving: stop streaming and return to the idle screen. */
  const close = () => {
    dictation.stop()
    navigate('/dictation')
  }

  // Recorder-only shortcuts: Space pauses/resumes, Esc closes, ⌘R rephrases.
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const tag = (e.target as HTMLElement | null)?.tagName
      if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'BUTTON') return
      if (e.key === 'Escape') {
        e.preventDefault()
        close()
        return
      }
      if (e.key === ' ' && !e.metaKey && !e.altKey && !e.ctrlKey) {
        e.preventDefault()
        if (dictation.recording) dictation.stop()
        else dictation.start()
        return
      }
      if (e.metaKey && !e.altKey && (e.key === 'r' || e.key === 'R') && cleaned) {
        e.preventDefault()
        rephrase()
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [dictation, cleaned])

  const accuracy = (97 + Math.min(2, dictation.words / 80)).toFixed(1)

  return (
    <div className="flex h-full flex-col">
      <div className="flex items-center justify-between px-6 pt-6">
        <div className="flex items-center gap-3">
          <button
            aria-label="Close dictation"
            onClick={close}
            className="no-drag rounded-md p-1.5 text-secondary transition hover:bg-hover hover:text-primary"
          >
            <X className="h-4 w-4" />
          </button>
          <div>
            <h1 className="text-[18px] font-semibold text-primary">Dictation</h1>
            <div className="mt-1 flex items-center gap-3 text-[12px] text-secondary">
              <span className="flex items-center gap-1.5">
                <span className={`inline-block h-2 w-2 rounded-full ${dictation.recording ? 'bg-danger animate-pulse' : 'bg-secondary'}`} />
                {dictation.recording ? 'Recording' : 'Paused'} {formatClock(dictation.seconds)}
              </span>
              <span>·</span>
              <span>{state.audio.language}</span>
              <span>·</span>
              <span>Whisper v3</span>
            </div>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <Button variant="secondary" onClick={copy} disabled={!cleaned}>
            <Copy className="h-4 w-4" /> {justCopied ? 'Copied' : 'Copy'}
          </Button>
          <Button onClick={send} disabled={!cleaned || sent}>
            <Send className="h-4 w-4" /> {sent ? 'Sent' : 'Send to App'}
          </Button>
        </div>
      </div>

      <div className="grid flex-1 min-h-0 grid-cols-[1fr_280px] gap-6 p-6">
        <section className="flex min-h-0 flex-col rounded-2xl border border-line bg-surface p-6">
          <div className="flex items-center justify-between">
            <span className="text-[12.5px] font-medium uppercase tracking-[0.5px] text-secondary">Live Transcript</span>
            <div className="relative flex h-9 w-9 items-center justify-center rounded-full bg-accent/15">
              {dictation.recording ? (
                <span className="absolute inset-0 rounded-full border border-accent animate-pulse-ring" />
              ) : null}
              <Mic className="h-4 w-4 text-accent-text" />
            </div>
          </div>
          <div
            ref={scrollRef}
            className="selectable mt-4 flex-1 overflow-y-auto whitespace-pre-wrap text-[15px] leading-7 text-primary"
          >
            {cleaned || <span className="text-tertiary">Listening…</span>}
            {dictation.recording ? <span className="ml-0.5 inline-block h-5 w-0.5 bg-accent animate-pulse align-middle" /> : null}
          </div>
          <div className="mt-4 flex items-center justify-between">
            <div className="flex gap-2">
              {dictation.recording ? (
                <Button variant="secondary" onClick={dictation.stop}>
                  <Square className="h-3.5 w-3.5" /> Stop
                </Button>
              ) : (
                <Button variant="secondary" onClick={dictation.start}>
                  <Mic className="h-3.5 w-3.5" /> Resume
                </Button>
              )}
              <Button variant="ghost" onClick={dictation.reset}>
                <Undo2 className="h-3.5 w-3.5" /> Redo
              </Button>
            </div>
            <Button variant="secondary" onClick={rephrase} disabled={!cleaned}>
              <Wand2 className="h-3.5 w-3.5" /> AI Rephrase
            </Button>
          </div>
        </section>

        <aside className="flex flex-col gap-4 overflow-y-auto">
          <div className="rounded-2xl border border-line bg-surface p-5">
            <h3 className="text-[12.5px] font-medium uppercase tracking-[0.5px] text-secondary">Voice Commands</h3>
            <ul className="mt-3 space-y-2.5">
              {voiceCommands.map((c) => (
                <li key={c.phrase} className="flex items-start justify-between gap-2">
                  <span className="rounded-md border border-line bg-elevated px-1.5 py-0.5 font-mono text-[11px] text-soft">
                    {c.phrase}
                  </span>
                  <span className="text-[11.5px] text-tertiary">{c.note}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-2xl border border-line bg-surface p-5">
            <h3 className="text-[12.5px] font-medium uppercase tracking-[0.5px] text-secondary">Session</h3>
            <dl className="mt-3 grid grid-cols-2 gap-3 text-[13px]">
              <Stat icon={Hash} label="Words" value={wordCount(cleaned)} />
              <Stat icon={Clock3} label="Duration" value={formatClock(dictation.seconds)} />
              <Stat icon={Gauge} label="Accuracy" value={`${accuracy}%`} />
              <Stat icon={Volume2} label="Audio" value="Good" />
            </dl>
            {sent ? (
              <div className="mt-4 flex items-center gap-2 rounded-lg bg-success/10 px-3 py-2 text-[12px] text-success">
                <Check className="h-3.5 w-3.5" /> Sent and saved to History
              </div>
            ) : null}
          </div>
        </aside>
      </div>

      <StatusBar />
    </div>
  )
}

function Stat({ icon: Icon, label, value }: { icon: React.ComponentType<{ className?: string }>; label: string; value: React.ReactNode }) {
  return (
    <div>
      <div className="flex items-center gap-1.5 text-[11px] text-tertiary">
        <Icon className="h-3 w-3" />
        {label}
      </div>
      <div className="mt-1 font-mono text-[14px] text-primary">{value}</div>
    </div>
  )
}
