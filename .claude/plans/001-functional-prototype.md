# Feature Implementation Plan — WhisperFlow Functional Prototype

**Overall Progress:** `100%`

## TLDR
Build WhisperFlow as a local Electron + React desktop app with no backend. It covers all 20 screens from `docs/Detailed-WhisperFlow-PRD.md`, so every MVP user story from WF-101 to WF-404 can be seen and clicked through. All data is mock data kept on the device. Dictation, AI rephrase, auth and payments are simulated. Anyone can run it with `npm install && npm start`, and it should look and feel like a real product.

## Critical Decisions
- **Stack:** Electron + React + TypeScript via electron-vite (ADR-002). It gives a real desktop window and needs no server.
- **UI:** Tailwind CSS v4 with the design system tokens, Radix UI primitives and Lucide icons. The design system and product brief are the visual reference for each screen.
- **Routing:** react-router with hash history, so it works in Electron's `file://` build.
- **Data:** dummy data for history, snippets, usage, invoices and the rest, held in one in-memory app store. Changes made during a session (add a snippet, change a setting, upgrade) show up across screens, and everything resets to the dummy data on restart. Nothing is saved.
- **Simulation:** recording plays a scripted transcript word by word, with no real mic or STT. Rephrase and export are pure functions on the text.
- **Testing:** Vitest, test-first (ADR-001).
  - `test/unit/`: pure logic (usage math, snippet expansion and validation, rephrase, transcript clean-up and formatting, export formatters).
  - `test/integration/`: React Testing Library flows across real modules and the store.
- **Window:** macOS-style frame with `titleBarStyle: 'hiddenInset'` (traffic lights) and a 1280×800 default size, matching the artboards.

## Tasks

- [x] 🟩 **Step 1: Scaffold and tooling**
  - [x] 🟩 Scaffold an electron-vite React + TS app at the repo root (main / preload / renderer)
  - [x] 🟩 Add Tailwind v4 and put the design tokens (colors, radius, font stacks) in the theme
  - [x] 🟩 Add Radix UI, Lucide, react-router
  - [x] 🟩 Set up Vitest + React Testing Library with `test/unit` and `test/integration`; get a smoke test passing
  - [x] 🟩 Configure the window (hidden-inset title bar, 1280×800, dark background, app name)
  - [x] 🟩 Fill in the Commands section of `.claude/CLAUDE.md`

- [x] 🟩 **Step 2: Data and core logic (test-first)**
  - [x] 🟩 Dummy data: user (Farhan Kabir), snippets, history entries, usage (51/60 min), plans, invoices, integrations, shortcuts
  - [x] 🟩 In-memory app store (React context), loaded with the dummy data at startup
  - [x] 🟩 Pure logic modules: usage/quota, snippet validation and expansion, transcript clean-up (fillers, punctuation, voice commands, lists), rephrase by tone, export formatters (Markdown / Plain / Rich)

- [x] 🟩 **Step 3: Shared UI**
  - [x] 🟩 `AppShell` + `AppSidebar` (260px, nav, usage meter, user row; 1000px content)
  - [x] 🟩 `SettingsNav` (200px, 5 tabs)
  - [x] 🟩 Primitives: Button (primary / secondary / danger), Input, Toggle, Select, Modal, Badge, KeyCap

- [x] 🟩 **Step 4: Auth and onboarding**
  - [x] 🟩 Login and Signup (front-end validation; "Continue with Google" is simulated)
  - [x] 🟩 Onboarding Step 1 (mic permission), Step 2 (practice dictation), Step 3 (quick tour), leading to Dictation
  - [x] 🟩 Integration test: signup, then onboarding, then dictation

- [x] 🟩 **Step 5: Dictation**
  - [x] 🟩 Idle state with mic button, shortcut hints and status bar
  - [x] 🟩 Recording state: pulsing ring, live transcript, voice commands panel, stats, action bar (copy / redo / rephrase), inline word correction
  - [x] 🟩 AI Rephrase view: tone tabs, Regenerate, Use Original, Accept
  - [x] 🟩 Usage warning: banner and modal at ≥85% of the quota; Upgrade goes to Billing
  - [x] 🟩 Integration test: record, stop, rephrase, accept, and an entry is added to History

- [x] 🟩 **Step 6: Snippets and History**
  - [x] 🟩 Snippets grid, plus a create / edit / delete modal (name, /trigger, content, language, category, quiet mode)
  - [x] 🟩 History: grouped by date, search and filter, copy per entry
  - [x] 🟩 Export dialog: format and destination; Clipboard and Download actually work, Notion is simulated
  - [x] 🟩 Integration tests: snippet CRUD; export to the clipboard

- [x] 🟩 **Step 7: Settings**
  - [x] 🟩 Audio (mic picker, level meter, noise suppression, VAD, language / auto-detect)
  - [x] 🟩 Shortcuts (key caps, edit with a recording state)
  - [x] 🟩 Privacy (toggles, retention, delete all data with a confirm step)
  - [x] 🟩 Integrations (connect / disconnect, simulated)
  - [x] 🟩 Account (profile, sign out, delete account with a confirm step)
  - [x] 🟩 Integration test: changing a setting updates the rest of the app (e.g. the mic shown in the dictation status bar)

