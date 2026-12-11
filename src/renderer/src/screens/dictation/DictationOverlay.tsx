/**
 * The floating drawer (separate window, #/overlay).
 *
 * Two modes:
 * - Dictation (default): streams the scripted transcript, offers Copy / Pause, and closes
 *   itself after 5 seconds — the close button's ring is the countdown.
 * - Draft (from the Apps test buttons): shows a pre-filled message/page/email with a Send
 *   button. Drafts stay open until sent or closed; the ring is not shown.
 */
import { useEffect, useMemo, useState } from 'react'
import { useLocation } from 'react-router-dom'
import { Check, Copy, MessageSquare, Mic, Send, Square, X } from 'lucide-react'
import { BrandIcon } from '@/components/ui/BrandIcon'
import { Button } from '@/components/ui/Button'
import { cleanTranscript } from '@/lib/transcript'
import { CommandModePanel } from './CommandModePanel'
import { useDictation } from './useDictation'

const LIFETIME_MS = 5000
const CLOSING_MS = 180
const RING_RADIUS = 15
const RING_LENGTH = 2 * Math.PI * RING_RADIUS
const BRANDED_APPS = new Set(['gmail', 'slack', 'notion', 'teams'])

interface DrawerDraft {
  app: string
  title: string
  text: string
  actionLabel: string
  result: string
}

