# WhisperFlow

A functional desktop prototype of WhisperFlow, a voice-first dictation app. It opens as a real macOS window. The prototype runs locally with simulated transcription; in the product, audio goes to the server for transcription and is never stored.

**Live demo:** [whisperflow-plum.vercel.app](https://whisperflow-plum.vercel.app/)

No backend. No API keys. No real microphone or AI calls. All data is dummy data held in memory and resets on reload — see `.claude/decisions/002-electron-react-desktop-stack.md` for the rationale.

## Key product bets

1. **Start with people who write all day.** Support reps and PMs at tech companies come first, because their messages repeat and the time saved is easy to measure.
2. **The drawer is the product.** Dictation isn't a screen you visit. Press ⌘⌥, speak, and clean text lands wherever you're already working.
3. **Win the daily habit first, then actions.** Month 1 nails dictation plus Gmail and Slack. Command Mode ("Hey WhisperFlow") follows in Next, across Notion and Teams.
4. **Privacy by design builds trust.** Speech goes to a cloud model for accuracy, but audio is never stored, and transcripts stay on the user's Mac.
5. **Price low and learn fast.** Pro is $12 a month, with a 14 day trial (44 days with a referral). That proves willingness to pay before we test the $15 to $30 a team would pay.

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
