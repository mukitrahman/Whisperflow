# WhisperFlow — Prototype Handover for Claude Code

## What This Is

This document is everything Claude Code needs to build the WhisperFlow functional prototype. It covers the design system, tech stack, screen inventory, user story mapping, and file locations.

---

## Tech Stack

| Layer | Choice | Why |
|-------|--------|-----|
| Framework | Next.js 16 (App Router) | SSR, file-based routing, API routes |
| Language | TypeScript | Type safety across the codebase |
| Styling | Tailwind CSS v4 | Utility-first, matches design tokens below |
| UI Primitives | Radix UI | Accessible, unstyled components (dialogs, dropdowns, toggles) |
| Icons | Lucide React | Consistent stroke icons used in all designs |
| Auth | NextAuth.js | Google OAuth + email/password |
| Payments | Stripe Checkout (test mode) | Embedded or redirect checkout |
| Deployment | Vercel | Zero-config Next.js hosting |

**Team context:** 4 full-stack engineers + 1 QA, 1-month MVP timeline, AI-first company. Platform is macOS-first for Month 1.

---

## Design System

### Color Tokens

```css
/* Backgrounds */
--bg-base: #0c0c14;
--bg-surface: #111120;
--bg-elevated: #1e1e30;

/* Borders */
--border-default: #2a2a40;

/* Text */
--text-primary: #f0f0f5;
--text-secondary: #8888a0;
--text-tertiary: #6a6a80;

/* Accent */
--accent: #8b5cf6;
--accent-hover: #7c3aed;
--accent-subtle: rgba(139, 92, 246, 0.15);
--accent-text: #a78bfa;

/* Status */
--success: #22c55e;
--warning: #f59e0b;
--danger: #ef4444;
```

### Typography

```
System font stack: system-ui, -apple-system, sans-serif
Monospace: 'SF Mono', 'Fira Code', monospace

Sizes used:
- 28px — hero headings (login page)
- 20px — plan names, section titles
- 18px — page titles, modal titles
- 15px — body text, button labels
- 14px — form inputs, secondary text
- 13.5px — nav items, descriptions
- 13px — settings labels, card text
- 12.5px — form labels (uppercase, 0.5px letter-spacing)
- 12px — badges, hints, status bar
- 11px — small badges, key caps
```

### Border Radius

```
4px — key caps, small badges
6px — tags, inline badges
8px — buttons, inputs, nav items, cards
10px — settings sections, modals inner panels
12px — plan cards, larger cards
16px — modals
50% — avatars, mic button
```

### Spacing Pattern

```
Sidebar width: 220px
Settings left nav: 200px
Content padding: 24-40px
Card padding: 16-24px
Section gaps: 16-24px
```

### Shared Components

#### App Sidebar (all authenticated screens)
- 220px wide, `#111120` background
- Logo: violet icon (32x32, rounded 8px) + "WhisperFlow" text
- Nav items: Dictation, Snippets, History, Settings (main section), Billing (bottom section)
- User row at bottom: gradient avatar circle "S" + "Sarah K."
- Active item: `#1e1e30` background + white text
- Inactive: `#8888a0` text

#### Settings Left Nav (all Settings sub-screens)
- 200px wide with tabs: Audio, Keyboard Shortcuts, Privacy, Integrations, Account
- Active tab: violet right border (3px) + `#1e1e30` background + white text
- Inactive: `#8888a0` text

#### Buttons
- Primary: `#8b5cf6` background, white text, 10px radius, 14-15px font
- Secondary: transparent, `#2a2a40` border, `#c0c0d0` text
- Danger: `#ef4444` text or background depending on severity

#### Inputs
- `#111120` background, `#2a2a40` border, 8px radius
- Focus: `#8b5cf6` border
- Placeholder: `#6a6a80`

---

## Screen Inventory — 20 Artboards

### Row 1: Auth & Onboarding

| # | File | Screen | User Stories | Description |
|---|------|--------|-------------|-------------|
| 1 | `Login.dc.html` | Login | WF-117, WF-118 | Split layout. Left hero with tagline. Right form with Google OAuth + email/password. |
| 2 | `Signup.dc.html` | Sign Up | WF-117 | Same split layout. First/last name, work email, password, Google OAuth, terms. |
| 3 | `Onboarding-Step1.dc.html` | Mic Permissions | WF-114 | 3-step stepper (step 1 active). Mic icon, permission explanation, "Grant Microphone Access" button, macOS hint. |
| 4 | `Onboarding.dc.html` | Practice Dictation | WF-115 | Step 2 active. Sample sentence with audio waveform bars. Low-stakes practice area. |
| 5 | `Onboarding-Step3.dc.html` | Quick Tour | WF-116 | Step 3 active, steps 1-2 done with green checkmarks. 3-column tips grid: Cmd+Shift+W, Cmd+R, /signoff. "Start Dictating" CTA. |

