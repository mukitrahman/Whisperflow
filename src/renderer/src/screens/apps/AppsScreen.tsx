/** Apps module: connect the tools WhisperFlow can act in. */
import { useNavigate } from 'react-router-dom'
import { Badge } from '@/components/ui/Badge'
import { Button } from '@/components/ui/Button'
import { BrandIcon } from '@/components/ui/BrandIcon'
import { useApp } from '@/store/AppStore'

interface TestDraft {
  app: string
  title: string
  text: string
  actionLabel: string
  result: string
}

interface CoreApp {
  id: 'gmail' | 'slack' | 'notion' | 'teams'
  name: string
  description: string
  testLabel: string
  draft: TestDraft
}

const CORE_APPS: CoreApp[] = [
  {
    id: 'gmail',
    name: 'Gmail',
    description: 'Draft and send emails using your voice.',
    testLabel: 'Send test email',
    draft: {
      app: 'gmail',
      title: 'Test Gmail email',
      text: 'To: you@company.com\nSubject: WhisperFlow test\n\nThis is a test email sent from WhisperFlow to confirm the Gmail connection.',
      actionLabel: 'Send email',
      result: 'Test email sent to you@company.com'
    }
  },
  {
    id: 'slack',
    name: 'Slack',
    description: 'Send transcripts as messages to channels or DMs.',
    testLabel: 'Send test message',
    draft: {
      app: 'slack',
      title: 'Test Slack message',
      text: 'Hi team — this is a test message sent from WhisperFlow to confirm the Slack connection.',
      actionLabel: 'Send message',
      result: 'Test message sent to #general in Slack'
    }
  },
  {
    id: 'notion',
    name: 'Notion',
    description: 'Create pages and append to databases from voice.',
    testLabel: 'Create test document',
    draft: {
      app: 'notion',
      title: 'Test Notion page',
      text: 'Weekly recap\n\nThis is a test page created from WhisperFlow to confirm the Notion connection.',
      actionLabel: 'Create page',
      result: 'Test page created in Notion'
    }
  },
  {
    id: 'teams',
    name: 'Microsoft Teams',
    description: 'Send voice notes and transcripts to Teams channels.',
    testLabel: 'Send test message',
    draft: {
      app: 'teams',
      title: 'Test Teams message',
      text: 'Hi team — this is a test message sent from WhisperFlow to confirm the Microsoft Teams connection.',
      actionLabel: 'Send message',
      result: 'Test message sent to the Design team in Teams'
    }
  }
]

const COMING_SOON = [
  { id: 'googlecalendar', name: 'Google Calendar' },
  { id: 'obsidian', name: 'Obsidian' },
  { id: 'imessage', name: 'iMessage' },
  { id: 'jira', name: 'Jira' },
  { id: 'outlook', name: 'Outlook' },
  { id: 'linear', name: 'Linear' },
  { id: 'googledrive', name: 'Google Drive' },
  { id: 'claude', name: 'Claude' },
  { id: 'grok', name: 'Grok Bot' },
  { id: 'muse', name: 'Muse' }
]

function Section({ title, count, children }: { title: string; count: number; children: React.ReactNode }) {
  return (
    <section>
      <div className="flex items-center gap-2">
        <h2 className="title text-primary">{title}</h2>
        <span className="label rounded-full bg-surface-chip px-2 py-0.5 text-secondary">{count}</span>
      </div>
      <div className="mt-5 grid gap-5 md:grid-cols-2 xl:grid-cols-3">{children}</div>
    </section>
  )
}

function AppCard({
  app,
  connected,
  onToggle,
  onTest
}: {
  app: CoreApp
  connected: boolean
  onToggle: () => void
  onTest: () => void
}) {
  return (
    <div className="wf-card wf-card--pad flex flex-col">
      <div className="flex items-start justify-between">
        <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-white">
          <BrandIcon id={app.id} className="h-5 w-5" />
        </span>
        <Badge tone={connected ? 'success' : 'default'}>{connected ? 'Connected' : 'Available'}</Badge>
      </div>
      <h3 className="card-title mt-3 text-primary">{app.name}</h3>
      <p className="body mt-1 text-secondary">{app.description}</p>
      <div className="mt-5 flex-1" />
      <div className="flex flex-wrap items-center gap-2">
        {connected ? (
          <>
            <Button size="sm" onClick={onTest}>
              {app.testLabel}
            </Button>
            <Button size="sm" variant="ghost" onClick={onToggle}>
              Disconnect
            </Button>
          </>
        ) : (
          <Button size="sm" onClick={onToggle}>
            Connect
          </Button>
        )}
      </div>
    </div>
  )
}

export function AppsScreen() {
  const navigate = useNavigate()
  const { state, dispatch } = useApp()
  const connectedIds = new Set(state.integrations.filter((i) => i.connected).map((i) => i.id))

  const connected = CORE_APPS.filter((app) => connectedIds.has(app.id))
  const available = CORE_APPS.filter((app) => !connectedIds.has(app.id))

  const toggle = (id: string, next: boolean) => dispatch({ type: 'setIntegration', id, connected: next })
  const test = (draft: TestDraft) => {
    if (window.whisperflow?.openDictationDrawer) window.whisperflow.openDictationDrawer(draft)
    else navigate(`/overlay?draft=${encodeURIComponent(JSON.stringify(draft))}`)
  }

  return (
    <div className="flex flex-col gap-10">
      <header>
        <h1 className="title text-primary">Apps</h1>
        <p className="body mt-1 text-secondary">
          Connect the apps WhisperFlow can act in. Dictate, then say “Hey WhisperFlow” to send.
        </p>
      </header>

      <Section title="Connected" count={connected.length}>
        {connected.length === 0 ? (
          <p className="body text-secondary">No apps connected yet. Pick one from Available below.</p>
        ) : (
          connected.map((app) => (
            <AppCard
              key={app.id}
              app={app}
              connected
              onToggle={() => toggle(app.id, false)}
              onTest={() => test(app.draft)}
            />
          ))
        )}
      </Section>

      <Section title="Available" count={available.length}>
        {available.length === 0 ? (
          <p className="body text-secondary">Everything is connected.</p>
        ) : (
          available.map((app) => (
            <AppCard
              key={app.id}
              app={app}
              connected={false}
              onToggle={() => toggle(app.id, true)}
              onTest={() => test(app.draft)}
            />
          ))
        )}
      </Section>

      <Section title="Coming soon" count={COMING_SOON.length}>
        {COMING_SOON.map((app) => (
          <div key={app.id} className="wf-card wf-card--pad flex flex-col">
            <div className="flex items-start justify-between">
              <span
                className={`flex h-10 w-10 items-center justify-center rounded-lg ${
                  app.id === 'muse' ? 'bg-accent text-on-accent' : 'bg-white'
                }`}
              >
                {app.id === 'muse' ? (
                  <span role="img" aria-label="Muse" className="text-[15px] font-semibold">
                    M
                  </span>
                ) : (
                  <BrandIcon id={app.id} className="h-5 w-5" />
                )}
              </span>
              <Badge tone="muted">Coming soon</Badge>
            </div>
            <h3 className="card-title mt-3 text-primary">{app.name}</h3>
            <p className="body mt-1 text-secondary">We're working on this connection.</p>
          </div>
        ))}
      </Section>
    </div>
  )
}