- [x] 🟩 **Step 8: Billing and Checkout**
  - [x] 🟩 Billing: usage meter, Free / Pro / Enterprise cards with a monthly / annual toggle, invoice table, upgrade and downgrade
  - [x] 🟩 Checkout: order summary and card form with validation; success upgrades the plan to Pro (simulated)
  - [x] 🟩 Integration test: upgrade from Billing through Checkout, and the plan and quota update

- [x] 🟩 **Step 9: Desktop polish and wrap-up**
  - [x] 🟩 Native app menu and the ⌘⌥ drawer chord
  - [x] 🟩 Smooth transitions between states; keyboard hints that respond to hover
  - [x] 🟩 README run instructions (`npm install && npm start`)
  - [x] 🟩 Full test run is green; walk through the whole navigation map by hand against the artboards
  - [x] 🟩 Run `/document`: CHANGELOG and docs

- [x] 🟩 **Step 10: Home and voice wake**
  - [x] 🟩 Home dashboard above Dictation with the ⌘⌥ and “Hey WhisperFlow” CTA
  - [x] 🟩 History embedded in Home; the standalone History screen and nav item are gone
  - [x] 🟩 Simulated wake-word command mode and the wake-word toggle in Settings → Audio
  - [x] 🟩 Home connect cards for Gmail / Slack / Notion with simulated test actions
  - [x] 🟩 Working shortcuts: ⌘⌥ chord, ⌘K, ⌘,, and Space / Esc / ⌘R in the recorder
  - [x] 🟩 Usage warning reduced to a thin banner; the modal is removed

- [x] 🟩 **Step 11: Floating dictation drawer**
  - [x] 🟩 ⌘⌥ opens a frameless, always-on-top drawer at the top of the screen instead of navigating
  - [x] 🟩 Live transcript with Copy / Pause; auto-closes after 5s with a countdown ring around Close
  - [x] 🟩 Listener waveform (11 animated bars) beneath the drawer
  - [x] 🟩 Main window stays visible through the drawer; IPC close restores focus, never looks closed
  - [x] 🟩 Onboarding practice says “Press ⌘⌥” and starts from the chord

- [x] 🟩 **Step 12: Packaged desktop app**
  - [x] 🟩 electron-builder config and `npm run package:mac`
  - [x] 🟩 Custom mic icon (`resources/icon.svg` → `icon.png`), ad-hoc signed bundle
  - [x] 🟩 `release/mac-arm64/WhisperFlow.app` verified via `open` (double-click path)
  - [x] 🟩 Closing the window quits the app so the next launch always opens a window

- [x] 🟩 **Step 13: Home / History / Apps restructure**
  - [x] 🟩 History module with Dictation and Commands tabs (command history seeded + wake-word demo)
  - [x] 🟩 Apps module above Settings: Connected / Available / Coming soon
  - [x] 🟩 Home: two side-by-side mode cards, Refer a friend code modal, Tutorials with dummy thumbnails
  - [x] 🟩 Dictation module hidden; the drawer is the only dictation UI
  - [x] 🟩 Apps test actions open the drawer with a draft and a Send button
  - [x] 🟩 Settings → Integrations removed (redirects to Apps); shortcut list trimmed
  - [x] 🟩 34/34 CDP checks, typecheck, 54 tests, packaged and installed

- [x] 🟩 **Step 14: Design system implementation**
  - [x] 🟩 Extract the supplied design system into `designs/WhisperFlow_design_system/`; tokenize dark/light themes, type, spacing and radii
  - [x] 🟩 App shell: 260px sidebar, 1000px content, wordmark-only logo, sidebar usage meter and profile
  - [x] 🟩 Home: time-based greeting, two ModeCards, Share the love with the referral-code card, three tutorial cards
  - [x] 🟩 Restyle every visible screen, dialog and the drawer: flat surfaces, hairline borders, one accent primary action, sentence-case labels, 1.5px icons
  - [x] 🟩 Rename the demo user to Farhan Kabir; referral code FARHAN-K7Q2; emails, snippets, placeholders and tests updated
  - [x] 🟩 Rollback kept: tag `pre-design-system`, branch `backup/pre-design-system`, snapshot `~/GitHub/Whisperflow-pre-design`, old `/Applications/WhisperFlow.app`
  - [x] 🟩 38/38 CDP checks, typecheck, 54 tests, packaged separately as `/Applications/WhisperFlow (Design System).app`

- [x] 🟩 **Step 15: Billing entry, referral trial, simpler snippets**
  - [x] 🟩 Sidebar: removed the separate Billing nav; the usage card is a Billing link with an active state
  - [x] 🟩 Sign-up: optional referral code; a valid code adds 30 days to the 14-day trial (44 days)
  - [x] 🟩 Snippet modal: removed Language, Category and Quiet mode; new snippets default to EN / Work / quiet off
  - [x] 🟩 Billing badge reads `subscription.trialDays`; plan changes preserve it; typecheck, 54 tests, build