### Row 2: Dictation States

| # | File | Screen | User Stories | Description |
|---|------|--------|-------------|-------------|
| 6 | `Dictation-Idle.dc.html` | Dictation Idle | WF-101 | App sidebar + center mic button (gray/inactive). "Ready to dictate" with shortcut hints. Bottom status bar: mic name, language, Whisper version, remaining minutes. |
| 7 | `Main.dc.html` | Dictation Recording | WF-101-111 | Active recording state. Pulsing mic ring, real-time transcript panel, action bar (AI Rephrase, copy, etc.), right panel with voice commands and stats. |
| 8 | `Dictation-Rephrase.dc.html` | AI Rephrase | WF-108 | Shows original text + tone tabs (Formal/Casual/Concise/Friendly) + rephrased version with violet border. Regenerate, Use Original, Accept Rephrase actions. |
| 9 | `Usage-Warning.dc.html` | Usage Warning | WF-123, WF-404 | Warning banner at top + modal overlay showing usage meter (51/60 min), what happens at limit, Dismiss/Upgrade buttons. |

### Row 3: Snippets & History

| # | File | Screen | User Stories | Description |
|---|------|--------|-------------|-------------|
| 10 | `Snippets.dc.html` | Snippets List | WF-201-204 | 3-column grid of snippet cards. Each card shows trigger shortcut, preview text, language badge, quiet mode badge. |
| 11 | `Snippet-Create.dc.html` | Create Snippet | WF-201 | Modal over snippets page. Form: name, trigger (with "/" prefix), content textarea, language selector, category dropdown, quiet mode toggle. |
| 12 | `History.dc.html` | History | WF-301 | Date-grouped transcript entries. Each entry shows time, text preview, format badge (Markdown/Plain), word count, copy/export buttons. |
| 13 | `History-Export.dc.html` | Export Dialog | WF-302 | Modal over history. Format cards (Markdown/Plain Text/Rich Text), destination radios (Clipboard/Download/Notion), export summary. |

### Row 4: Settings

| # | File | Screen | User Stories | Description |
|---|------|--------|-------------|-------------|
| 14 | `Settings.dc.html` | Settings — Audio | WF-112 | Settings left nav + Audio tab content. Microphone selector dropdown, input level meter, noise suppression toggle, voice activity detection toggle, language selector. |
| 15 | `Settings-Shortcuts.dc.html` | Settings — Shortcuts | WF-113 | Shortcuts grouped by Dictation, AI Features, Navigation. Each row: action name, key combo with styled key caps, Edit button. One row shows "recording" state with pulsing dot. |
| 16 | `Settings-Privacy.dc.html` | Settings — Privacy | WF-119-121 | Green shield banner. Audio Processing toggles (on-device, auto-delete, retention period). Data & Training (opt-out, E2E encryption). Transcript Storage. Danger zone with Delete All Data. |
| 17 | `Settings-Integrations.dc.html` | Settings — Integrations | WF-104 | Connected section (Slack, Notion with Disconnect). Available section (Gmail, Google Docs, MS Teams, Trello with Connect). Status dots and permission descriptions. |
| 18 | `Settings-Account.dc.html` | Settings — Account | — | Profile card with avatar + plan badge. Personal info fields (name, email, password change). Connected Accounts (Google). Sign Out. Danger zone Delete Account. |

### Row 5: Billing & Checkout

| # | File | Screen | User Stories | Description |
|---|------|--------|-------------|-------------|
| 19 | `Billing.dc.html` | Billing & Plans | WF-122-125, WF-401-404 | Usage meter with trial badge. 3-tier plan cards (Free/Pro $12/Enterprise). Invoice history table. |
| 20 | `Checkout.dc.html` | Checkout | WF-401 | Left: order summary (Pro Plan features, line items, total). Right: payment form (cardholder name, card number, expiry, CVC, billing address). Stripe badge + 30-day guarantee. |

---

## User Story → Screen Mapping

