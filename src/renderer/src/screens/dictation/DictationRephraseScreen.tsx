/** WF-108: AI Rephrase with Formal / Casual / Concise / Friendly tones. */
import { useMemo, useState } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import * as Tabs from '@radix-ui/react-tabs'
import { ArrowLeft, Check, Copy, RefreshCw, Send } from 'lucide-react'
import { Button } from '@/components/ui/Button'
import { StatusBar } from '@/components/dictation/StatusBar'
import { rephrase, TONES, wordDiff, type Tone } from '@/lib/rephrase'
import { wordCount } from '@/lib/transcript'
import { useApp } from '@/store/AppStore'

const FALLBACK =
  "Hey team, I wanted to follow up on the conversation we had yesterday about the API rate limiting stuff. So basically I think we should go with the token bucket approach because it handles burst traffic way better than the fixed window one. And also we need to make sure we have proper error messages for when users hit the limit. Can someone take a look at this by end of week?"

const TONE_LABELS: Record<Tone, string> = {
  formal: 'Formal',
  casual: 'Casual',
  concise: 'Concise',
  friendly: 'Friendly'
}

export function DictationRephraseScreen() {
  const navigate = useNavigate()
  const location = useLocation()
  const { dispatch } = useApp()
  const original = ((location.state as { text?: string } | null)?.text) ?? FALLBACK

  const [tone, setTone] = useState<Tone>('formal')
  const [variant, setVariant] = useState(0)
  const [copied, setCopied] = useState(false)
  const [sent, setSent] = useState(false)

  const rephrased = useMemo(() => rephrase(original, tone, variant), [original, tone, variant])
  const diff = useMemo(() => wordDiff(original, rephrased), [original, rephrased])

  const copy = async () => {
    await navigator.clipboard?.writeText(rephrased)
    setCopied(true)
    setTimeout(() => setCopied(false), 1400)
  }

  const accept = () => {
    dispatch({
      type: 'addHistory',
      entry: {
        id: `hi-${Date.now()}`,
        title: `${TONE_LABELS[tone]} rephrase`,
        text: rephrased,
        createdAt: new Date().toISOString(),
        durationSec: 0,
        formats: ['MD']
      }
    })
    setSent(true)
    setTimeout(() => navigate('/dictation'), 800)
  }

  return (
    <div className="flex h-full flex-col">
      <div className="flex items-center justify-between px-6 pt-6">
        <button onClick={() => navigate(-1)} className="no-drag flex items-center gap-1.5 text-[13px] text-secondary hover:text-primary">
          <ArrowLeft className="h-4 w-4" /> Back
        </button>
        <div className="flex items-center gap-2">
          <Button variant="secondary" onClick={copy}>
            <Copy className="h-4 w-4" /> {copied ? 'Copied' : 'Copy'}
          </Button>
          <Button onClick={accept} disabled={sent}>
            <Send className="h-4 w-4" /> {sent ? 'Saved' : 'Send to App'}
          </Button>
        </div>
      </div>

      <div className="grid flex-1 min-h-0 grid-cols-2 gap-6 p-6">
        <section className="flex min-h-0 flex-col rounded-2xl border border-line bg-surface p-5">
          <span className="text-[12.5px] font-medium uppercase tracking-[0.5px] text-secondary">Original dictation</span>
          <p className="selectable mt-3 flex-1 overflow-y-auto whitespace-pre-wrap text-[14px] leading-7 text-secondary">
            {original}
          </p>
          <div className="mt-3 text-[12px] text-tertiary">{wordCount(original)} words</div>
        </section>

        <section className="flex min-h-0 flex-col rounded-2xl border border-accent/40 bg-accent-subtle/40 p-5">
          <div className="flex items-center justify-between">
            <span className="text-[12.5px] font-medium uppercase tracking-[0.5px] text-accent-text">Rephrased version</span>
            <Tabs.Root value={tone} onValueChange={(v) => { setTone(v as Tone); setVariant(0) }}>
              <Tabs.List className="flex rounded-lg border border-line bg-surface p-0.5">
                {TONES.map((t) => (
                  <Tabs.Trigger
                    key={t}
                    value={t}
                    className="rounded-md px-2.5 py-1 text-[12px] text-secondary data-[state=active]:bg-accent data-[state=active]:text-white"
                  >
                    {TONE_LABELS[t]}
                  </Tabs.Trigger>
                ))}
              </Tabs.List>
            </Tabs.Root>
          </div>
          <p className="selectable mt-3 flex-1 overflow-y-auto whitespace-pre-wrap text-[14px] leading-7 text-primary">
            {rephrased}
          </p>
          <div className="mt-3 flex items-center justify-between text-[12px] text-tertiary">
            <div className="flex items-center gap-3">
              <span>{wordCount(rephrased)} words</span>
              <span className="text-danger">-{diff.removed}</span>
              <span className="text-success">+{diff.added}</span>
            </div>
            <div className="flex items-center gap-2">
              <Button variant="ghost" size="sm" onClick={() => setVariant((v) => v + 1)}>
                <RefreshCw className="h-3.5 w-3.5" /> Regenerate
              </Button>
              <Button variant="secondary" size="sm" onClick={() => navigate(-1)}>
                Use Original
              </Button>
              <Button size="sm" onClick={accept}>
                {sent ? (
                  <>
                    <Check className="h-3.5 w-3.5" /> Accepted
                  </>
                ) : (
                  'Accept Rephrase'
                )}
              </Button>
            </div>
          </div>
        </section>
      </div>

      <StatusBar />
    </div>
  )
}
