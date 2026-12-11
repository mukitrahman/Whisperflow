/**
 * Domain types for the WhisperFlow prototype.
 * All values are dummy data held in memory (see data/dummy.ts and store/AppStore.tsx).
 */

export type PlanId = 'free' | 'pro' | 'enterprise'
export type BillingCycle = 'monthly' | 'annual'

export interface User {
  firstName: string
  lastName: string
  email: string
  /** In-memory password for the demo account; updated from Settings → Account. */
  password: string
  /** Google account linked for one-click sign-in (WF-118), or null. */
  googleEmail: string | null
  passwordChangedDaysAgo: number
}

export type SnippetLanguage = 'EN' | 'ES' | 'FR' | 'DE' | 'PT' | 'JA'
export type SnippetCategory = 'Email' | 'Support' | 'Work' | 'Personal' | 'Templates' | 'Custom'

/** A voice shortcut: say "/trigger" (or "slash trigger") to insert `content` (WF-201). */
export interface Snippet {
  id: string
  name: string
  trigger: string
  content: string
  language: SnippetLanguage
  category: SnippetCategory
  /** Quiet mode: inserted without being read aloud (WF-202). */
  quiet: boolean
  uses: number
}

export type HistoryFormat = 'MD' | 'TXT'

/** One finished dictation (WF-301). */
export interface HistoryEntry {
  id: string
  title: string
  text: string
  /** ISO timestamp. */
  createdAt: string
  durationSec: number
  formats: HistoryFormat[]
}

/** One voice command run from command mode (e.g. "Send the recap to #general"). */
export interface CommandEntry {
  id: string
  /** The command as spoken / parsed. */
  command: string
  /** Target app id, e.g. 'slack'. */
  app: string
  /** What the command did. */
  result: string
  /** ISO timestamp. */
  createdAt: string
}

export interface Invoice {
  id: string
  date: string
  description: string
  amount: number
  status: 'Paid' | 'Due'
}

export interface Integration {
  id: string
  name: string
  description: string
  permissions: string
  connected: boolean
}

export type ShortcutGroup = 'Dictation' | 'AI Features' | 'Navigation'

export interface Shortcut {
  id: string
  group: ShortcutGroup
  label: string
  /** Key caps as shown in the UI, e.g. ['⌘', '⇧', 'W']. */
  keys: string[]
}

export type RetentionPeriod = 'Immediately' | '24 hours' | '7 days' | '30 days'

export interface PrivacySettings {
  onDevice: boolean
  autoDeleteAudio: boolean
  retention: RetentionPeriod
  /** Off by default: dictation data is never used for training unless opted in (WF-120). */
  trainingOptIn: boolean
  e2eEncryption: boolean
  storeLocally: boolean
  cloudSync: boolean
}

export interface AudioSettings {
  micId: string
  inputVolume: number
  noiseSuppression: boolean
  autoPunctuation: boolean
  voiceActivityDetection: boolean
  /** Primary language label, e.g. "English". */
  language: string
  /** Detect the spoken language automatically (WF-204). */
  autoDetectLanguage: boolean
  /** Quiet / whisper dictation for open offices (WF-202). */
  whisperMode: boolean
  /** “Hey WhisperFlow” wake word for command mode across apps. */
  wakeWord: boolean
}

export interface Settings {
  audio: AudioSettings
  privacy: PrivacySettings
}

export interface Usage {
  usedMinutes: number
  /** Last day of the current billing cycle (ISO date). */
  cycleEnd: string
}

export interface Subscription {
  plan: PlanId
  cycle: BillingCycle
  /** Free-trial length in days. A referral code adds a month. */
  trialDays: number
}
