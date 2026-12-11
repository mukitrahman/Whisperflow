# Changelog

## Unreleased

### Added
- Vercel browser build: `vercel.json` runs `npm run build` and publishes `out/renderer`; the web build adds an in-page drawer fallback for Start dictation, the ⌘⌥ chord and Apps test actions.
- Billing is reached from the sidebar usage card; the separate bottom Billing nav item is gone.
- Sign-up has an optional referral-code field with the placeholder `JOHNDOE-XYZ`. A valid `NAME-CODE` code (case-insensitive; e.g. JOHNDOE-XYZ or FARHAN-K7Q2) adds 30 days to the 14-day trial, for 44 days total.
- Snippet creation now asks only for name, trigger and content; language, category and quiet mode are no longer in the form.
- Design-system implementation from `designs/WhisperFlow_design_system/`: tokenized dark/light themes, the design's type scale, spacing/radii, `.wf-*` cards/buttons/nav/badges, a 260px sidebar and a 1000px content column.
- Home design pass: time-based greeting, two side-by-side mode cards, a Share the love section with the referral-code card (FARHAN-K7Q2) and three tutorial cards.
- History module with two tabs: Dictation (search, format filter, per-entry copy, export) and Commands (seeded command log plus every wake-word demo action).
- Apps module above Settings: Connected / Available / Coming soon; Gmail, Slack, Notion and Microsoft Teams can be connected, with ten more apps listed as coming soon.
- Official brand marks for every Apps entry: Simple Icons for Google Calendar, Obsidian, iMessage, Jira, Linear, Google Drive and Claude; Phosphor for Microsoft Teams and Outlook; Remix for Grok Bot; a monogram for Muse.
- Home restructure: side-by-side Dictation and Command mode instruction cards, a Refer a friend card with a referral-code modal, and Tutorials with dummy YouTube-style thumbnails.
- Apps test actions open the floating drawer with a pre-filled Slack message, Gmail draft, Notion page or Teams message and a Send button (drafts stay open until sent or closed).
- Project setup: Claude Code guidance (`.claude/CLAUDE.md`), slash commands, ADR log, issues/plans folders, VS Code recommendations.
- ADR-001: work test-first with unit and integration tests.
- ADR-002: build the prototype as a local Electron + React desktop app with no backend.
- Functional prototype: all 20 artboards as screens (auth, 3-step onboarding, dictation idle / recording / rephrase, snippets, five settings tabs, billing, checkout) plus a Home dashboard, backed by one in-memory store seeded from dummy data.
- Pure logic modules: usage/quota, snippet validation and expansion, transcript clean-up, tone-based rephrase, Markdown/Plain/RTF export, history search, auth/checkout validation, shortcut capture.
- Native app menu (Settings ⌘,, New Dictation) and the ⌘⌥ dictation chord.
- Home screen above Dictation: dictation CTA with the ⌘⌥ hint and the “Hey WhisperFlow” wake phrase, connected-tool cards (Gmail / Slack / Notion with connect + test actions), and the full history embedded (search, format filter, per-entry copy, export).
- Interactive “Hey WhisperFlow” command-mode demo (simulated Slack / Notion / Gmail actions) and a wake-word toggle in Settings → Audio.
- Working app shortcuts: ⌘K Snippets, ⌘, Settings, Space pause/resume and Esc close and ⌘R rephrase in the recorder.
- Official integration brand marks on the Home cards and Settings → Integrations (Gmail, Slack, Notion, Google Docs, Trello) via `react-icons`; Slack comes from Font Awesome because Simple Icons no longer ships it.
- Floating dictation drawer for ⌘⌥: a frameless, always-on-top window at the top center of the screen that streams the transcript, offers Copy / Pause, shows a listener waveform beneath the drawer, and closes itself after 5 seconds — the close button is ringed by an animated countdown.
- Packaged macOS app: `npm run package:mac` (electron-builder) builds `release/mac-arm64/WhisperFlow.app` with a custom icon, ad-hoc signed for local double-click use.
- README with run instructions, feature map, simulation notes and project layout.