export function DictationOverlay() {
  const location = useLocation()
  const draft = useMemo<DrawerDraft | null>(() => {
    const raw = new URLSearchParams(location.search).get('draft')
    if (!raw) return null
    try {
      return JSON.parse(raw) as DrawerDraft
    } catch {
      return null
    }
  }, [location.search])

  const [dictationDone, setDictationDone] = useState(false)
  const commandMode = useMemo(() => new URLSearchParams(location.search).get('mode') === 'command', [location.search])
  const dictation = useDictation({ onComplete: () => setDictationDone(true) })
  const [copied, setCopied] = useState(false)
  const [closing, setClosing] = useState(false)
  const [sent, setSent] = useState(false)
  const embedded = !window.whisperflow?.closeDictationDrawer

  // One-shot: start the stream for dictation; command mode and drafts only set the body class.
  useEffect(() => {
    document.body.classList.add(embedded ? 'overlay-web' : 'overlay-body')
    if (!draft && !commandMode) dictation.start()
    return () => {
      document.body.classList.remove('overlay-body', 'overlay-web')
      dictation.stop()
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  // The 5-second countdown starts only after the dictation ends.
  // Drafts and command mode wait for the user.
  useEffect(() => {
    if (draft || commandMode || !dictationDone) return
    const timer = setTimeout(() => setClosing(true), LIFETIME_MS)
    return () => clearTimeout(timer)
  }, [draft, commandMode, dictationDone])

  // Let the slide-out finish, then close via the Electron bridge or browser history.
  useEffect(() => {
    if (!closing) return
    const timer = setTimeout(() => {
      if (window.whisperflow?.closeDictationDrawer) {
        window.whisperflow.closeDictationDrawer()
      } else if (window.history.length > 1) {
        window.history.back()
      } else {
        window.location.hash = '#/home'
      }
    }, CLOSING_MS)
    return () => clearTimeout(timer)
  }, [closing])

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setClosing(true)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [])

  const cleaned = useMemo(() => cleanTranscript(dictation.transcript), [dictation.transcript])
  const text = draft ? draft.text : cleaned
  const preview = draft ? text : cleaned.length > 240 ? `…${cleaned.slice(-240)}` : cleaned

  const copy = async () => {
    try {
      if (window.whisperflow?.copyText) {
        window.whisperflow.copyText(text)
      } else if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(text)
      } else {
        const area = document.createElement('textarea')
        area.value = text
        area.style.position = 'fixed'
        area.style.opacity = '0'
        document.body.appendChild(area)
        area.select()
        const ok = document.execCommand('copy')
        area.remove()
        if (!ok) throw new Error('copy failed')
      }
      setCopied(true)
    } catch {
      // Leave the label as Copy rather than confirming a failed copy.
    }
  }

  const send = () => {
    if (!draft || sent) return
    setSent(true)
    setTimeout(() => setClosing(true), 1400)
  }

  if (commandMode) {
    return (
      <div
        className={`flex h-screen w-screen flex-col items-center pt-2 ${
          embedded ? 'bg-base' : 'bg-transparent'
        }`}
      >
        <CommandModePanel closing={closing} onClose={() => setClosing(true)} />
      </div>
    )
  }

  return (
    <div
      className={`flex h-screen w-screen flex-col items-center pt-2 ${
        embedded ? 'bg-base' : 'bg-transparent'
      }`}
    >
      <div
        className={`w-[600px] rounded-xl border border-line bg-surface p-4 ${
          closing ? 'animate-drawer-out' : 'animate-drawer-in'
        }`}
      >
        <div className="flex items-start gap-3">
          <span
            className={`relative mt-0.5 flex h-9 w-9 flex-shrink-0 items-center justify-center rounded-full ${
              draft ? 'bg-white' : 'bg-accent-subtle'
            }`}
          >
            {!draft && dictation.recording ? (
              <span className="absolute inset-0 animate-pulse-ring rounded-full border border-accent" />
            ) : null}
            {draft ? (
              BRANDED_APPS.has(draft.app) ? (
                <BrandIcon id={draft.app} className="h-4 w-4" />
              ) : (
                <MessageSquare className="h-4 w-4 text-accent-text" />
              )
            ) : (
              <Mic className="h-4 w-4 text-accent-text" />
            )}
          </span>

          <div className="min-w-0 flex-1">
            <div className="flex items-center justify-between gap-3">
              <span className="label text-secondary">
                {draft
                  ? draft.title
                  : dictationDone
                    ? 'Dictation complete'
                    : dictation.recording
                      ? 'Listening'
                      : 'Paused'}
              </span>

              <div className="flex items-center gap-1">
                <Button
                  variant="secondary"
                  size="sm"
                  onClick={copy}
                  disabled={!text}
                  aria-label="Copy transcript"
                >
                  {copied ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />}
                  {copied ? 'Copied' : 'Copy'}
                </Button>

                {draft ? (
                  <Button variant="primary" size="sm" onClick={send} disabled={sent}>
                    {sent ? <Check className="h-3.5 w-3.5" /> : <Send className="h-3.5 w-3.5" />}
                    {sent ? 'Sent' : draft.actionLabel}
                  </Button>
                ) : (
                  <button
                    aria-label={dictation.recording ? 'Pause dictation' : 'Resume dictation'}
                    onClick={() => (dictation.recording ? dictation.stop() : dictation.start())}
                    className="rounded-md p-2 text-secondary transition hover:bg-surface-chip hover:text-primary"
                  >
                    {dictation.recording ? <Square className="h-3.5 w-3.5" /> : <Mic className="h-3.5 w-3.5" />}
                  </button>
                )}

                {draft ? (
                  <button
                    aria-label="Close dictation"
                    onClick={() => setClosing(true)}
                    className="rounded-full p-1.5 text-secondary transition hover:bg-surface-chip hover:text-primary"
                  >
                    <X className="h-4 w-4" />
                  </button>
                ) : (
                  <span className="relative flex h-10 w-10 items-center justify-center">
                    <svg className="absolute inset-0 -rotate-90" viewBox="0 0 40 40" aria-hidden="true">
                      <circle cx="20" cy="20" r={RING_RADIUS} fill="none" stroke="currentColor" strokeWidth="2" className="text-line" />
                      {dictationDone ? (
                        <circle
                          cx="20"
                          cy="20"
                          r={RING_RADIUS}
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="2"
                          strokeLinecap="round"
                          className="animate-drawer-countdown text-accent"
                          style={{
                            strokeDasharray: RING_LENGTH,
                            strokeDashoffset: 0,
                            ['--ring-length' as string]: `${RING_LENGTH}`,
                            animationDuration: `${LIFETIME_MS}ms`
                          }}
                        />
                      ) : null}
                    </svg>
                    <button
                      aria-label="Close dictation"
                      onClick={() => setClosing(true)}
                      className="relative rounded-full p-1.5 text-secondary transition hover:bg-surface-chip hover:text-primary"
                    >
                      <X className="h-4 w-4" />
                    </button>
                  </span>
                )}
              </div>
            </div>

            <p
              className={`body mt-1.5 line-clamp-3 select-text ${
                draft ? 'whitespace-pre-line' : ''
              } text-primary`}
            >
              {preview || <span className="text-secondary">Listening…</span>}
            </p>

            {sent && draft ? (
              <p className="label mt-1 flex items-center gap-1.5 text-success">
                <Check className="h-3.5 w-3.5" /> {draft.result}
              </p>
            ) : null}
          </div>
        </div>
      </div>

      {/* Listener animation beneath the drawer (dictation only). */}
      {draft ? null : (
        <div className="pointer-events-none mt-3 flex h-6 items-end justify-center gap-1" aria-hidden="true">
          {Array.from({ length: 11 }).map((_, i) => (
            <span
              key={i}
              className={`w-[3px] rounded-full bg-accent transition-opacity ${
                dictation.recording ? 'animate-wave opacity-80' : 'opacity-25'
              }`}
              style={{ height: `${7 + ((i * 5) % 15)}px`, animationDelay: `${i * 90}ms` }}
            />
          ))}
        </div>
      )}
    </div>
  )
}
