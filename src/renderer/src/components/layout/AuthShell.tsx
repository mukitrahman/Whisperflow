/** Split layout used by Login and Signup: left hero, right form. */
import { Mic, Sparkles, Zap } from 'lucide-react'
import type { ReactNode } from 'react'

interface Props {
  heading: string
  subheading: string
  children: ReactNode
}

const highlights = [
  { icon: Zap, label: 'Press ⌘ Command + ⌥ Option to dictate' },
  { icon: Sparkles, label: 'AI rephrase in formal, casual or concise tones' },
  { icon: Mic, label: 'On-device transcription with the Whisper model' }
]

export function AuthShell({ heading, subheading, children }: Props) {
  return (
    <div className="flex h-screen bg-base">
      <div className="drag absolute left-0 right-0 top-0 h-8" />
      <section className="relative hidden flex-1 flex-col justify-between border-r border-line bg-sidebar p-12 md:flex">
        <div className="flex items-center gap-3">
          <span className="card-title text-primary">WhisperFlow</span>
        </div>
        <div className="relative z-10">
          <h1 className="greeting text-primary">
            Speak your work
            <br />
            into existence.
          </h1>
          <p className="body mt-3 max-w-[380px] text-secondary">
            WhisperFlow turns dictation into sendable text. In any app. On any topic. At your pace.
          </p>
          <ul className="mt-8 space-y-3">
            {highlights.map(({ icon: Glyph, label }) => (
              <li key={label} className="body flex items-center gap-3 text-secondary">
                <span className="flex h-7 w-7 items-center justify-center rounded-lg border border-line bg-surface-chip text-secondary">
                  <Glyph className="h-4 w-4" />
                </span>
                {label}
              </li>
            ))}
          </ul>
        </div>
        <p className="label text-secondary">© 2026 WhisperFlow. Prototype.</p>
      </section>

      <section className="flex flex-1 items-center justify-center p-8">
        <div className="w-full max-w-[380px]">
          <h2 className="title text-primary">{heading}</h2>
          <p className="body mt-1 text-secondary">{subheading}</p>
          <div className="mt-8">{children}</div>
        </div>
      </section>
    </div>
  )
}
