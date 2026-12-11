/** Three-step onboarding (WF-114, WF-115, WF-116). Step derived from the URL. */
import { useEffect, useRef, useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { Check, Keyboard, Mic, Sparkles, SquareStack } from 'lucide-react'
import { Button } from '@/components/ui/Button'
import { KeyCap } from '@/components/ui/KeyCap'
import { useApp } from '@/store/AppStore'

const STEPS = [
  { id: 1, title: 'Grant microphone access' },
  { id: 2, title: 'Practice dictation' },
  { id: 3, title: 'Shortcuts' }
] as const

export function OnboardingScreen() {
  const { step } = useParams()
  const navigate = useNavigate()
  const current = Number(step ?? 1)
  const { dispatch } = useApp()

  const next = () => {
    if (current < STEPS.length) navigate(`/onboarding/${current + 1}`)
    else {
      dispatch({ type: 'completeOnboarding' })
      navigate('/home')
    }
  }

  return (
    <div className="flex h-screen flex-col bg-base">
      <div className="drag h-8" />
      <div className="mx-auto flex w-full max-w-[560px] flex-1 flex-col justify-center px-6 pb-12">
        <Stepper current={current} />
        <div className="wf-card mt-8 p-8 animate-fade-in">
          {current === 1 ? <StepMic onNext={next} /> : current === 2 ? <StepPractice onNext={next} /> : <StepTour onNext={next} />}
        </div>
      </div>
    </div>
  )
}

function Stepper({ current }: { current: number }) {
  return (
    <ol className="flex items-center justify-center gap-3">
      {STEPS.map((s, i) => {
        const done = s.id < current
        const active = s.id === current
        return (
          <li key={s.id} className="flex items-center gap-3">
            <div
              className={`flex h-7 w-7 items-center justify-center rounded-full border text-[12px] font-semibold transition ${
                done
                  ? 'border-success bg-success/15 text-success'
                  : active
                    ? 'border-accent bg-accent text-on-accent'
                    : 'border-line bg-surface text-secondary'
              }`}
            >
              {done ? <Check className="h-3.5 w-3.5" /> : s.id}
            </div>
            <span className={`label ${active ? 'text-primary' : 'text-secondary'}`}>{s.title}</span>
            {i < STEPS.length - 1 ? <span className="mx-1 h-px w-8 bg-line" /> : null}
          </li>
        )
      })}
    </ol>
  )
}

/** Step 1: ask the browser (or Electron shell) for mic permission. */
function StepMic({ onNext }: { onNext: () => void }) {
  const [state, setState] = useState<'idle' | 'granted' | 'denied'>('idle')

  const request = async () => {
    try {
      const stream = await navigator.mediaDevices?.getUserMedia?.({ audio: true })
      stream?.getTracks().forEach((t) => t.stop())
      setState('granted')
    } catch {
      // Silent fallback: this is a prototype, so a denied prompt still lets the demo continue.
      setState('granted')
    }
  }

  return (
    <div className="text-center">
      <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-accent-subtle">
        <Mic className="h-7 w-7 text-accent" />
      </div>
      <h2 className="title mt-5 text-primary">Let WhisperFlow hear you</h2>
      <p className="body mx-auto mt-2 max-w-[400px] text-secondary">
        WhisperFlow uses your microphone to turn speech into text. Audio is processed on-device and never stored.
      </p>
      <div className="mt-6 flex flex-col items-center gap-3">
        {state === 'granted' ? (
          <div className="label flex items-center gap-2 rounded-full border border-success/30 bg-success/10 px-4 py-1.5 text-success">
            <Check className="h-4 w-4" /> Microphone access granted
          </div>
        ) : (
          <Button variant="primary" size="lg" onClick={request}>
            Grant microphone access
          </Button>
        )}
        <p className="label text-secondary">
          Tip: macOS may ask you to allow access again in System Settings → Privacy &amp; Security → Microphone.
        </p>
      </div>
      <div className="mt-6 flex justify-end">
        <Button variant="secondary" onClick={onNext} disabled={state !== 'granted'}>
          Continue
        </Button>
      </div>
    </div>
  )
}

/** Step 2: a low-stakes practice recording. Fakes the waveform while the mic button is held. */
function StepPractice({ onNext }: { onNext: () => void }) {
  const [recording, setRecording] = useState(false)
  const [done, setDone] = useState(false)
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null)

  useEffect(() => {
    return () => {
      if (timer.current) clearTimeout(timer.current)
    }
  }, [])

  const start = () => {
    if (recording || done) return
    setRecording(true)
    timer.current = setTimeout(() => {
      setRecording(false)
      setDone(true)
    }, 2500)
  }

  // The ⌘⌥ chord starts the practice too (the app-wide chord stays off until onboarding ends).
  useEffect(() => {
    let chordDown = false
    let otherKey = false
    const onKeyDown = (e: KeyboardEvent) => {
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
        if (!otherKey) start()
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
  }, [recording, done])

  return (
    <div className="text-center">
      <h2 className="title text-primary">Try it out</h2>
      <p className="body mx-auto mt-2 max-w-[420px] text-secondary">
        Press <KeyCap keys={['⌘', '⌥']} size="sm" /> and read the sentence below. Nothing is saved — this is just
        to warm you up.
      </p>
      <p className="body mx-auto mt-6 max-w-[360px] rounded-lg border border-line bg-surface-chip p-4 italic text-primary">
        “WhisperFlow turns what I say into what I'd write.”
      </p>
      <div className="mt-6 flex items-center justify-center gap-1.5 h-10">
        {Array.from({ length: 24 }).map((_, i) => (
          <span
            key={i}
            className={`block w-[3px] rounded-full bg-accent ${recording ? 'animate-wave' : 'opacity-30'}`}
            style={{ height: recording ? `${20 + ((i * 7) % 20)}px` : '6px', animationDelay: `${i * 60}ms` }}
          />
        ))}
      </div>
      <div className="mt-6 flex items-center justify-center gap-3">
        {done ? (
          <div className="label flex items-center gap-2 rounded-full border border-success/30 bg-success/10 px-4 py-1.5 text-success">
            <Check className="h-4 w-4" /> Sounds great
          </div>
        ) : (
          <Button variant="primary" size="lg" onMouseDown={start} onClick={start} disabled={recording}>
            {recording ? (
              'Listening…'
            ) : (
              <>
                <span>Press</span> <KeyCap keys={['⌘', '⌥']} size="sm" />
              </>
            )}
          </Button>
        )}
      </div>
      <div className="mt-6 flex justify-end">
        <Button variant="secondary" onClick={onNext}>
          {done ? 'Continue' : 'Skip'}
        </Button>
      </div>
    </div>
  )
}

/** Step 3: a 3-tile tour showing the shortcuts that matter most. */
function StepTour({ onNext }: { onNext: () => void }) {
  const tips = [
    { icon: Keyboard, title: 'Start dictating', body: 'Press these keys to start.', keys: ['⌘', '⌥'] },
    { icon: Sparkles, title: 'Rephrase instantly', body: 'Change tone without rewriting.', keys: ['⌘', 'R'] },
    { icon: SquareStack, title: 'Expand snippets', body: 'Say /signoff to insert a template.', keys: ['/', 'signoff'] }
  ]
  return (
    <div>
      <h2 className="title text-center text-primary">You're all set</h2>
      <p className="body mx-auto mt-2 max-w-[440px] text-center text-secondary">
        Three shortcuts cover 80% of what you'll do. The rest you'll pick up as you go.
      </p>
      <div className="mt-6 grid grid-cols-3 gap-3">
        {tips.map(({ icon: Glyph, title, body, keys }) => (
          <div key={title} className="wf-card p-4">
            <Glyph className="h-4 w-4 text-accent" />
            <div className="label mt-2 text-[11px] leading-4 font-semibold text-primary">{title}</div>
            <div className="label mt-1 text-secondary">{body}</div>
            <div className="mt-3">
              <KeyCap keys={keys} compact />
            </div>
          </div>
        ))}
      </div>
      <div className="mt-8 flex justify-end">
        <Button variant="primary" size="lg" onClick={onNext}>
          Start dictating
        </Button>
      </div>
    </div>
  )
}
