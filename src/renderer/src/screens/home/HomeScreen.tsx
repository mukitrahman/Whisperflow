/** Home: greeting, the two modes, the referral section and tutorials. */
import { useNavigate } from 'react-router-dom'
import { Button } from '@/components/ui/Button'
import { Icon } from '@/components/ui/Icon'
import { KeyCap } from '@/components/ui/KeyCap'
import { ModeCard } from '@/components/ui/ModeCard'
import { useApp } from '@/store/AppStore'
import { ReferralCard } from './ReferralCard'
import { ReferralCodeCard } from './ReferralCodeCard'
import { TutorialsCard } from './TutorialsCard'

function timeGreeting(): string {
  const hour = new Date().getHours()
  if (hour < 12) return 'Good morning'
  if (hour < 18) return 'Good afternoon'
  return 'Good evening'
}

export function HomeScreen() {
  const navigate = useNavigate()
  const { state } = useApp()

  const openDictation = () => {
    if (window.whisperflow?.openDictationDrawer) window.whisperflow.openDictationDrawer()
    else navigate('/overlay')
  }

  const openCommand = () => {
    if (window.whisperflow?.openCommandDrawer) window.whisperflow.openCommandDrawer()
    else navigate('/overlay?mode=command')
  }

  return (
    <div className="flex flex-col gap-10">
      <h1 className="greeting text-primary">
        {timeGreeting()}, {state.user.firstName}
      </h1>

      <div className="grid gap-5 md:grid-cols-2">
        <ModeCard
          icon="mic"
          title="Dictation Mode"
          action={
            <Button variant="primary" onClick={openDictation}>
              <Icon name="mic" size={16} /> Start dictation
            </Button>
          }
        >
          <span>Press</span>
          <KeyCap keys={['⌘', '⌥']} />
          <span>and speak.</span>
        </ModeCard>

        <ModeCard
          icon="command"
          title="Command Mode"
          action={
            state.audio.wakeWord ? (
              <Button variant="secondary" onClick={openCommand}>
                <Icon name="command" size={16} /> Try voice command
              </Button>
            ) : (
              <div className="flex flex-col items-start gap-2">
                <Button variant="secondary" onClick={() => navigate('/settings/audio')}>
                  Enable voice wake
                </Button>
                <p className="label text-secondary">Voice wake is off. Turn it on in Settings → Audio.</p>
              </div>
            )
          }
        >
          <span>Press</span>
          <KeyCap keys={['⌘', '⌥']} />
          <span>and say</span>
          <b className="text-primary">“Hey WhisperFlow”</b>
        </ModeCard>
      </div>

      <section className="flex flex-col gap-5">
        <h2 className="title text-primary">Share the love</h2>
        <div className="grid gap-5 md:grid-cols-2">
          <ReferralCard />
          <ReferralCodeCard />
        </div>
      </section>

      <TutorialsCard />
    </div>
  )
}
