# WhisperFlow

A functional desktop prototype of WhisperFlow, a voice-first dictation app. It opens as a real macOS window, works entirely offline, and covers all 20 screens from the design handover.

No backend. No API keys. No real microphone or AI calls. All data is dummy data held in memory and resets on reload — see `.claude/decisions/002-electron-react-desktop-stack.md` for the rationale.

## Demo credentials

The prototype accepts one fixed account for email/password sign-in:

- **Email:** `farhan.kabir@company.com`
- **Password:** `WhisperFlow@2026`

`Continue with Google` also signs in this demo account. Any other email/password combination is rejected.

## Run it

```bash
npm install
npm start
```

This opens the app in a new Electron window at 1280×800 with the macOS traffic-light title bar. Hot reload is on.

```bash
npm run build       # production bundles into out/
npm run typecheck   # strict TypeScript check
npm test            # Vitest: all unit + integration tests
npm run test:watch  # tests in watch mode
```

Node 20.19+ (or 22.12+) is recommended. If the first `npm install` finishes without downloading Electron (rare, happens when post-install scripts are disabled), run `node node_modules/electron/install.js` once.

### Build a double-clickable macOS app

```bash
npm run package:mac
```

This writes `release/mac-arm64/WhisperFlow.app`. Double-click it in place, or drag it into `/Applications`. The bundle is ad-hoc signed for local use (not notarized), so Gatekeeper may block it if it is copied from another machine.

