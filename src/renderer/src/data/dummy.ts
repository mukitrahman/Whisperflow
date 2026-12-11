/**
 * Dummy data for the WhisperFlow prototype. Held in memory and reset on reload.
 * Values match the product brief and design system (`docs/Detailed-WhisperFlow-PRD.md`).
 */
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
} from './types'

export const user: User = {
  firstName: 'Farhan',
  lastName: 'Kabir',
  email: 'farhan.kabir@company.com',
  password: 'WhisperFlow@2026',
  googleEmail: 'farhan.kabir@gmail.com',
  passwordChangedDaysAgo: 23
}

// Every new account starts with a two-week trial; a referral code adds a month.
export const subscription: Subscription = { plan: 'free', cycle: 'monthly', trialDays: 14 }

// 51 of 60 free minutes → the "approaching limit" state from the Usage Warning artboard.
export const usage: Usage = { usedMinutes: 51, cycleEnd: '2027-01-01' }

export const snippets: Snippet[] = [
  {
    id: 'sn-signoff',
    name: 'Email Sign-off',
    trigger: 'signoff',
    content:
      'Thanks for your time today. Please do not hesitate to reach out if you need anything else. Looking forward to hearing from you soon.\n\nBest regards,\nFarhan',
    language: 'EN',
    category: 'Email',
    quiet: false,
    uses: 47
  },
  {
    id: 'sn-hello',
    name: 'Support Greeting',
    trigger: 'hello',
    content:
      "Hi there! Thank you for reaching out to our support team. I'd be happy to help you with that. Let me look into this for you right away.",
    language: 'EN',
    category: 'Support',
    quiet: true,
    uses: 112
  },
  {
    id: 'sn-bug',
    name: 'Bug Report Template',
    trigger: 'bugreport',
    content:
      'Bug Report: [Title].\nSteps to reproduce:\n1. ...\n2. ...\n3. ...\nExpected behavior: ...\nActual behavior: ...\nEnvironment: macOS, WhisperFlow v1.0',
    language: 'EN',
    category: 'Work',
    quiet: false,
    uses: 23
  },
  {
    id: 'sn-meeting',
    name: 'Meeting Notes Header',
    trigger: 'meeting',
    content: 'Meeting Notes — [Date].\nAttendees: ...\nAgenda:\n1. ...\n2. ...\nAction Items: ...\nNext Steps: ...',
    language: 'EN',
    category: 'Work',
    quiet: false,
    uses: 34
  },
  {
    id: 'sn-hola',
    name: 'Spanish Greeting',
    trigger: 'hola',
    content:
      'Hola, muchas gracias por contactarnos. Estoy aquí para ayudarle con cualquier consulta que tenga. Por favor, dígame en qué puedo asistirle.',
    language: 'ES',
    category: 'Support',
    quiet: false,
    uses: 18
  },
  {
    id: 'sn-escalate',
    name: 'Escalation Response',
    trigger: 'escalate',
    content:
      'I understand your frustration and I want to make sure we resolve this properly. I am going to escalate this to our senior team who can take a closer look.',
    language: 'EN',
    category: 'Support',
    quiet: false,
    uses: 9
  }
]

// Timestamps use a fixed base so "Today" / "Yesterday" reflect the current clock when the app runs.
const base = () => {
  const d = new Date()
  d.setSeconds(0, 0)
  return d
}
const at = (daysAgo: number, hour: number, minute: number): string => {
  const d = base()
  d.setDate(d.getDate() - daysAgo)
  d.setHours(hour, minute, 0, 0)
  return d.toISOString()
}

export const history: HistoryEntry[] = [
  {
    id: 'hi-q4',
    title: 'Q4 planning follow-up',
    text:
      'I wanted to follow up on our Q4 planning discussion from yesterday. The key takeaways were that we need to focus on three main areas: improving the onboarding flow, reducing churn by implementing proactive support notifications, and launching the enterprise tier by end of February.',
    createdAt: at(0, 14, 14),
    durationSec: 102,
    formats: ['MD', 'TXT']
  },
  {
    id: 'hi-design',
    title: 'Design review note',
    text:
      'Quick note to self about the design review. Need to update the color palette for the dashboard before Thursday and get sign-off from the design lead.',
    createdAt: at(0, 10, 30),
    durationSec: 28,
    formats: ['TXT']
  },
  {
    id: 'hi-feedback',
    title: 'Customer feedback summary',
    text:
      'Customer feedback summary from the beta testing round. Most users appreciated the speed of transcription but requested better support for technical jargon and industry-specific terminology.',
    createdAt: at(1, 16, 45),
    durationSec: 195,
    formats: ['MD']
  },
  {
    id: 'hi-sprint',
    title: 'Sprint planning notes',
    text:
      'Sprint planning notes for the upcoming two-week cycle. Priority items include fixing the audio latency issue on M1 Macs and implementing the new snippet trigger system.',
    createdAt: at(1, 9, 12),
    durationSec: 128,
    formats: ['MD', 'TXT']
  }
]

