/**
 * Official app brand marks from react-icons (Simple Icons, Font Awesome, Phosphor and
 * Remix Icon). Rendered in their brand color; pair with a light tile so dark marks stay visible.
 */
import type { IconType } from 'react-icons'
import { FaSlack } from 'react-icons/fa6'
import { PiMicrosoftOutlookLogo, PiMicrosoftTeamsLogo } from 'react-icons/pi'
import { RiGrokAiFill } from 'react-icons/ri'
import {
  SiClaude,
  SiGmail,
  SiGoogledocs,
  SiGooglecalendar,
  SiGoogledrive,
  SiImessage,
  SiJira,
  SiLinear,
  SiNotion,
  SiObsidian,
  SiTrello
} from 'react-icons/si'

const BRANDS: Record<string, { icon: IconType; color: string; name: string }> = {
  gmail: { icon: SiGmail, color: '#EA4335', name: 'Gmail' },
  // Simple Icons no longer ships Slack, so use the Font Awesome brand mark.
  slack: { icon: FaSlack, color: '#4A154B', name: 'Slack' },
  notion: { icon: SiNotion, color: '#000000', name: 'Notion' },
  teams: { icon: PiMicrosoftTeamsLogo, color: '#6264A7', name: 'Microsoft Teams' },
  gdocs: { icon: SiGoogledocs, color: '#4285F4', name: 'Google Docs' },
  trello: { icon: SiTrello, color: '#0052CC', name: 'Trello' },
  googlecalendar: { icon: SiGooglecalendar, color: '#4285F4', name: 'Google Calendar' },
  obsidian: { icon: SiObsidian, color: '#7C3AED', name: 'Obsidian' },
  imessage: { icon: SiImessage, color: '#34C759', name: 'iMessage' },
  jira: { icon: SiJira, color: '#0052CC', name: 'Jira' },
  outlook: { icon: PiMicrosoftOutlookLogo, color: '#0078D4', name: 'Outlook' },
  linear: { icon: SiLinear, color: '#5E6AD2', name: 'Linear' },
  googledrive: { icon: SiGoogledrive, color: '#4285F4', name: 'Google Drive' },
  claude: { icon: SiClaude, color: '#D97757', name: 'Claude' },
  grok: { icon: RiGrokAiFill, color: '#000000', name: 'Grok Bot' }
}

/** Returns null when there is no brand mark for the id (callers fall back to a generic icon). */
export function BrandIcon({ id, className = 'h-4 w-4' }: { id: string; className?: string }) {
  const brand = BRANDS[id]
  if (!brand) return null
  const Icon = brand.icon
  return <Icon className={className} style={{ color: brand.color }} role="img" aria-label={brand.name} />
}