Two pins are deliberate: `@vitejs/plugin-react` stays on v4 (v5's rolldown transform deadlocks the renderer build on Vite 7) and `jsdom` stays on v30 (v31 hangs on init here). Both block `npm run build` / `npm test` on the newer versions.

## Deploy on Vercel

`vercel.json` builds the browser app with `npm run build` and publishes `out/renderer`. The GitHub-connected Vercel project redeploys on every push to `main`.

The browser build has no Electron bridge, so Start dictation, the ⌘⌥ chord and Apps test actions open the drawer as an in-page route instead of a separate always-on-top window. Close, Esc, Send and the 5-second timer return via browser history. Native-only behavior (a separate window and a global shortcut while the app is unfocused) stays desktop-only.

## Design system

The app follows `designs/WhisperFlow_design_system/` (tokens.css / tokens.json, `Implementation.md`, component APIs and previews). Dark tokens are the default; light tokens are defined on `[data-theme='light']` but there is no theme toggle. The look is flat surfaces with hairline borders, no gradients, no shadows, one accent primary action per view, sentence-case labels and 1.5px Lucide icons, with a 260px sidebar around a 1000px content column. The wordmark is text only — no logo mark. `src/renderer/src/styles.css` maps the tokens into Tailwind `@theme` and the `.wf-*` component classes.

## Keyboard shortcuts

| Keys | Action |
|---|---|
| ⌘⌥ | Open the floating dictation drawer (5s countdown after the dictation ends) |
| ⌘K | Open Snippets |
| ⌘, | Open Settings |

The ⌘⌥ chord works while the WhisperFlow window is focused — Electron cannot register a modifier-only global hotkey. The drawer floats above the app, streams the transcript, offers Copy, shows a listener waveform beneath the card, and its close button is ringed by a 5-second countdown that starts when the dictation ends. The main window stays visible throughout and is refocused when the drawer closes. Apps test actions open the same drawer in draft mode with a Send button. Home's Try voice command opens it in command mode with the wake-word actions.

The full-screen Dictation module is intentionally not routed in this build; dictation lives in the drawer.

## What's in it

**The core flows**, with dictation living in the floating drawer:

| Area | Screens |
|---|---|
| Auth | Login, Sign Up (optional referral code adds 30 days to the 14-day trial) |
| Onboarding | Mic permission → Practice dictation → Shortcuts |
| Home | Time-based greeting; two mode cards (Dictation ⌘⌥, Command mode “Hey WhisperFlow”); Share the love with the FARHAN-K7Q2 referral card; three tutorial cards |
| History | Dictation and Commands tabs; search, format filter, copy and export for dictations |
| Apps | Connected / Available / Coming soon; Gmail, Slack, Notion and Microsoft Teams with official brand marks, plus ten coming-soon apps; test actions open the drawer |
| Drawer | ⌘⌥ floating window: live transcript, Copy / Pause, listener waveform, 5s countdown after the dictation ends; draft mode with Send from Apps |
| Snippets | Grid + create / edit / delete modal with name, trigger and content (validation) |
| Export | Modal with Markdown / Plain / Rich Text + clipboard / download / Notion |
| Settings | Audio (incl. wake word), Keyboard shortcuts, Privacy, Account |
| Billing | Opened from the sidebar usage card; usage meter, 3-tier plan picker, invoice table, Checkout |

**Covers the MVP flows** (WF-101 through WF-404) from `docs/user-stories.md`; the original full-screen dictation screens stay in the codebase but are no longer routed.

## What it simulates

- **Demo user** — Farhan Kabir (`farhan.kabir@company.com`); the referral code derives from his first name (FARHAN-K7Q2).
- **Referral code** — any valid `NAME-CODE` code (e.g. JOHNDOE-XYZ or FARHAN-K7Q2) adds 30 days to the 14-day trial at signup, for 44 days total. The signup field uses JOHNDOE-XYZ as its placeholder.
- **Recording** streams a scripted transcript word by word (see `demoDictation` in `src/renderer/src/data/dummy.ts`). No real microphone is read.
- **Dictation drawer** — the ⌘⌥ drawer streams the same scripted transcript in a 5-second always-on-top window; nothing is recorded.
- **Connected tools** — connect Gmail / Slack / Notion on Home and send a test email, message or page; nothing leaves the app.
- **Wake word** — the Home CTA’s “Try voice command” simulates hearing “Hey WhisperFlow”, then runs Slack / Notion / Gmail actions. Toggle it in Settings → Audio.
- **AI Rephrase** is a rules engine producing deterministic Formal / Casual / Concise / Friendly variants.
- **Transcript clean-up** handles filler words, auto-punctuation, spoken commands ("period", "new line") and spoken lists.
- **Sign-in with Google** is a one-click shortcut that signs the dummy user in.
- **Stripe checkout** validates the card (Luhn + expiry + CVC) and "subscribes" in-memory. Nothing is charged.
- **Clipboard** and **Download** exports work for real. **Notion** export is simulated.

## Project layout

```
src/
  main/              Electron main process (window creation, app menu hook)
  preload/           contextBridge — exposes a tiny safe API to the renderer
  renderer/
    index.html       Vite entry
    src/
      main.tsx       mounts React under HashRouter (works under file://)
      App.tsx        routes + guard
      data/          dummy data + domain types
      store/         AppStore (React context, in-memory, reset on reload)
      lib/           pure logic: usage, snippets, transcript, rephrase, export, history, auth, checkout, shortcuts
      components/    layout (AppShell, AppSidebar, SettingsNav, AuthShell) + ui primitives + dictation bits
      screens/       one folder per feature, matching the product brief and design system
test/
  unit/              pure-logic tests (47)
  integration/       full React flows over the real store (7)
docs/                   product brief, user stories, prompt log
.claude/             CLAUDE.md, ADRs, plans
```

## Design system

Tailwind CSS v4 with the handover's tokens baked in. Colors are available as utilities: `bg-base`, `bg-surface`, `bg-elevated`, `text-primary`, `text-secondary`, `bg-accent`, `border-line`, and so on. See `src/renderer/src/styles.css`.

Integration brand marks come from `react-icons` (Simple Icons; Slack from Font Awesome Free, CC BY 4.0).

## Conventions

- **Test-first.** Pure logic in `lib/` lives under `test/unit/`. UI flows live under `test/integration/`. See ADR-001.
- **No persistence.** The in-memory store resets on reload. Changing dummy seeds means editing `src/renderer/src/data/dummy.ts`.
- **No secrets.** There are none in this prototype, and none ever need to be. `.env*` is gitignored.
- **Branch strategy.** Local-only `main` unless the user asks to push.