export const commandHistory: CommandEntry[] = [
  {
    id: 'cm-slack',
    command: 'Send the recap to #general in Slack',
    app: 'slack',
    result: 'Sent to #general in Slack',
    createdAt: at(0, 13, 42)
  },
  {
    id: 'cm-notion',
    command: 'Create a Notion page from this dictation',
    app: 'notion',
    result: 'Created “Weekly recap” in Notion',
    createdAt: at(0, 11, 8)
  },
  {
    id: 'cm-gmail',
    command: 'Draft an email in Gmail',
    app: 'gmail',
    result: 'Draft saved in Gmail',
    createdAt: at(1, 17, 20)
  },
  {
    id: 'cm-teams',
    command: 'Send the sprint notes to the Design team in Teams',
    app: 'teams',
    result: 'Sent to Design team in Teams',
    createdAt: at(2, 9, 5)
  }
]

export const invoices: Invoice[] = [
  { id: 'in-dec', date: 'Dec 1, 2026', description: 'Pro Plan (Trial)', amount: 0, status: 'Paid' },
  { id: 'in-nov', date: 'Nov 1, 2026', description: 'Pro Plan', amount: 12, status: 'Paid' },
  { id: 'in-oct', date: 'Oct 1, 2026', description: 'Pro Plan', amount: 12, status: 'Paid' }
]

export const integrations: Integration[] = [
  {
    id: 'slack',
    name: 'Slack',
    description: 'Send transcripts as messages to channels or DMs',
    permissions: 'Send messages, Read channels',
    connected: true
  },
  {
    id: 'notion',
    name: 'Notion',
    description: 'Create pages and append to databases from voice',
    permissions: 'Create pages, Read databases',
    connected: true
  },
  {
    id: 'gmail',
    name: 'Gmail',
    description: 'Draft and send emails using your voice',
    permissions: 'Compose, Send mail',
    connected: false
  },
  {
    id: 'gdocs',
    name: 'Google Docs',
    description: 'Dictate directly into Google Docs',
    permissions: 'Read and write documents',
    connected: false
  },
  {
    id: 'teams',
    name: 'Microsoft Teams',
    description: 'Send voice notes and transcripts to Teams channels',
    permissions: 'Send messages',
    connected: false
  },
  {
    id: 'trello',
    name: 'Trello',
    description: 'Create cards from dictation with voice commands',
    permissions: 'Create cards, Read boards',
    connected: false
  }
]

export const shortcuts: Shortcut[] = [
  { id: 'sc-start', group: 'Dictation', label: 'Open dictation drawer', keys: ['⌘', '⌥'] },
  { id: 'sc-settings', group: 'Navigation', label: 'Open Settings', keys: ['⌘', ','] },
  { id: 'sc-snippets', group: 'Navigation', label: 'Open Snippets', keys: ['⌘', 'K'] }
]

export const audioSettings: AudioSettings = {
  micId: 'macbook-pro',
  inputVolume: 75,
  noiseSuppression: true,
  autoPunctuation: true,
  voiceActivityDetection: true,
  language: 'English',
  autoDetectLanguage: false,
  whisperMode: false,
  wakeWord: true
}

export const privacySettings: PrivacySettings = {
  onDevice: true,
  autoDeleteAudio: true,
  retention: '30 days',
  trainingOptIn: false,
  e2eEncryption: true,
  storeLocally: true,
  cloudSync: false
}

/** Dropdown of microphones in Settings → Audio. */
export const microphones = [
  { id: 'macbook-pro', name: 'MacBook Pro Microphone' },
  { id: 'airpods-pro', name: 'AirPods Pro' },
  { id: 'external-usb', name: 'External USB Microphone' },
  { id: 'display-audio', name: 'Studio Display Microphone' }
]

export const languages = ['English', 'Hindi', 'French', 'Spanish']

/**
 * Scripted transcript used by the simulated dictation: the renderer streams
 * one word at a time so the user sees a believable live transcript.
 */
export const demoDictation =
  'I wanted to follow up on our Q4 planning discussion from yesterday. The key takeaways were that we need to focus on three main areas: improving the onboarding flow for new customers, reducing churn by implementing proactive support notifications, and launching the enterprise tier by end of February.'
