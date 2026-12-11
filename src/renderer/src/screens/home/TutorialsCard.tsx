/** Home → Tutorials: a horizontally scrolling row of flat tutorial cards. */
import { useRef, useState } from 'react'
import { ChevronLeft, ChevronRight, Play } from 'lucide-react'
import { Modal } from '@/components/ui/Modal'
import { TutorialCard } from '@/components/ui/TutorialCard'

interface Tutorial {
  id: string
  title: string
  description: string
  duration: string
  tag?: string
  tone: 'a' | 'b' | 'c'
}

const TUTORIALS: Tutorial[] = [
  {
    id: 'meet',
    title: 'Meet WhisperFlow',
    description: 'A quick tour of everything WhisperFlow can do.',
    duration: '2:28',
    tag: 'Start here',
    tone: 'a'
  },
  {
    id: 'dictation',
    title: 'Dictation Mode',
    description: 'Speak naturally and WhisperFlow turns it into clean text.',
    duration: '2:20',
    tone: 'b'
  },
  {
    id: 'command',
    title: 'Command Mode',
    description: 'Say “Hey WhisperFlow” and ask it to do things.',
    duration: '1:54',
    tone: 'c'
  }
]

const CARD_WIDTH = 320

export function TutorialsCard() {
  const [selected, setSelected] = useState<Tutorial | null>(null)
  const row = useRef<HTMLDivElement>(null)

  const scroll = (direction: -1 | 1) => {
    row.current?.scrollBy({ left: direction * CARD_WIDTH, behavior: 'smooth' })
  }

  return (
    <>
      <section className="flex flex-col gap-5">
        <div className="flex items-center justify-between">
          <h2 className="title text-primary">Tutorials</h2>
          <div className="flex items-center gap-2">
            <button
              type="button"
              className="wf-arrow"
              aria-label="Previous tutorials"
              onClick={() => scroll(-1)}
            >
              <ChevronLeft className="h-5 w-5" />
            </button>
            <button
              type="button"
              className="wf-arrow"
              aria-label="Next tutorials"
              onClick={() => scroll(1)}
            >
              <ChevronRight className="h-5 w-5" />
            </button>
          </div>
        </div>

        <div ref={row} className="flex gap-5 overflow-x-auto pb-2">
          {TUTORIALS.map((tutorial) => (
            <div key={tutorial.id} className="w-[320px] flex-shrink-0">
              <TutorialCard {...tutorial} onClick={() => setSelected(tutorial)} />
            </div>
          ))}
        </div>
      </section>

      <Modal
        open={selected !== null}
        onOpenChange={(open) => {
          if (!open) setSelected(null)
        }}
        title={selected?.title ?? 'Tutorial'}
        description={selected?.description}
        width="max-w-[640px]"
      >
        <div
          className={`flex aspect-video items-center justify-center rounded-xl border border-line ${
            selected ? `wf-tut--${selected.tone}` : 'bg-surface'
          }`}
        >
          <div className="text-center">
            <span className="mx-auto flex h-12 w-16 items-center justify-center rounded-xl bg-accent text-on-accent">
              <Play className="ml-1 h-6 w-6" />
            </span>
            <p className="body mt-3 text-secondary">Video playback isn't included in this prototype.</p>
          </div>
        </div>
      </Modal>
    </>
  )
}
