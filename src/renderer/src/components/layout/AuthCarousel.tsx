/** Three-slide product carousel for the auth screen. Uses the app's design-system tokens. */
import { useEffect, useState } from 'react'
import { Check, ShieldCheck } from 'lucide-react'

const BARS = [10, 22, 34, 16, 40, 26, 12, 36, 20, 30, 14, 24, 38, 18, 28, 10, 32, 22]

function Wave() {
  return (
    <div className="mb-3.5 flex h-11 items-center justify-center gap-1" aria-hidden="true">
      {BARS.map((height, i) => (
        <span
          key={i}
          className="auth-wave-bar w-1 rounded-full bg-accent"
          style={{ height, animationDelay: `${i * 0.11}s` }}
        />
      ))}
    </div>
  )
}

function SpeakSlide() {
  return (
    <div className="flex min-w-full shrink-0 flex-col items-center justify-center px-4 text-center">
      <div className="w-full max-w-[400px]">
        <div className="wf-card p-5">
          <Wave />
          <p className="text-[13px] italic leading-relaxed text-secondary">
            “<s className="text-danger/80">um</s> so <s className="text-danger/80">like</s> can you send me the{' '}
            <s className="text-danger/80">uh</s> Q3 report by friday”
          </p>
          <div className="my-2.5 text-[11px] font-semibold tracking-wide text-accent">
            ↓ cleaned up in real time
          </div>
          <div className="rounded-lg border border-accent/35 bg-accent-subtle px-3.5 py-3 text-left text-[15px] leading-relaxed text-primary">
            Can you send me the Q3 report by Friday?
          </div>
        </div>
        <div className="mt-4 flex flex-wrap justify-center gap-2">
          {['Slack', 'Gmail', 'Notion', 'Linear', 'Any text field'].map((chip) => (
            <span
              key={chip}
              className="rounded-full border border-accent/35 bg-accent-subtle px-2.5 py-1 text-[11.5px] text-accent"
            >
              {chip}
            </span>
          ))}
        </div>
      </div>
      <h2 className="greeting mt-6">Speak. It’s already written.</h2>
      <p className="body mt-2.5 max-w-[400px] text-secondary">
        Hold a hotkey and talk in any app. Fillers vanish and punctuation appears as you speak.
      </p>
    </div>
  )
}

function ToneSlide() {
  return (
    <div className="flex min-w-full shrink-0 flex-col items-center justify-center px-4 text-center">
      <div className="w-full max-w-[400px]">
        <div className="wf-card p-5">
          <div className="mb-3.5 flex gap-2">
            <span className="rounded-full border border-line px-3 py-1.5 text-xs text-secondary">Formal</span>
            <span className="rounded-full border border-line px-3 py-1.5 text-xs text-secondary">Concise</span>
            <span className="rounded-full bg-accent px-3 py-1.5 text-xs text-on-accent">Friendly</span>
          </div>
          <p className="text-[13px] italic leading-relaxed text-secondary">
            “need the report today, running late on this”
          </p>
          <div className="my-2.5 text-[11px] font-semibold tracking-wide text-accent">↓ rephrased</div>
          <div className="rounded-lg border border-accent/35 bg-accent-subtle px-3.5 py-3 text-left text-[15px] leading-relaxed text-primary">
            Hey! Could you send the report over today? We’re running a little behind. Thanks so much!
          </div>
          <div className="mt-3 border-t border-dashed border-line pt-3 text-xs text-secondary">
            <b className="font-mono text-accent">/thanks</b> expands to a full reply in one word.
          </div>
        </div>
      </div>
      <h2 className="greeting mt-6">Your words. Your tone.</h2>
      <p className="body mt-2.5 max-w-[400px] text-secondary">
        Switch between formal, concise and friendly in one click. Save snippets for the replies you send every day.
      </p>
    </div>
  )
}

function PrivacySlide() {
  return (
    <div className="flex min-w-full shrink-0 flex-col items-center justify-center px-4 text-center">
      <div className="w-full max-w-[400px]">
        <div className="wf-card p-6 text-left">
          <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-2xl border border-accent/40 bg-accent-subtle">
            <ShieldCheck className="h-7 w-7 text-accent" />
          </div>
          <ul className="space-y-3">
            {[
              'Audio is never stored',
              'Only text is saved to your account',
              'Encrypted in transit with TLS 1.3',
              'Delete your history any time'
            ].map((item) => (
              <li key={item} className="flex items-center gap-2.5 text-sm text-primary">
                <Check className="h-3.5 w-3.5 shrink-0 text-success" />
                {item}
              </li>
            ))}
          </ul>
        </div>
      </div>
      <h2 className="greeting mt-6">Private by design.</h2>
      <p className="body mt-2.5 max-w-[400px] text-secondary">
        Your voice is turned into text and discarded straight away. Nothing is kept except the words you choose to
        save.
      </p>
    </div>
  )
}

const SLIDES = [
  { id: 'speak', content: <SpeakSlide /> },
  { id: 'tone', content: <ToneSlide /> },
  { id: 'privacy', content: <PrivacySlide /> }
]

export function AuthCarousel() {
  const [index, setIndex] = useState(0)
  const [paused, setPaused] = useState(false)
  const [reduced, setReduced] = useState(false)

  useEffect(() => {
    const mq = window.matchMedia?.('(prefers-reduced-motion: reduce)')
    if (!mq) return
    const update = () => setReduced(mq.matches)
    update()
    mq.addEventListener('change', update)
    return () => mq.removeEventListener('change', update)
  }, [])

  useEffect(() => {
    if (paused || reduced) return
    const timer = window.setInterval(() => setIndex((i) => (i + 1) % SLIDES.length), 5000)
    return () => window.clearInterval(timer)
  }, [paused, reduced])

  return (
    <div
      className="flex flex-1 flex-col"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      <div className="relative flex-1 overflow-hidden">
        <div
          className={`flex h-full ${reduced ? '' : 'auth-carousel-track transition-transform duration-700 ease-out'}`}
          style={{ transform: `translateX(-${index * 100}%)` }}
        >
          {SLIDES.map((slide) => (
            <div key={slide.id} className="flex h-full w-full shrink-0 items-center">
              {slide.content}
            </div>
          ))}
        </div>
      </div>
      <div className="mt-5 flex justify-center gap-2">
        {SLIDES.map((slide, i) => (
          <button
            key={slide.id}
            type="button"
            aria-label={`Go to slide ${i + 1}`}
            aria-current={index === i ? 'true' : undefined}
            onClick={() => setIndex(i)}
            className={`h-2 rounded-full transition-all ${
              index === i ? 'w-6 bg-accent' : 'w-2 bg-surface-chip hover:bg-secondary'
            }`}
          />
        ))}
      </div>
    </div>
  )
}