### Changed
- Try voice command now opens the same top drawer as dictation (not a centered modal); command mode is taller, waits for the user, closes via Cancel/Done/Esc, and still records command history.
- Login and Sign Up start empty; the email fields use the placeholder `johndoe@gmail.com`, and Login no longer prefills the demo email.
- Login is locked to the fixed demo account documented in the README; other email/password combinations are rejected. The Google shortcut still signs in the demo user.
- Settings → Audio's transcription-language select now offers only English, Hindi, French and Spanish; the default is English.
- Onboarding's final step is now named Shortcuts; its tour cards use compact key caps (symbols with full accessible labels) and 11px titles so every hint stays on one line.
- The sidebar usage card is a link to Billing and shows an active border on Billing/Checkout. New snippets default to English / Work / quiet off, while existing snippets keep their values.
- Plan changes preserve the trial length; the Billing trial badge reads `subscription.trialDays` instead of the hardcoded 14.
- Demo user renamed to Farhan Kabir (`farhan.kabir@company.com`); the referral code derives from the first name (FARHAN-K7Q2), and emails, snippets, placeholders and tests were updated.
- App-wide visual pass: flat surfaces with hairline borders, no gradients or shadows, one accent primary action per view, sentence-case labels, 1.5px Lucide icons. Settings, Billing/Checkout, auth, onboarding, the drawer and the export/snippet dialogs were restyled without changing routes, handlers or data.
- The sidebar uses the wordmark only (no logo mark) and shows the existing monthly usage and profile.
- History is its own module again (it was briefly embedded in Home).
- The Dictation module is hidden: no sidebar item or routes; Home's Start dictation, the app menu and ⌘⌥ all open the floating drawer.
- Settings → Integrations moved into the Apps module; `/settings/integrations` redirects to `/apps`, and the shortcut list now covers only the drawer, Snippets and Settings.
- Pinned `@vitejs/plugin-react` to v4 and `jsdom` to v30. v5's rolldown-based transform deadlocks the renderer build on Vite 7, and jsdom 31 hangs on init in this environment; both made `npm run build` / `npm test` never finish.
- Usage warning on dictation is a thin, non-blocking banner (near or at the cap); there is no dialog.
- Keyboard key caps now respond to hover.
- Select options use the `label` attribute instead of text children, so a mic name is no longer duplicated in the accessibility tree while keeping the native dropdown label.
- Every sign-in (Google included) runs the full 3-step onboarding tour and lands on Home.
- The dictation composer has a close button that stops the session and returns to the idle screen.
- Dictation shortcut is the ⌘⌥ chord; it now opens the floating drawer instead of navigating to the Dictation screen. Electron cannot register a modifier-only global hotkey, so the renderer handles it while the window is focused; the View menu's reload moved to ⌘⇧R to free ⌘R for rephrase.
- Onboarding's practice step now says “Press ⌘⌥” instead of “Hold to practice”, and the chord starts the practice.
- Home reflects the wake-word setting: turning it off in Settings → Audio replaces the demo button with “Enable voice wake”.
- Closing the window now quits the prototype instead of leaving a windowless process alive on macOS, so the next launch always opens a desktop window.

### Removed
- Usage warning modal and the exceeded-plan “Upgrade to keep dictating” gate.

### Fixed
- The drawer's 5s countdown now starts only after the scripted dictation finishes; the main-process fallback is 60s so it no longer closes mid-dictation. Copy is a visible button and writes to the system clipboard through the preload (browser fallback: `navigator.clipboard`, then a textarea).
- `npm run build` completes; all three bundles (main, preload, renderer) write to `out/`.
- `Trello` icon was removed from Lucide v1; the Trello integration now uses `Kanban`.
- Onboarding practice step's timer cleanup returned `null`, which failed the strict TypeScript check.
- The ⌘⌥ drawer no longer hides the main window while it is open. `setVisibleOnAllWorkspaces` was hiding the app's window on macOS; it is removed now. The drawer closes over IPC instead of `window.close()` (unreliable in packaged builds), and the main window is re-shown and re-focused when it closes.
- The app activates its window on launch, so a double-click always brings WhisperFlow to the front instead of opening behind.
- Clicking the dock icon restores the main window if it is hidden or minimized (previously it only reopened the window if none existed).
- `npm test` is green: 54 tests across 11 files.
- The billing integration test opens Billing from the usage card.
- Verified over CDP: referral signup shows a 44-day trial, the sidebar has no Billing nav item, the usage card opens the Billing module, and the snippet dialog has only name / trigger / content.
- Billing and Checkout test assertions follow the new sentence-case headings (`Billing and usage`, `Payment details`, `Current plan`).
- Design verification: 38/38 CDP checks cover Home, every visible screen, dark/light tokens, no gradients/shadows and the drawer; the redesigned app is packaged separately as `/Applications/WhisperFlow (Design System).app` while the old app remains at `/Applications/WhisperFlow.app`.