```
WF-101  → Dictation-Idle, Main (activation)
WF-102  → Main (real-time transcript)
WF-103  → Settings Audio (noise suppression toggle)
WF-104  → Main, Settings-Integrations (paste into apps)
WF-105  → Main (auto-cleaned transcript)
WF-106  → Main (auto-punctuation)
WF-107  → Main (voice commands panel)
WF-108  → Dictation-Rephrase (tone selection)
WF-109  → Main (auto-formatting)
WF-110  → Main (action bar: copy, redo, rephrase)
WF-111  → Main (inline correction)
WF-112  → Settings Audio (mic picker)
WF-113  → Settings-Shortcuts (hotkey editing)
WF-114  → Onboarding-Step1 (mic permissions)
WF-115  → Onboarding (practice dictation)
WF-116  → Onboarding-Step3 (quick tour)
WF-117  → Login, Signup (email/password auth)
WF-118  → Login, Signup (Google OAuth)
WF-119  → Settings-Privacy (audio storage policy)
WF-120  → Settings-Privacy (training data opt-out)
WF-121  → Settings-Privacy (E2E encryption)
WF-122  → Billing (usage meter, plan limits)
WF-123  → Usage-Warning (limit approaching warning)
WF-124  → Backend only (rate limiting)
WF-125  → Billing (clear session/minute limits)
WF-201  → Snippets, Snippet-Create (voice shortcuts)
WF-202  → Snippets (quiet mode badge/toggle)
WF-203  → Snippets (multilingual badges)
WF-204  → Settings Audio (language auto-detect)
WF-301  → History (formatted output with badges)
WF-302  → History-Export (multi-format export)
WF-401  → Checkout (Stripe payment)
WF-402  → Billing (plan comparison cards)
WF-403  → Billing (upgrade/downgrade)
WF-404  → Usage-Warning, Billing (quota visibility)
```

---

## Navigation Map

```
Login ←→ Signup

Login → Onboarding-Step1 → Onboarding (Step2) → Onboarding-Step3 → Dictation-Idle

Dictation-Idle → Main (start recording)
Main → Dictation-Rephrase (AI Rephrase action)

App Sidebar (all authenticated screens):
  Dictation  → Main / Dictation-Idle
  Snippets   → Snippets → Snippet-Create (modal)
  History    → History → History-Export (modal)
  Settings   → Settings (Audio) → Settings-Shortcuts → Settings-Privacy → Settings-Integrations → Settings-Account
  Billing    → Billing → Checkout

Usage-Warning appears as overlay on Dictation-Idle when approaching limit
Checkout ← Billing (upgrade CTA)
```

---

## File Locations

| What | Path |
|------|------|
| User Stories (source of truth) | `/home/claude/docs/whisperflow-user-stories.md` |
| Design artboards (20 files) | `/home/claude/design/project/*.dc.html` |
| Canvas layout | `/home/claude/design/project/canvas.json` |
| Design artifact URL | `https://claude.ai/artifact/UHhp4sn9DKp3uFh95o8ERM` |
| This handover doc | `/home/claude/docs/whisperflow-prototype-handover.md` |

---

## What the Prototype Needs to Do

This is a **functional prototype**, not a production app. The goal is to demonstrate the product vision with working UI.

### Must work:
- All 20 screens rendered and navigable
- Sidebar navigation between sections
- Settings tabs switching between sub-screens
- Login/Signup forms (front-end only, no real auth needed for prototype)
- Onboarding 3-step flow
- Dictation idle → recording state toggle (simulated, no real mic)
- AI Rephrase tone switching (mocked text transformation)
- Snippet CRUD (local state or mock data)
- History list with mock entries
- Export dialog with format/destination selection
- Usage meter with mock data
- Plan cards on Billing page
- Checkout form layout (no real Stripe integration needed for prototype)
- Usage warning banner and modal
- Dark theme matching the design tokens exactly

### Nice to have:
- Smooth transitions between states
- Keyboard shortcut hints that respond to hover
- Working toggle switches in Settings

### Not needed for prototype:
- Real speech-to-text processing
- Real authentication / session management
- Real Stripe payments
- Real integrations (Slack, Notion, etc.)
- Backend API
- Real usage tracking

---

## Build Instructions for Claude Code

1. Scaffold a Next.js 16 project with TypeScript and Tailwind CSS v4
2. Install Radix UI and Lucide React
3. Set up the Tailwind config with the color tokens from the design system above
4. Build a shared `AppSidebar` component used across all authenticated screens
5. Build a shared `SettingsNav` component for the Settings sub-screens
6. Create routes matching the navigation map
7. Reference each `.dc.html` file for the exact layout, spacing, colors, and component structure of that screen
8. Use mock data for all dynamic content (transcripts, snippets, history entries, usage stats)
9. Deploy to Vercel

The `.dc.html` files are the single source of truth for every pixel. Match them exactly.
