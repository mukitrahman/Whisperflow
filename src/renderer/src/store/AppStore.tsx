/**
 * In-memory app store (React context). The store starts from dummy.ts on mount.
 * All state changes live in this provider and are visible across screens, but
 * nothing is saved: reloading the window resets everything to the dummy data.
 */
import { createContext, useContext, useMemo, useReducer, type ReactNode } from 'react'
import * as dummy from '@/data/dummy'
import type {
  AudioSettings,
  CommandEntry,
  HistoryEntry,
  Integration,
  Invoice,
  PrivacySettings,
  Shortcut,
  Snippet,
  Subscription,
  Usage,
  User
} from '@/data/types'

export interface AppState {
  authenticated: boolean
  onboarded: boolean
  user: User
  subscription: Subscription
  usage: Usage
  snippets: Snippet[]
  history: HistoryEntry[]
  commands: CommandEntry[]
  invoices: Invoice[]
  integrations: Integration[]
  shortcuts: Shortcut[]
  audio: AudioSettings
  privacy: PrivacySettings
}

const initial: AppState = {
  authenticated: false,
  onboarded: false,
  user: dummy.user,
  subscription: dummy.subscription,
  usage: dummy.usage,
  snippets: dummy.snippets,
  history: dummy.history,
  commands: dummy.commandHistory,
  invoices: dummy.invoices,
  integrations: dummy.integrations,
  shortcuts: dummy.shortcuts,
  audio: dummy.audioSettings,
  privacy: dummy.privacySettings
}

type Action =
  | { type: 'signIn' }
  | { type: 'signInExisting' }
  | { type: 'signOut' }
  | { type: 'completeOnboarding' }
  | { type: 'addSnippet'; snippet: Snippet }
  | { type: 'updateSnippet'; id: string; patch: Partial<Snippet> }
  | { type: 'deleteSnippet'; id: string }
  | { type: 'addHistory'; entry: HistoryEntry }
  | { type: 'addCommand'; entry: CommandEntry }
  | { type: 'addUsageMinutes'; minutes: number }
  | { type: 'resetUsage' }
  | { type: 'setPlan'; subscription: Subscription }
  | { type: 'extendTrial'; days: number }
  | { type: 'setAudio'; patch: Partial<AudioSettings> }
  | { type: 'setPrivacy'; patch: Partial<PrivacySettings> }
  | { type: 'setShortcut'; id: string; keys: string[] }
  | { type: 'resetShortcuts' }
  | { type: 'setIntegration'; id: string; connected: boolean }
  | { type: 'updateUser'; patch: Partial<User> }
  | { type: 'deleteAllData' }

function reducer(state: AppState, action: Action): AppState {
  switch (action.type) {
    case 'signIn':
      return { ...state, authenticated: true }
    case 'signInExisting':
      // Returning users skip onboarding.
      return { ...state, authenticated: true, onboarded: true }
    case 'signOut':
      // Sign-out wipes session state but keeps the dummy content so re-signing in feels continuous.
      return { ...initial }
    case 'completeOnboarding':
      return { ...state, onboarded: true }

    case 'addSnippet':
      return { ...state, snippets: [action.snippet, ...state.snippets] }
    case 'updateSnippet':
      return {
        ...state,
        snippets: state.snippets.map((s) => (s.id === action.id ? { ...s, ...action.patch } : s))
      }
    case 'deleteSnippet':
      return { ...state, snippets: state.snippets.filter((s) => s.id !== action.id) }

    case 'addHistory':
      return { ...state, history: [action.entry, ...state.history] }
    case 'addCommand':
      return { ...state, commands: [action.entry, ...state.commands] }

    case 'addUsageMinutes':
      return { ...state, usage: { ...state.usage, usedMinutes: state.usage.usedMinutes + action.minutes } }
    case 'resetUsage':
      return { ...state, usage: { ...state.usage, usedMinutes: 0 } }

    case 'setPlan':
      return { ...state, subscription: action.subscription, usage: { ...state.usage, usedMinutes: 0 } }
    case 'extendTrial':
      return {
        ...state,
        subscription: { ...state.subscription, trialDays: state.subscription.trialDays + action.days }
      }

    case 'setAudio':
      return { ...state, audio: { ...state.audio, ...action.patch } }
    case 'setPrivacy':
      return { ...state, privacy: { ...state.privacy, ...action.patch } }

    case 'setShortcut':
      return {
        ...state,
        shortcuts: state.shortcuts.map((s) => (s.id === action.id ? { ...s, keys: action.keys } : s))
      }
    case 'resetShortcuts':
      return { ...state, shortcuts: dummy.shortcuts }

    case 'setIntegration':
      return {
        ...state,
        integrations: state.integrations.map((i) =>
          i.id === action.id ? { ...i, connected: action.connected } : i
        )
      }

    case 'updateUser':
      return { ...state, user: { ...state.user, ...action.patch } }

    case 'deleteAllData':
      return { ...state, snippets: [], history: [], commands: [], usage: { ...state.usage, usedMinutes: 0 } }

    default:
      return state
  }
}

interface AppContextValue {
  state: AppState
  dispatch: (action: Action) => void
}

const AppContext = createContext<AppContextValue | null>(null)

interface Props {
  children: ReactNode
  /** Override the initial state in tests. */
  preloaded?: Partial<AppState>
}

export function AppProvider({ children, preloaded }: Props) {
  const [state, dispatch] = useReducer(reducer, { ...initial, ...preloaded })
  const value = useMemo(() => ({ state, dispatch }), [state])
  return <AppContext.Provider value={value}>{children}</AppContext.Provider>
}

export function useApp(): AppContextValue {
  const ctx = useContext(AppContext)
  if (!ctx) throw new Error('useApp must be used inside <AppProvider>')
  return ctx
}
