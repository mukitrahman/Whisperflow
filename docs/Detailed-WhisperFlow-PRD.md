# WhisperFlow — Product Requirements Document

**Status:** Ready for implementation  
**Version:** 1.0  
**Date:** 2026-12-11  
**Product:** WhisperFlow  
**Build target:** local-first macOS MVP (Electron + React + TypeScript) with an optional browser preview  
**Visual source of truth:** `designs/WhisperFlow_design_system/` in the WhisperFlow repo

---

## 1. Product summary

WhisperFlow is a voice-first dictation app for people who think faster than they type.

Press **⌘⌥** inside the app and a floating drawer drops from the top of the screen, streams the dictation live, and gives the user Copy, Pause and Close. Say **“Hey WhisperFlow”** in command mode and the app can turn the thought into an action in Slack, Notion, Gmail or another connected tool.

Around the drawer, WhisperFlow provides a calm workspace: a Home screen with the two modes, a searchable dictation and command history, a library of reusable snippets, a connection hub for work apps, usage/trial/referral/billing, and settings for audio, shortcuts, privacy and the account.

The MVP is local-first and intentionally simulated: no backend, no real microphone, no real speech-to-text, no real AI, no real OAuth, no real Stripe and no real integrations. It exists to make every product decision visible and testable before production services are wired in. §15 defines the production path.

### One-sentence promise

**Capture the thought while it is still a thought, then copy it or act on it without leaving the flow.**

---

## 2. Problem

Knowledge workers lose thoughts between thinking and capturing them. Opening a dictation app, finding the right window, starting a recording, copying the result and pasting it back into the work costs more than typing the sentence would have.

The product must remove that friction:

- Start in one gesture, not a workflow.
- Show the words immediately so the user trusts the tool.
- Make the result sendable: cleaned up, punctuated, correctly formatted.
- Put the result where the work happens.
- Make repeated text trivial through snippets.
- Let the same voice turn a thought into an action inside another app.
- Be transparent about privacy, limits and price.

The original product goals are tracked as WF-101 → WF-404 (see Appendix B). This PRD turns those problems into a buildable MVP plus a production path.

---

## 3. Goals and non-goals

### 3.1 Goals

1. A new user can sign in, finish onboarding, and complete a dictation in under two minutes.
2. A dictation can be started from one obvious action (Home or ⌘⌥), read live, copied, paused and closed without touching another screen.
3. The dictation capture feels complete before it disappears: the countdown starts only after the transcript ends.
4. Every core module — Home, History, Snippets, Apps, Settings, Usage/Billing — has a designed empty, normal and error state.
5. Trial, referral and usage are understandable from the sidebar and Billing without a sales call.
6. The product looks and behaves like one deliberate system, not a collection of screens.
7. The MVP can be rebuilt from this document without inventing routes, flows or labels.

### 3.2 Non-goals for the MVP

- Real speech-to-text, real audio capture or audio storage.
- Real AI rephrase, filler removal, punctuation or formatting.
- Real Google OAuth, real Stripe or real invoices.
- Real Gmail, Slack, Notion or Teams connections.
- Cloud sync, a backend, accounts, teams or persistence across reloads.
- A global hotkey that works while WhisperFlow is not focused.
- A full-screen Dictation module; dictation lives in the drawer.
- A separate Billing nav item; Billing is opened from the usage card.
- Theming/light mode as a user-facing toggle.
- Mobile, Windows or Linux clients.

The production versions of the deferred items are specified in §15.

---

## 4. Personas

| Persona | Context | What they need from WhisperFlow |
|---|---|---|
| **Alex, knowledge worker** | Writes follow-ups, notes and Slack updates all day | Start fast, trust the live transcript, copy a clean result |
| **Priya, support rep** | Repeats the same greetings and troubleshooting steps 50+ times a day | Snippets, quiet dictation, multilingual input |
| **Sam, product manager** | Moves between meetings, Notion, Google Docs and Slack | Structured output, export in the right format, a command mode that acts across tools |
| **Maya, security-conscious user** | Handles customer data and internal strategy | Audio that is never stored, no training on her content, clear privacy controls |
| **Jordan, first-time user** | Tries the app for two minutes before deciding | A guided mic setup, a safe practice run, and a tour of the shortcuts that matter |
| **Riya, growth-minded user** | Refers teammates and evaluates the paid plan | A visible referral code, a clear trial bonus, and transparent usage and pricing |

---

## 5. Product principles

1. **One gesture to capture.** The path from thought to transcript is Home → Start, or ⌘⌥ from any screen in the app.
2. **The drawer is the product.** Dictation is not a destination screen. It appears, does its job, and gets out of the way.
3. **Finish before the timer.** Never count down, auto-close or “load” while the user is still being transcribed.
4. **One primary action per view.** Everything else is secondary or quiet. The accent is reserved for the action that moves the user forward.
5. **Calm surfaces.** Flat cards, hairline borders, no gradients and no drop shadows. State is communicated with type, spacing, iconography and a status word.
6. **Private by default and transparent.** Audio is never stored, and the UI says so. The MVP captures no audio at all. In production, audio is streamed securely for transcription and discarded right after; only text is kept. The production path must keep that promise.
7. **No dead ends.** Every empty state explains the next action. Every blocking validation says what to change.
8. **Sentence case, plain words.** Labels are short, human and sentence-cased. Badges may be uppercase; sentences should not shout.
9. **Keyboard-first, mouse-friendly.** Shortcuts are visible and discoverable; every shortcut also has a visible control.
10. **One system.** The same shell, tokens, components and spacing rules apply to every screen, dialog and drawer state.

---

## 6. Scope, simulation policy and build order

### 6.1 MVP definition

The MVP is a single-user, local-first macOS app that makes the complete WhisperFlow experience clickable and testable. Data is in memory and resets when the window reloads. There is no server.

The MVP ships with:

- Auth (email/password and Google shortcut) and a 3-step onboarding.
- Home, History, Snippets, Apps, Settings, Billing and Checkout.
- The floating dictation drawer and the command-mode demo.
- Trial, referral code, usage limits and simulated upgrade flow.
- The design system, keyboard shortcuts and a packaged macOS app.
- An optional browser build that mirrors the product with an in-page drawer.

### 6.2 What is simulated in the MVP

| Area | MVP behavior | Production replacement |
|---|---|---|
| Speech-to-text | A scripted transcript streams word by word; no mic is read | Real cloud STT (Deepgram) with live partials; a local Whisper mode follows later |
| Pause/resume | Stops or resumes the scripted stream | Stops/resumes the real audio capture |
| AI processing | Rephrase/clean-up rules exist in code; the MVP surfaces only the transcript and copy | Real filler removal, punctuation, rephrase, lists and formatting |
| Google sign-in | One-click shortcut; no external account | OAuth 2.0 with a real Google client |
| Stripe checkout | Fake card with Luhn/expiry/CVC validation; in-memory plan change | Stripe Checkout/Elements and webhooks |
| Integrations | Connect/disconnect state and pre-filled test drafts | OAuth scopes and real send/create calls |
| Command mode | Simulated wake word and Slack/Notion/Gmail actions | Real wake word + real integration actions |
| Referral attribution | Valid code adds trial days in memory | Server-side attribution, fraud checks and rewards |
| Persistence | In-memory seed; reset on reload | Local database and encrypted sync |
| Global activation | ⌘⌥ chord while the app is focused | A true system-wide hotkey or Accessibility/launch-at-login flow |

### 6.3 Recommended build order

1. Design tokens, app shell, route skeleton and in-memory store.
2. Auth, onboarding and the seed data.
3. Home and the sidebar/usage card.
4. The dictation drawer state machine and Copy.
5. Command mode and history.
6. Apps, snippets and settings.
7. Usage, trial, referral, Billing and Checkout.
8. Accessibility, responsive behavior and visual audits.
9. macOS packaging and the browser preview.
10. Test pass, release candidate and production follow-ups.

---

## 7. Success metrics

### MVP quality metrics

- **Activation:** ≥ 90% of test users complete onboarding and start a dictation in the first session.
- **Drawer completion:** ≥ 80% of test users let the transcript finish and see the post-dictation countdown.
- **Copy success:** ≥ 90% of test users who click Copy get the full transcript on the clipboard.
- **Comprehension:** ≥ 80% can explain the difference between Dictation Mode and Command Mode after Home.
- **Referral comprehension:** ≥ 80% can find their own code and explain the 30-day trial bonus.
- **No dead ends:** 0 critical flows in the test plan end without a visible next action.

### Product metrics to instrument in production

- Time from sign-in to first completed dictation.
- Dictation sessions per active user per week.
- Copy per completed dictation.
- Snippet uses per active user.
- Command-mode actions per active user.
- Referral link/code conversion and trial-to-paid conversion.
- Free-to-Pro conversion and churn.
- 4-week retention and NPS.

---

## 8. Information architecture

### 8.1 App shell

- **Sidebar:** 260px, fixed; wordmark only; no logo mark.
- **Main content:** centered, max 1000px; 40px outer top/bottom padding; 40px section spacing.
- **Sidebar navigation:** Home, History, Snippets, Apps, Settings.
- **Sidebar footer:** usage card, then profile.
- **Billing:** no separate nav item. The usage card is the Billing entry. It links to `/billing` and shows an active border when Billing/Checkout is open.
- **Dictation:** no sidebar item and no routes. The drawer is the only dictation UI.
- **Integrations:** no Settings tab. `/settings/integrations` redirects to `/apps`.

### 8.2 Routes

| Route | Screen | Access |
|---|---|---|
| `/login` | Login | Anonymous |
| `/signup` | Sign Up | Anonymous |
| `/onboarding/:step` | Step 1–3 | Signed in, not onboarded |
| `/home` | Home | Signed in, onboarded |
| `/history` | History | Signed in, onboarded |
| `/snippets` | Snippets | Signed in, onboarded |
| `/apps` | Apps | Signed in, onboarded |
| `/settings/audio` | Settings → Audio | Signed in, onboarded |
| `/settings/shortcuts` | Settings → Keyboard shortcuts | Signed in, onboarded |
| `/settings/privacy` | Settings → Privacy | Signed in, onboarded |
| `/settings/account` | Settings → Account | Signed in, onboarded |
| `/billing` | Billing and usage | Signed in, onboarded |
| `/billing/checkout` | Checkout | Signed in, onboarded |
| `/overlay` | Dictation drawer | Electron drawer window or web fallback |
| `/dictation*` | Redirect to Home | Legacy; no dictation module |
| `/settings/integrations` | Redirect to Apps | Legacy |
| `*` | Home if signed in, otherwise Login | — |

Use a hash router so the packaged `file://` build and the static browser build both work.

### 8.3 Screen inventory

1. Login.
2. Sign Up.
3. Onboarding: Grant microphone access.
4. Onboarding: Practice dictation.
5. Onboarding: Shortcuts.
6. Home.
7. History: Dictation tab.
8. History: Commands tab.
9. Snippets library.
10. Snippet create/edit dialog.
11. Apps.
12. Settings: Audio.
13. Settings: Keyboard shortcuts.
14. Settings: Privacy.
15. Settings: Account.
16. Billing and usage.
17. Checkout.
18. Export dialog.
19. Dictation drawer (normal dictation).
20. Dictation drawer (draft from an App test).
21. Dictation drawer (command mode).
22. Referral invite modal.
23. Tutorial preview modal.
24. Sign-out/delete confirmations.
25. Usage warning banner.

---

## 9. Cross-cutting requirements

### 9.1 Design system

The visual layer follows the supplied WhisperFlow design system:

- Dark tokens are the default. Light tokens exist and are applied with `data-theme="light"`; there is no user-facing theme toggle.
- No hardcoded colors, spacing or radii outside the token layer.
- Flat surfaces, hairline borders, no gradients, no drop shadows, no emoji.
- One accent primary action per view; secondary and quiet actions are visually subordinate.
- 1.5px Lucide-style icons.
- Sentence-case labels; short, plain copy.
- The wordmark is text only; no standalone logo mark in the sidebar.
- Body text must meet 4.5:1 contrast; large text and icons 3:1.
- Every interactive control gets a 2px accent focus outline with a 2px offset.
- Status colors are always paired with a word or icon.

The token values and type rules are in Appendix A.

### 9.2 Accessibility

- Every icon-only button has an accessible name.
- Every input has a label; errors are connected to the field and announced.
- Dialogs have a title and description; focus is trapped while open and restored on close.
- The keyboard can reach every action, including the drawer Copy/Pause/Close and the sidebar usage card.
- Status changes in the drawer (“Listening”, “Dictation complete”) are visible and understandable without color.
- Motion respects `prefers-reduced-motion` where the implementation supports it.
- The drawer must not be the only way to access the transcript; the Copy control is always present once text exists.

### 9.3 Feedback, empty and error states

- Every destructive action has a confirmation dialog with Cancel and a danger action.
- Every empty list has a short explanation and, where useful, a primary next action.
- Every validation error is inline next to the field; no alert-only errors.
- A failed Copy does not show “Copied”; it leaves the label as “Copy” and can be retried.
- The drawer’s status words are: `Listening`, `Paused`, `Dictation complete`, plus the draft title in draft mode.
- The usage warning is a thin banner. It is not a modal and does not block dictation in the MVP.

### 9.4 Data and state

- One React context/reducer store seeded from `dummy.ts`.
- All screens read and write the same in-memory state; changes are visible immediately across screens.
- Reloading resets to the seed. This is intentional for the MVP and must be stated in the README.
- Stable IDs for snippets, history, commands and invoices.
- No server calls, local storage, cookies or analytics in the MVP.

### 9.5 Performance targets

- Cold start to a visible window: < 2 seconds on a modern Mac.
- Route change: < 150ms.
- Drawer open animation: 180–320ms; no layout jank.
- Typing/streaming transcript: no dropped frames at the demo speed.
- Production build completes and the packaged app launches from `/Applications`.

### 9.6 Browser preview

The renderer must run without the Electron preload:

- No `window.whisperflow` access may throw.
- Start dictation, the ⌘⌥ chord and Apps test actions open the drawer as `#/overlay` in the same page.
- Close, Esc, Send and the 5-second countdown return via browser history.
- Copy uses `navigator.clipboard` or a textarea fallback.
- The browser build is static; a hash router avoids server rewrites.

---

## 10. User stories and acceptance criteria

All stories below are **MVP** unless the ID starts with `PROD-`. Each acceptance criterion is testable and must be covered by a unit, integration, E2E or manual acceptance check.

---

### 10.1 Auth and onboarding

#### AUTH-01 — Sign in with email and password

**Story:** As a returning user, I want to sign in with my email and password so that I can get back to my workspace.

**Acceptance criteria:**
- The Login screen shows `Work email` and `Password` fields and a primary `Sign in` button.
- A malformed email shows `Enter a valid email address`.
- An empty password shows `Enter your password`.
- A valid form signs the demo user in and routes to `/onboarding` (every sign-in runs onboarding in this MVP).
- The screen also offers `Continue with Google` and a link to create an account.
- No network request is made.

#### AUTH-02 — Continue with Google

**Story:** As a Google Workspace user, I want a one-click Google sign-in so that I do not create another password.

**Acceptance criteria:**
- `Continue with Google` signs the demo user in and routes to `/onboarding`.
- No OAuth window or network request appears in the MVP.
- The action is a secondary button, visually distinct from the primary sign-in.
- If the user is already signed in, `/login` redirects to Home (or onboarding if not completed).

#### AUTH-03 — Create an account with an optional referral code

**Story:** As a new user, I want to create an account and optionally apply a friend’s referral code so that I can start with a longer free trial.

**Acceptance criteria:**
- Sign Up asks for first name, last name, work email, password and an optional referral code.
- First name, last name, email and password are validated inline; password requires at least 8 characters.
- The referral code field is labelled `Referral code`, has the placeholder `JOHNDOE-XYZ`, and shows the hint `Optional — adds 30 days to your 14-day free trial`.
- A blank referral code is valid and grants the default 14-day trial.
- A non-blank code is normalized (trim + uppercase) and must match `NAME-CODE` (e.g. `JOHNDOE-XYZ` or `FARHAN-K7Q2`).
- An invalid code shows `Enter a valid referral code, or leave it blank` and blocks account creation.
- A valid code creates the account and adds 30 days to the trial, for 44 days total.
- The new first/last name and email appear across the app (Home greeting, sidebar, Account).
- The account is signed in and routed to onboarding; no email verification is required in the MVP.
- The referral code is not stored as part of the user profile in the MVP; only its trial effect is stored.

#### AUTH-04 — Sign out

**Story:** As a user, I want to end my session so that another person cannot use my workspace.

**Acceptance criteria:**
- Account → `Sign out` returns to `/login`.
- Signing out resets the in-memory state to the demo seed.
- The session guard prevents access to authenticated routes until sign-in again.

#### AUTH-05 — Route guard

**Story:** As the product, I need to keep anonymous and signed-in users on the right screens.

**Acceptance criteria:**
- Anonymous visits to authenticated routes redirect to `/login`.
- Signed-in, not-onboarded users are routed to `/onboarding`.
- Signed-in, onboarded users visiting `/login` or `/signup` go to `/home`.
- Unknown routes go to Home if signed in and onboarded; otherwise Login.

#### ONB-01 — Grant microphone access

**Story:** As a first-time macOS user, I want a clear explanation and a working microphone permission step so that I can trust the app with audio.

**Acceptance criteria:**
- Step 1 of 3 is labelled `Grant microphone access`.
- The screen explains that audio is never stored.
- `Grant microphone access` requests the browser/OS microphone permission.
- After a successful request, the button is replaced by a success chip `Microphone access granted`.
- `Continue` is disabled until access is granted.
- In the prototype, a denied prompt may still continue (the demo has no real mic); the UI must not dead-end the user.
- A tip explains where to re-enable the microphone in macOS System Settings.

#### ONB-02 — Practice dictation

**Story:** As a nervous first-time user, I want a low-stakes practice run so that my first real dictation is not my first attempt.

**Acceptance criteria:**
- Step 2 is labelled `Practice dictation`.
- The screen shows the sentence “WhisperFlow turns what I say into what I'd write.”
- The copy says `Press ⌘⌥` (not “Hold”).
- Pressing the ⌘⌥ chord or clicking the primary practice button starts a 2.5-second simulated waveform.
- After the simulation, the success chip `Sounds great` appears.
- The secondary action says `Skip` before completion and `Continue` after.
- Nothing is saved.

#### ONB-03 — Shortcuts step

**Story:** As a new user, I want to see the shortcuts that matter so that I can use the product without reading documentation.

**Acceptance criteria:**
- The final step is named `Shortcuts` in the stepper (not “Quick tour”).
- It shows two cards: Start dictating (`⌘ + ⌥`) and Expand snippets (`/signoff`).
- Every card title and key hint fits on one line at the default window width.
- The tour key caps use compact symbols with full names available in `aria-label`/`title`; full key labels remain in the rest of the app.
- The primary action is `Start dictating`.
- Completing the step marks onboarding complete and routes to `/home`.

#### ONB-04 — Onboarding completion

**Story:** As a new user, I want to arrive at a useful Home screen once onboarding is complete.

**Acceptance criteria:**
- `Start dictating` marks the user onboarded and lands on Home.
- The Home greeting uses the user’s first name.
- The onboarding tour is not shown again during the same signed-in session unless the state is reset.
- Every sign-in runs onboarding again in this MVP.

---

### 10.2 Home and app shell

#### NAV-01 — Sidebar navigation

**Story:** As a user, I want a stable left navigation so that I can move between the product’s core areas.

**Acceptance criteria:**
- The sidebar is 260px wide and contains Home, History, Snippets, Apps and Settings.
- The active item uses the accent-tinted nav state.
- The sidebar footer contains the usage card and the profile.
- There is no Billing nav item and no Dictation nav item.
- There is no Integrations item under Settings.
- The wordmark is text only and has no separate logo mark.

#### NAV-02 — Usage card opens Billing

**Story:** As a user, I want to click my usage card to see Billing so that usage and plan live in one place.

**Acceptance criteria:**
- The usage card is a link with the accessible name `Usage and billing`.
- Clicking the card routes to `/billing`.
- The card shows an active border when Billing or Checkout is active.
- The card shows used minutes, the plan limit, a progress bar, reset text and the current plan badge.
- The card has a visible hover/pressed state; it is not a dead card.
- The Billing module still exists; only the separate nav item is gone.

#### NAV-03 — Legacy redirects

**Story:** As a user following an old link, I want to land somewhere useful rather than on a broken page.

**Acceptance criteria:**
- `/dictation` and its children redirect to `/home`.
- `/settings/integrations` redirects to `/apps`.
- Unknown authenticated routes go to `/home`; unknown anonymous routes go to `/login`.

#### HOME-01 — Time-based greeting

**Story:** As a user, I want a personal Home screen so that the workspace feels alive and mine.

**Acceptance criteria:**
- Home shows `Good morning, {firstName}`, `Good afternoon, {firstName}` or `Good evening, {firstName}` based on local time.
- The first name comes from the signed-in user; the seed is Farhan.
- The greeting is the page’s single H1.

#### HOME-02 — Dictation Mode card

**Story:** As a user, I want one clear way to start dictating so that I do not have to hunt for it.

**Acceptance criteria:**
- Home shows a card titled `Dictation Mode`.
- The card explains `Press ⌘⌥ and speak.`
- The primary button says `Start dictation` and opens the dictation drawer.
- The button uses the accent primary style; it is the only primary action on Home.
- The card is keyboard reachable.

#### HOME-03 — Command Mode card

**Story:** As a user, I want to understand that my voice can take action in other apps, not only produce text.

**Acceptance criteria:**
- Home shows a card titled `Command Mode`.
- The card explains `Press ⌘⌥ and say “Hey WhisperFlow”.`
- When the wake-word setting is on, a secondary `Try voice command` button opens the command-mode demo.
- When the setting is off, the secondary action is `Enable voice wake` and routes to `/settings/audio`; a short explanation says voice wake is off.
- The card does not compete with the Start dictation primary.

#### HOME-04 — Share the love and referral code

**Story:** As a user, I want to invite a teammate and see my own code so that I can extend my trial and share the product.

**Acceptance criteria:**
- Home has a `Share the love` section with an invite card and a code card.
- The invite card explains the friend referral terms: one month of Pro free for each friend who buys Pro.
- `Invite friends` opens a modal with the current user’s referral code and a short instruction.
- The code card shows the code, a Copy control and a confirmation when copied.
- The code is derived from the account (MVP demo: first name uppercase + `-K7Q2`, e.g. `FARHAN-K7Q2`).
- The code is not hardcoded to a single user; a new account shows its own derived code.
- The modal has a clear close action and does not block the rest of Home after closing.

#### HOME-05 — Tutorials

**Story:** As a new user, I want a few short tutorials so that I can learn the product without leaving it.

**Acceptance criteria:**
- Home shows three flat tutorial cards: `Meet WhisperFlow`, `Dictation Mode` and `Command Mode`.
- Each card shows a duration and a small play affordance; no real video is required in the MVP.
- Clicking a card opens a preview modal that explains the topic and states that playback is simulated.
- The cards are keyboard accessible and do not navigate away from the app.

#### HOME-06 — Wake-word demo

**Story:** As a user, I want to see what command mode feels like so that I understand its value.

**Acceptance criteria:**
- The demo opens in the same top drawer as dictation. It starts in a `Listening…` phase with a pulsing mic and the copy `Say “Hey WhisperFlow” to activate command mode.`
- After a short simulated listening beat, it moves to `Command mode` with `Heard: “Hey WhisperFlow”`.
- It offers three actions: send the recap to Slack, create a Notion page, or draft an email in Gmail.
- Choosing an action adds a command entry to History → Commands and shows the result.
- The result state says `Simulated for the prototype.` where applicable.
- The demo closes via Done/Cancel without side effects beyond the command history entry.

---

### 10.3 Dictation drawer

The drawer is the heart of the MVP. It has two modes: normal dictation and a pre-filled draft from Apps. The state machine is in §11.2.

#### DICT-01 — Open the drawer

**Story:** As a user, I want dictation to appear over my work so that I can capture a thought without switching screens.

**Acceptance criteria:**
- Clicking Home → `Start dictation` opens the drawer.
- Pressing the ⌘⌥ chord while the app is focused and the user is onboarded opens the drawer.
- In Electron, the drawer is a separate frameless, transparent, always-on-top window anchored at the top center.
- Opening the drawer does not navigate the main window away from its current route.
- In the browser preview, the same actions route to `#/overlay` as an in-page view.
- Draft mode is opened only from an Apps test action.

#### DICT-02 — Stream the transcript

**Story:** As a user, I want to see my words appear while I speak so that I trust the tool.

**Acceptance criteria:**
- The drawer streams the scripted demo transcript word by word at a readable pace.
- The status reads `Listening` while the stream is active.
- The waveform beneath the card animates while listening and dims when paused/complete.
- The visible preview is capped at three lines and ends with an ellipsis when truncated.
- The full text is retained for Copy even when the preview is truncated.
- No real microphone is read in the MVP.

#### DICT-03 — Pause and resume

**Story:** As a user, I want to pause without losing my place.

**Acceptance criteria:**
- While listening, the control exposes the accessible name `Pause dictation`.
- Clicking it stops the stream and changes the status to `Paused`.
- While paused, the control exposes `Resume dictation`.
- Resuming continues from the current transcript, not from the beginning.
- The countdown/auto-close must not start while the dictation is paused or incomplete.

#### DICT-04 — Copy the full transcript

**Story:** As a user, I want to copy what I dictated so that I can paste it into my work.

**Acceptance criteria:**
- A visible `Copy` button exists in the drawer header while dictating and after completion.
- The button is a real button (not a text link) and is keyboard reachable.
- Copy uses the full cleaned transcript, not the three-line preview.
- In Electron, Copy writes through the preload/main clipboard bridge; the browser falls back to `navigator.clipboard`, then a textarea.
- The label changes to `Copied` only after a successful write.
- A failed copy leaves the label as `Copy`; there is no false confirmation.
- The button is disabled while there is no text.

#### DICT-05 — Finish first, then count down

**Story:** As a user, I want the loading/countdown to start only after the dictation is over so that the drawer does not disappear mid-sentence.

**Acceptance criteria:**
- The 5-second countdown ring is not animating while the transcript is still streaming.
- The drawer remains open past the old 5.4-second cutoff while the stream is active.
- When the stream completes, the status changes to `Dictation complete`.
- Only then does the accent countdown ring appear around the close button.
- The drawer auto-closes 5 seconds after completion, not 5 seconds after opening.
- The main-process fallback timer is at least 60 seconds and never closes the drawer before the renderer’s dictation completes.
- The close button and Esc can close the drawer at any time, including during the stream.

#### DICT-06 — Close and return

**Story:** As a user, I want closing the drawer to put me back where I was.

**Acceptance criteria:**
- X and Esc trigger the drawer-out animation and close the drawer.
- In Electron, the drawer closes via IPC; the main window remains visible and regains focus.
- In the browser, the app returns to the previous route via browser history.
- The listener animation stops; the 5-second countdown is cancelled.
- No error is shown if the drawer is already closing.

#### DICT-07 — Draft mode from Apps

**Story:** As a user testing an app connection, I want a ready-to-send draft in the drawer so that I can confirm the connection.

**Acceptance criteria:**
- An Apps test action opens the drawer with a title, pre-filled text and a Send action (Gmail/Slack/Notion/Teams variants).
- Draft mode has no 5-second countdown and no countdown ring.
- Draft mode still offers Copy and Close.
- Send shows a success result and closes after ~1.4 seconds.
- Drafts stay open until Send or Close; they do not auto-close.
- The draft never sends a real message in the MVP.

#### DICT-08 — Browser fallback

**Story:** As a user of the browser preview, I want the drawer to work without the Electron shell.

**Acceptance criteria:**
- With no `window.whisperflow`, Start dictation, the ⌘⌥ chord and Apps test actions route to `#/overlay`.
- The page body uses a base background, not the transparent Electron body class.
- The drawer card renders at the top center with the same status, transcript, Copy, Pause and Close.
- Close, Esc, Send and the 5-second countdown return to the previous screen via history.
- The browser build has no unhandled errors when the preload is absent.

---

### 10.4 Command mode and history

#### CMD-01 — Command mode demo

**Story:** As a user, I want to see how a spoken command becomes an action so that I can evaluate the value of command mode.

**Acceptance criteria:**
- The wake-word demo is reachable from Home when the setting is on.
- The demo has three visible phases: listening, heard, done.
- The demo lists Slack, Notion and Gmail actions with their brand icons.
- Running an action stores a command entry and shows a result.
- The setting `Wake word (“Hey WhisperFlow”)` in Settings → Audio turns the Home demo affordance on/off.
- When off, Home explains how to enable it instead of showing a dead button.

#### CMD-02 — Command history entry

**Story:** As a user, I want a record of commands I ran so that I can revisit what happened.

**Acceptance criteria:**
- A command entry stores `command`, `app`, `result` and `createdAt`.
- Command history is grouped by Today, Yesterday and date.
- Each row shows the app brand mark, the command text, the result and a Copy control.
- Running the same demo action twice creates two entries with unique IDs.

#### CMD-03 — Commands tab

**Story:** As a user, I want a dedicated Commands view so that dictation and command activity are easy to distinguish.

**Acceptance criteria:**
- History has two tabs: `Dictation` and `Commands`.
- The Commands tab shows the seeded command entries plus any demo actions from this session.
- The tab remains usable when empty and shows a short empty state.
- The counts in the tab labels reflect the current in-memory data.

---

### 10.5 History (dictation)

#### HIST-01 — Dictation history list

**Story:** As a user, I want to browse past dictations so that I can reuse or copy them.

**Acceptance criteria:**
- History loads with seeded dictation entries.
- Each entry shows a title, a short preview, duration/word metadata and actions.
- The list is grouped by Today, Yesterday and date.
- The MVP does not create new dictation history from the ephemeral drawer; this is a deliberate prototype boundary (production follow-up: persist completed drawer dictations).
- The `Dictation` tab count reflects the current entries.

#### HIST-02 — Search and format filter

**Story:** As a user with many dictations, I want to narrow the list quickly.

**Acceptance criteria:**
- A search input filters by title and transcript text, case-insensitively.
- A format filter supports All plus the available formats.
- The empty-filter state explains that no results match and offers a clear reset.
- Search does not mutate the underlying entries.

#### HIST-03 — Copy an entry

**Story:** As a user, I want to copy one dictation without opening it.

**Acceptance criteria:**
- Each row has a Copy control with a clear accessible name.
- Copy copies the full entry text.
- The control shows a brief `Copied` confirmation.
- Copy works in Electron and the browser.

#### HIST-04 — Export all

**Story:** As a user, I want to export my history in a format that fits the destination.

**Acceptance criteria:**
- `Export All` opens a dialog with formats Markdown, Plain Text and Rich Text.
- Destinations are Clipboard, Download and (simulated) Notion.
- Clipboard writes the formatted content; Download downloads a file; Notion shows a simulated success.
- Export is disabled when there is nothing to export.
- The dialog closes after success with a clear confirmation.

#### HIST-05 — Empty history

**Story:** As a new user, I want an empty history to explain what will appear here.

**Acceptance criteria:**
- An empty Dictation tab shows a short explanation and a route back to capturing a dictation.
- The tab still works; no broken layout or counts.
- The empty state does not pretend there is data.

---

### 10.6 Apps

#### APPS-01 — Connected / Available / Coming soon

**Story:** As a user, I want to see which tools WhisperFlow can act in and which are already connected.

**Acceptance criteria:**
- Apps has three sections: `Connected`, `Available`, `Coming soon`.
- Core apps are Gmail, Slack, Notion and Microsoft Teams.
- Coming-soon apps are Google Calendar, Obsidian, iMessage, Jira, Outlook, Linear, Google Drive, Claude, Grok Bot and Muse.
- Each core card has a real brand mark or a documented monogram (Muse), a name, a description and a status badge.
- The empty Connected state explains how to connect an app.

#### APPS-02 — Connect and disconnect

**Story:** As a user, I want to connect a work app so that WhisperFlow can act in it.

**Acceptance criteria:**
- An Available card has a `Connect` action.
- Connecting moves the app to Connected and shows a success/Connected badge.
- A Connected card has a test action and a `Disconnect` action.
- Disconnecting moves the app back to Available.
- The state is shared across the app and persists in memory for the session.
- No real OAuth or network call occurs in the MVP.

#### APPS-03 — Test action opens a draft

**Story:** As a user, I want a safe test so that I know the connection works before using it for real work.

**Acceptance criteria:**
- Gmail: `Send test email` opens a draft titled `Test Gmail email` with an action `Send email`.
- Slack: `Send test message` opens a draft titled `Test Slack message` with an action `Send message`.
- Notion: `Create test document` opens a draft titled `Test Notion page` with an action `Create page`.
- Teams: `Send test message` opens a draft titled `Test Teams message`.
- The test action opens the drawer in draft mode with the correct title/body/action.
- In the browser, the same action routes to `#/overlay?draft=` and renders the draft.

#### APPS-04 — Send and confirm the draft

**Story:** As a user, I want a clear confirmation after sending a test so that I know the app connection is usable.

**Acceptance criteria:**
- Send shows the draft’s result message (e.g. `Test email sent to you@company.com`).
- The drawer closes ~1.4 seconds after the confirmation.
- The test does not call a real service.
- Closing without sending leaves the connection unchanged.

#### APPS-05 — Brand marks and coming-soon cards

**Story:** As a user, I want recognizable brands so that the page feels trustworthy and scannable.

**Acceptance criteria:**
- Brand marks use official Simple Icons/Phosphor/Remix/Font Awesome assets available to the project.
- The icon tile is white or a documented brand treatment, not a random accent.
- Muse has a documented letter monogram because no pack mark is available.
- Coming-soon cards show the name, the `Coming soon` badge and a short explanation.
- No brand mark is hand-drawn or replaced by a generic lucide icon unless documented.

---

### 10.7 Snippets

#### SNIP-01 — Snippet library

**Story:** As a support rep, I want reusable snippets so that I stop typing the same response fifty times.

**Acceptance criteria:**
- Snippets shows a grid of seeded snippets with name, trigger, content preview and use count.
- The list is empty-state safe.
- The primary action is `New snippet`; it is the only primary action on the page.
- Snippets are searchable or scannable at the default width.

#### SNIP-02 — Create a snippet

**Story:** As a user, I want to create a snippet from a short trigger so that saying the trigger can insert a full response.

**Acceptance criteria:**
- The create dialog asks only for `Snippet name`, `Trigger` and `Content`.
- There are no Language, Category or Quiet mode fields in the create flow.
- The trigger is normalized to a slash trigger; it must be unique among snippets.
- Name, trigger and content are required; errors are inline.
- Creating adds the snippet to the library and closes the dialog.
- New snippets default to the internal neutral values (English/Work/quiet off) if the data model retains those fields; the user never sees those controls.
- The primary action is `Create snippet`.

#### SNIP-03 — Edit a snippet

**Story:** As a user, I want to update a snippet so that it stays accurate.

**Acceptance criteria:**
- Clicking a snippet opens the same three-field dialog in edit mode.
- The existing name, trigger and content are pre-filled.
- Saving updates the snippet in place and preserves its use count and internal metadata.
- Existing snippets do not lose values because the form no longer exposes optional metadata.
- The primary action is `Save changes`.

#### SNIP-04 — Delete a snippet

**Story:** As a user, I want to remove a snippet that is no longer useful.

**Acceptance criteria:**
- Edit mode offers a danger `Delete` action.
- Delete removes the snippet and closes the dialog.
- The list updates immediately.
- The action is visually destructive and not the primary action.

#### SNIP-05 — Validation and trigger rules

**Story:** As the product, I need snippets to be unambiguous so that triggers do not collide.

**Acceptance criteria:**
- Empty name, trigger or content produces an inline error.
- A duplicate trigger on another snippet produces an inline error.
- Whitespace is trimmed from the name and trigger.
- Trigger search/creation is case-insensitive where the implementation normalizes it.
- The dialog remains open on validation failure.

#### SNIP-06 — Empty snippets

**Story:** As a new user, I want the empty library to explain the next step.

**Acceptance criteria:**
- No snippets => a short empty state and a `New snippet` action.
- The page still shows the correct title and primary action.
- No console errors or broken layout.

---

### 10.8 Settings

#### SET-01 — Audio settings

**Story:** As a user with multiple microphones, I want to choose my input and tune the audio so that dictation works in my environment.

**Acceptance criteria:**
- Audio shows sections for Input, Voice wake, Processing and Language.
- Input device is a select populated from the microphone list.
- Input volume is a range with a numeric percentage and an input-level meter.
- Processing includes noise suppression, auto-punctuation, voice activity detection and quiet/whisper mode.
- Language includes a transcription language select and auto-detect language.
- Every control updates the shared settings state.
- The settings persist only for the in-memory session.

#### SET-02 — Wake-word setting

**Story:** As a user, I want to turn command-mode wake on or off.

**Acceptance criteria:**
- Audio has a `Wake word (“Hey WhisperFlow”)` toggle.
- The toggle defaults on.
- Turning it off changes Home’s `Try voice command` to `Enable voice wake` and links to this setting.
- Turning it back on restores the demo action.
- The state is shared immediately across Home and Settings.

#### SET-03 — Keyboard shortcuts

**Story:** As a power user, I want to see and change shortcuts so that WhisperFlow fits my muscle memory.

**Acceptance criteria:**
- Shortcuts are grouped by Dictation, AI features and Navigation.
- Each row shows the current key caps and an Edit action.
- Edit enters a recording state; the next valid chord is captured; Esc cancels.
- `Reset defaults` restores the seeded shortcuts.
- The list contains only the shortcuts the MVP supports (drawer, Snippets, Settings); no fake actions.
- Key caps show symbols plus readable names where space allows; the onboarding tour may use compact symbols.

#### SET-04 — Privacy settings

**Story:** As a security-conscious user, I want clear controls and plain-language explanations so that I can trust the product.

**Acceptance criteria:**
- Privacy shows a success banner that says audio is never stored.
- Toggles exist for local transcription mode (marked as coming later), auto-delete audio, model-improvement opt-in, end-to-end encryption, local transcript storage and cloud sync.
- The audio retention select is disabled when auto-delete is on.
- The copy explains that audio is never stored. In the MVP no audio is captured at all.
- The screen does not claim a real cloud or encryption implementation that the MVP does not have.

#### SET-05 — Account

**Story:** As a user, I want to manage my profile and connected Google account.

**Acceptance criteria:**
- Account shows a flat initials avatar, name, email and plan badge.
- Personal information rows show full name, email and password metadata with Change actions.
- Connected accounts shows Google and allows Link/Unlink in the MVP.
- `Sign out` returns to Login.
- `Delete my account` opens a confirmation modal; in the prototype it shows the flow without permanently deleting anything.
- The page never uses a gradient avatar or oversized marketing panel.

#### SET-06 — Delete all data

**Story:** As a privacy-conscious user, I want a clear destructive flow so that I can remove my local content.

**Acceptance criteria:**
- Privacy offers `Delete all my data` with a danger confirmation.
- Confirm removes snippets, history, commands and resets used minutes in the in-memory store.
- The account and settings remain.
- Cancel changes nothing.
- The copy warns that the action cannot be undone and tells the user to export first.

---

### 10.9 Usage, trial, referral and billing

#### REF-01 — Own referral code

**Story:** As a user, I want to find and copy my referral code so that I can invite a teammate.

**Acceptance criteria:**
- The Home code card shows the current user’s code.
- The invite modal shows the same code and a copy control.
- Copy shows a confirmation.
- The code is derived from the user, not hardcoded (demo: first name uppercase + `-K7Q2`).
- A new account gets its own code after signup.
- The referral card explains the friend reward (one month of Pro free per friend who buys Pro).

#### REF-02 — Apply a referral code at signup

**Story:** As a new user, I want to apply a friend’s referral code so that I get a longer trial.

**Acceptance criteria:**
- The Sign Up form exposes the optional referral field described in AUTH-03.
- The placeholder is `JOHNDOE-XYZ`.
- Valid codes are case-insensitive `NAME-CODE` values.
- Blank is allowed; invalid shows the inline error; valid adds 30 days.
- The default trial is 14 days; a referral produces 44 days.
- The Billing trial badge reflects the resulting days.
- The referral is simulated in the MVP; no server attribution.

#### TRIAL-01 — Trial length and display

**Story:** As a new user, I want to understand my trial so that I know when I need to decide on a plan.

**Acceptance criteria:**
- The subscription starts with `trialDays: 14`.
- A valid signup referral adds 30 days.
- Billing shows `{trialDays}-day trial` when the plan is Free.
- The badge switches to `Pro plan` after an upgrade.
- Plan changes preserve the stored trial days.
- The MVP keeps the plan Free during the trial; this is a product assumption to validate before production.

#### BILL-01 — Usage summary

**Story:** As a free-tier user, I want to know what I have used and what is left so that I can plan.

**Acceptance criteria:**
- Billing shows Used this month, Monthly limit and Remaining with the correct units.
- A thin progress bar uses warning/danger colors at the warning/exceeded thresholds.
- The reset date is shown.
- The usage card in the sidebar and the Billing summary use the same numbers.
- The seed is 51 of 60 minutes; the reset date is 2027-01-01.
- No usage modal appears; usage does not block the MVP dictation.

#### BILL-02 — Plan picker

**Story:** As a potential paying user, I want clear plan options so that I can choose without a sales call.

**Acceptance criteria:**
- Plans are Free, Pro and Enterprise.
- Free shows 60 minutes/month, 3 snippet slots, basic TXT export and 7-day history.
- Pro shows 500 minutes/month, unlimited snippets, all export formats, AI Rephrase, unlimited history and priority support.
- Enterprise shows unlimited minutes, team management, SSO/SAML, custom integrations and dedicated support. On-prem deployment is not offered; it is a Phase 3 Enterprise option (see §16).
- A Monthly/Annual toggle is present; Annual displays the discount label.
- The current plan’s button is disabled.
- Pro is visually highlighted as Most popular; it is the only primary plan action.
- Enterprise shows `Contact sales` without a fake checkout.

#### BILL-03 — Checkout

**Story:** As an upgrading user, I want a simple, trustworthy checkout so that I can start Pro.

**Acceptance criteria:**
- Checkout shows a Payment details form and an Order summary.
- Fields: cardholder name, card number, expiry, CVC, billing address.
- Invalid fields show inline errors; the submit action is disabled while processing.
- A valid submission simulates processing for ~700ms, upgrades the plan to Pro, shows `Subscribed`, then returns to Billing after ~1 second.
- The order summary shows the selected cycle, line item, tax and total.
- The prototype copy says no card is charged and that Stripe is simulated.
- Back to plans returns to Billing without changing the plan.

#### BILL-04 — Invoices

**Story:** As a paying user, I want to see my invoices so that I can reconcile the charge.

**Acceptance criteria:**
- Invoice history lists date, description, amount, status and a Download action.
- Paid/other statuses use accessible badges.
- The empty invoice state is safe.
- Download is a visible control; in the MVP it may be a no-op or a placeholder export if no PDF is available.
- The invoice table is readable at the default width.

#### BILL-05 — Plan changes

**Story:** As a user, I want to upgrade or downgrade without contacting support.

**Acceptance criteria:**
- Free → Pro goes through Checkout.
- Pro → Free updates the plan in memory and resets the usage counter.
- Current plan cannot be chosen again.
- The usage card/badge updates immediately.
- No real proration or billing occurs in the MVP.
- The selected cycle is preserved where appropriate.

#### BILL-06 — Usage warning

**Story:** As a user near my limit, I want a warning before I hit the wall.

**Acceptance criteria:**
- At ≥85% usage, a thin, non-blocking banner appears near the top of the relevant view.
- At 100%, the banner says the limit is reached.
- The banner has a link to upgrade/Billing.
- The banner does not open a modal.
- The banner uses the warning color plus an icon and a sentence.

---

### 10.10 Design, quality and packaging

#### DS-01 — Token-driven UI

**Story:** As a designer/engineer, I want one token layer so that the product stays consistent.

**Acceptance criteria:**
- All colors, spacing and radii come from the token layer.
- No hex/rgb/hsl values exist in components outside the token source.
- Dark is the default; light tokens are defined on `[data-theme="light"]`.
- There is no user-facing theme toggle in the MVP.
- The app is visibly flat: no gradients, no drop shadows, no glow.

#### DS-02 — Visual rules

**Story:** As a user, I want the product to feel calm and intentional.

**Acceptance criteria:**
- One accent primary action per view.
- No uppercase sentence labels; badges may be uppercase.
- Icons are 1.5px stroke, not filled/emoji.
- The wordmark is text only; no logo mark in the sidebar.
- Cards and panels use hairline borders and the surface token.
- Status colors are paired with a word or icon.
- Layout: 260px sidebar, 1000px content max, 40px section spacing.

#### DS-03 — Accessibility gate

**Story:** As a keyboard or assistive-tech user, I want every core flow to work without a mouse.

**Acceptance criteria:**
- Tab order follows the visual order.
- Every icon-only control has a name; every input has a label.
- Focus is visible with a 2px accent outline.
- Dialogs trap focus and restore it.
- Contrast: body 4.5:1; large text/icons 3:1.
- The drawer Copy/Pause/Close are reachable by keyboard.
- Reduced-motion users do not get essential information only from animation.

#### DS-04 — Responsive behavior

**Story:** As a user in a smaller window, I want the app to stay usable.

**Acceptance criteria:**
- The sidebar and content do not overlap or clip at the minimum supported window size.
- Cards reflow from multi-column to single-column where needed.
- The drawer stays readable and the Copy/Pause/Close controls remain visible.
- The onboarding cards keep their shortcut hints on one line at the default width.

#### DS-05 — Content fundamentals

**Story:** As a user, I want short, plain copy so that I know what to do.

**Acceptance criteria:**
- Labels are sentence case (except brand names).
- Buttons use verbs: Start dictation, Continue, Skip, Save changes, Create snippet.
- Empty states explain what goes here and what to do next.
- Error copy says what to change, not just that something failed.
- No emoji in product copy.

#### PKG-01 — macOS app

**Story:** As a user, I want a double-clickable Mac app so that I can use WhisperFlow outside the dev server.

**Acceptance criteria:**
- `npm run package:mac` produces `release/mac-arm64/WhisperFlow.app`.
- The app launches, loads the renderer and shows a window.
- Closing the window quits the prototype so the next launch always opens a window.
- The bundle is ad-hoc signed for local use; it is not notarized.
- The app icon is the custom WhisperFlow icon.
- The app name is WhisperFlow.

#### PKG-02 — Browser preview

**Story:** As a reviewer, I want a browser build so that I can check the product without installing Electron.

**Acceptance criteria:**
- `npm run build` produces a static `out/renderer` that can be served by a static host.
- The hash router works at `/`.
- The in-page drawer fallback works without the preload.
- The browser build is static; no backend is required.
- The browser copy and history fallbacks are verified.
- The build can be deployed with a Vercel-style build command/output configuration.

---

## 11. Key flows

### 11.1 Sign-up, referral and onboarding

1. Anonymous user opens the app → Login.
2. User chooses Create an account.
3. User fills first/last/email/password and optionally a referral code.
4. Validation:
   - Invalid fields stay on Sign Up with inline errors.
   - Blank code → trialDays 14.
   - Valid code → trialDays 44.
5. Account is signed in; user is routed to onboarding.
6. Step 1: grant mic → Continue.
7. Step 2: practice → Skip/Continue.
8. Step 3: Shortcuts → Start dictating.
9. `completeOnboarding` → Home.
10. Billing later shows the 14/44-day trial badge.

### 11.2 Dictation drawer state machine

```
IDLE
  ├─ Home Start / ⌘⌥ chord / Apps test ──► OPENING
OPENING
  ├─ normal dictation ──► STREAMING
  └─ draft payload ─────► DRAFT_READY
STREAMING
  ├─ Pause ─────────────► PAUSED
  ├─ transcript complete ─► COMPLETE
  ├─ Copy ──────────────► STREAMING (Copied state)
  └─ Close/Esc ─────────► CLOSING
PAUSED
  ├─ Resume ────────────► STREAMING
  └─ Close/Esc ─────────► CLOSING
COMPLETE
  ├─ 5s countdown ──────► CLOSING
  ├─ Copy ──────────────► COMPLETE (Copied state)
  └─ Close/Esc ─────────► CLOSING
DRAFT_READY
  ├─ Copy ──────────────► DRAFT_READY (Copied state)
  ├─ Send ──────────────► SENT → CLOSING after ~1.4s
  └─ Close/Esc ─────────► CLOSING
CLOSING
  ├─ Electron ──────────► IPC close → main window focus
  └─ Browser ───────────► history back / #/home
```

Invariants:
- The countdown never starts before COMPLETE.
- The main-process fallback is a safety net, not the primary lifetime.
- Copy always uses the full text.
- A failed copy never says Copied.
- Closing during streaming is allowed and stops the stream.

### 11.3 Command mode

1. Home shows Command Mode.
2. User clicks Try voice command (wake on).
3. The top drawer opens and listens; simulated wake word is heard.
4. User picks Slack/Notion/Gmail.
5. A command entry is appended to History → Commands.
6. Result is shown; Done closes the drawer.
7. Settings → Audio can turn the Home affordance off/on.

### 11.4 Apps test draft

1. Apps → Available → Connect Gmail.
2. Gmail moves to Connected.
3. Click `Send test email`.
4. Drawer opens with the Gmail draft and `Send email`.
5. User can Copy/Close, or Send.
6. Send shows the result; drawer closes after ~1.4s.
7. Back on Apps, Gmail remains connected.

### 11.5 Upgrade

1. Usage card → Billing.
2. Billing shows usage and plans.
3. Upgrade to Pro → Checkout.
4. Valid card → processing → Pro plan → Billing.
5. Billing shows Pro plan, usage reset, invoices.
6. Downgrade to Free is available from the plan card.

### 11.6 Snippet CRUD

1. Snippets → New snippet.
2. Name + trigger + content.
3. Validate required/unique.
4. Create → list updates.
5. Click a snippet → edit; Save; list updates.
6. Edit → Delete → list updates.

---

## 12. Data model and seed

### 12.1 Types

| Type | Fields |
|---|---|
| `User` | `firstName`, `lastName`, `email`, `googleEmail`, `passwordChangedDaysAgo` |
| `Subscription` | `plan: 'free' \| 'pro' \| 'enterprise'`, `cycle: 'monthly' \| 'annual'`, `trialDays: number` |
| `Usage` | `usedMinutes`, `cycleEnd` |
| `Snippet` | `id`, `name`, `trigger`, `content`, `language?`, `category?`, `quiet?`, `uses` |
| `HistoryEntry` | `id`, `title`, `text`, `durationSec`, `createdAt`, `format` |
| `CommandEntry` | `id`, `command`, `app`, `result`, `createdAt` |
| `Integration` | `id`, `name`, `connected` (plus presentation metadata) |
| `Invoice` | `id`, `date`, `description`, `amount`, `status` |
| `Shortcut` | `id`, `label`, `keys`, `group` |
| `AudioSettings` | `micId`, `inputVolume`, `noiseSuppression`, `autoPunctuation`, `voiceActivityDetection`, `language`, `autoDetectLanguage`, `whisperMode`, `wakeWord` |
| `PrivacySettings` | local transcription mode, auto-delete, retention, training opt-in, e2e, local storage, cloud sync |
| `AppState` | `authenticated`, `onboarded`, `user`, `subscription`, `usage`, `snippets`, `history`, `commands`, `invoices`, `integrations`, `shortcuts`, `audio`, `privacy` |

Snippet notes:
- The create/edit form exposes only name, trigger and content.
- If the data model keeps language/category/quiet for existing seed entries, new snippets default to `EN`, `Work`, `false`; the UI never exposes those controls.

### 12.2 Seed data

- Demo user: Farhan Kabir, `farhan.kabir@company.com`, linked `farhan.kabir@gmail.com`.
- Subscription: Free, monthly, `trialDays: 14`.
- Usage: 51 / 60 minutes; cycle end `2027-01-01`.
- Snippets: 3 seeded entries with name/trigger/content and use counts.
- History: 4 seeded dictations with titles, previews, duration and dates.
- Commands: 4 seeded commands (Slack, Notion, Gmail, Teams-style actions) with app/result/time.
- Invoices: 3 paid rows (including a Pro Plan trial row in the seed if shown).
- Integrations: Gmail/Slack/Notion/Teams, initially disconnected; plus coming-soon metadata.
- Shortcuts: drawer (⌘⌥), Snippets (⌘K), Settings (⌘,).
- Audio: one default microphone, 70% volume, noise suppression on, auto-punctuation on, VAD on, whisper off, English, auto-detect off, wakeWord on.
- Privacy: local transcription mode off, auto-delete on, retention immediately, training off, e2e on, local storage on, cloud sync off.

### 12.3 State actions

`signIn`, `signOut`, `completeOnboarding`, `addSnippet`, `updateSnippet`, `deleteSnippet`, `addHistory`, `addCommand`, `addUsageMinutes`, `resetUsage`, `setPlan`, `extendTrial`, `setAudio`, `setPrivacy`, `setShortcut`, `resetShortcuts`, `setIntegration`, `updateUser`, `deleteAllData`.

The store is in-memory. Reload resets to §12.2. Production replaces this with persistence.

---

## 13. Non-functional requirements

### 13.1 Platform

- Primary: macOS 13+ on Apple Silicon; Electron 45+; React 19; TypeScript strict.
- Browser preview: modern Chromium/Safari/Firefox; static file host; no native APIs.
- No Windows/mobile in the MVP.

### 13.2 Privacy and trust

- No audio is captured or stored in the MVP.
- No transcript or account data leaves the machine in the MVP.
- The UI must not claim that a simulated OAuth, Stripe, integration or cloud feature is real.
- The privacy copy must match what the code actually does.
- In production, “audio is never stored”, encryption and retention must be enforceable, not marketing copy.

### 13.3 Reliability

- No uncaught exceptions on any route, empty state or drawer state.
- The drawer opens, copies, pauses, completes, counts down and closes repeatedly.
- The main window never appears “closed” while the drawer is open.
- A failed copy is recoverable.
- The browser fallback works without the preload.

### 13.4 Testability

- Pure logic is isolated in `src/renderer/src/lib/` and unit tested.
- Cross-screen behavior is tested with React Testing Library.
- The drawer timing, Copy, countdown and web fallback are exercised with an E2E/CDP check.
- The packaged app is smoke-tested by launching the `.app` and loading the renderer.
- The static browser build is served without the preload and smoke-tested.

---

## 14. Test plan and release gates

### 14.1 Unit tests

- Usage math and thresholds.
- Snippet validation/normalization/expansion helpers.
- Transcript clean-up and word count.
- Rephrase variants.
- Export formatters/filenames.
- History search/filter.
- Auth/checkout validation.
- Referral normalization/validation and trial arithmetic.
- Shortcut chord capture.

### 14.2 Integration tests

- Sign-up → onboarding → Home.
- Sign-in → onboarding → Home.
- Referral signup → 44-day trial badge.
- Billing → Checkout → Pro → Billing.
- Usage-card navigation to Billing.
- Settings change reflected across screens.
- Snippet CRUD.
- Apps connect → test draft → Send.
- Drawer copy and countdown behaviour.

### 14.3 E2E / CDP acceptance

Must pass:
1. Login/Google → onboarding → Home.
2. Home Start → drawer → transcript → complete → countdown → close.
3. ⌘⌥ from Home opens the drawer; Esc closes.
4. Drawer Copy writes the full transcript; label Copied; failed copy does not lie.
5. Drawer survives the old 5.4s cutoff and closes 5s after completion.
6. Apps test → draft → Send → result → Apps.
7. Usage card → Billing → Upgrade → Checkout → Pro.
8. Referral signup → 44-day trial.
9. Snippets create/edit/delete with only three fields.
10. Browser build without preload: Start/⌘⌥/Apps fallback, close/history, copy fallback.
11. No gradients, no shadows, one accent primary per view, focus rings.
12. Packaged `.app` launches and shows a window.

### 14.4 Definition of done

- All stories in §10 marked MVP pass their AC.
- Typecheck passes.
- The existing automated test suite passes.
- The production build and packaged app pass.
- The browser preview smoke test passes.
- No critical accessibility issue in the core flow.
- The README explains run, test, package and browser-preview commands.
- The prompt log and changelog are updated.

---

## 15. Production path

These stories are **not** required for the MVP. They close the gap between the demo and the real product.

### PROD-01 — Real speech-to-text and audio

**Story:** As a user, I want my actual speech transcribed in real time so that I can use WhisperFlow for real work.

**Acceptance criteria:**
- The user can select a microphone; permission is requested and handled.
- Audio is streamed securely to the cloud STT provider (Deepgram) and is never stored. A local Whisper mode follows in Later for privacy-minded users.
- Partial transcripts appear while speaking; a final transcript is produced on stop.
- Filler removal and punctuation follow the user’s settings.
- No audio is retained unless the user opts in.
- The product clearly states where processing happens.
- Errors (no mic, permission denied, no network for a cloud model, model missing) are actionable.
- A privacy review signs off on the data path.

### PROD-02 — Insert into the active app

**Story:** As a knowledge worker, I want the transcript to land in the field I am already using so that I do not copy-paste.

**Acceptance criteria:**
- A system-wide activation path (hotkey or Accessibility flow) starts dictation outside the app.
- The final text is inserted into the focused text field, or copied with a clear fallback when insertion is unavailable.
- The user can undo the insertion with the platform’s normal undo.
- The app handles secure input fields and non-editable areas gracefully.
- The user sees a clear indicator of where the text will go.

### PROD-03 — Production AI processing

**Story:** As a user, I want the transcript to read like I wrote it, with the right tone and structure.

**Acceptance criteria:**
- Filler words are removed; punctuation, paragraphs and lists are generated according to settings/spoken commands.
- Rephrase supports Formal/Casual/Concise/Friendly; the user can accept, regenerate or revert.
- Inline correction lets the user fix one word without re-dictating.
- Formatting commands (bold, heading, list) are supported where the destination supports them.
- The deterministic rules and model prompts are versioned and testable.
- The user can turn AI processing off.

### PROD-04 — Real authentication

**Story:** As a user, I want a real account so that my settings and history follow me.

**Acceptance criteria:**
- Email/password with verification and reset; Google OAuth.
- Secure session storage; sign-out everywhere.
- The onboarding state is tied to the account, not just a session.
- Account deletion and data export are real.
- No demo-only bypass remains in production.

### PROD-05 — Real billing

**Story:** As a user, I want to pay with a trusted checkout and manage my plan.

**Acceptance criteria:**
- Stripe Checkout/Elements with real card validation and 3DS where required.
- Server-side entitlements and webhooks; no client-only plan changes.
- Monthly/annual pricing, proration, invoices and receipts.
- Trial dates and referral bonuses are server-authoritative.
- Failed payments and dunning are handled.

### PROD-06 — Real integrations

**Story:** As a user, I want WhisperFlow to act in the tools I already use.

**Acceptance criteria:**
- Gmail, Slack, Notion and Teams use OAuth scopes with least privilege.
- Connect/disconnect revokes tokens.
- Test actions send a real message/page/email only after explicit confirmation.
- Errors (expired token, missing scope, rate limit) are recoverable.
- The app never sends without a visible confirmation.

### PROD-07 — Persistence and security

**Story:** As a user, I want my snippets, history and settings to survive a restart safely.

**Acceptance criteria:**
- Local persistence with migrations; optional encrypted cloud sync.
- Data at rest is encrypted; keys are protected by the OS keychain.
- Retention and delete-all are real and auditable.
- No training on customer content without explicit opt-in.
- A security review and threat model are completed.

### PROD-08 — Global activation and platform polish

**Story:** As a user, I want WhisperFlow to be available from anywhere on my Mac.

**Acceptance criteria:**
- A documented global activation method works outside the app (menu bar, Accessibility API, or a supported key combination).
- Launch at login and menu-bar presence are optional and user-controlled.
- The app never steals focus unexpectedly.
- Multi-display and full-screen behavior is correct.

### PROD-09 — Languages and accessibility of speech

**Story:** As a multilingual user, I want to dictate in the language I am speaking.

**Acceptance criteria:**
- Language selection and auto-detect are wired to the real engine.
- Code-switching behavior is documented and tested.
- Accents, names and domain vocabulary can be improved with a user dictionary.

### PROD-10 — Rich output and export

**Story:** As a PM, I want a dictation to be close to sendable in the destination tool.

**Acceptance criteria:**
- Markdown/rich-text/plain output is correct for each format.
- Export to Notion/Google Docs/Slack is real or uses a documented clipboard format.
- Lists, headings, bold and paragraphs survive the export.
- The user can preview the formatted result before sending.

### PROD-11 — Referral program hardening

**Story:** As the business, I want referrals to be attributable and fraud-resistant.

**Acceptance criteria:**
- Referral codes are server-generated and validated.
- Attribution occurs at signup and is reconciled with a real Pro purchase.
- Self-referral, duplicate accounts and abuse are limited.
- Rewards (referee 30 days; referrer one month of Pro per paying friend) are ledgered.
- The user can see the status of their referrals.

### PROD-12 — Real usage limits

**Story:** As the operator, I want usage limits to be enforced without harming the experience.

**Acceptance criteria:**
- Usage is metered server-side per account.
- Limits and warnings are consistent across sidebar and Billing.
- The product blocks or throttles only at the documented limit; the user always has a path to upgrade.
- Rate limiting protects the STT/AI pipeline.
- An exceeded state is recoverable after upgrade/reset.

---

## 16. Risks and open questions

1. **Trial semantics.** The MVP keeps the plan Free while showing trial days. Production must decide whether the trial grants Pro entitlements and how limits work during it.
2. **Modifier-only global shortcut.** Electron cannot register a modifier-only global hotkey. The MVP works only while focused. Production needs a real activation path (menu bar, Accessibility, or a supported chord).
3. **History persistence.** The MVP history is seeded and the drawer is ephemeral. Production must decide whether every completed drawer dictation is saved and how retention works.
4. **Referral program economics.** The MVP copy promises one month of Pro per friend who buys Pro and 30 extra days for the referee. The production ledger and fraud rules must be defined.
5. **Privacy claims.** The MVP simulates the privacy promise. Production must make “audio is never stored” true and verifiable, for example with a zero-retention agreement with the STT provider, before marketing it.
6. **Real STT provider.** Decided: Deepgram in the cloud for Month 1, because accuracy and latency come first. Audio is streamed and never stored. A local Whisper mode is added in Later for privacy-minded users.
7. **Integration scopes.** Gmail/Slack/Notion/Teams permissions need a security and UX review.
8. **Billing navigation.** The product intentionally removed a separate Billing nav item. If usability testing shows users cannot find Billing, reconsider the usage-card affordance, not a new module.
9. **Snippet metadata.** The create form intentionally has only name/trigger/content. If category/language become important later, reintroduce them only with a clear user need.
10. **Light theme.** Light tokens exist but there is no toggle. Decide whether to expose it after dark-mode validation.
11. **Command mode realism.** The MVP demo is simulated; production requires a real wake word and real actions.
12. **On-prem deployment.** Not part of the MVP or the Enterprise plan card. Large enterprises that need on-prem or air-gapped installs are a Phase 3 segment (see Customer Profiles & Targeting).
13. **Pricing.** The MVP uses plan features from the current product. Actual price points, taxes and annual discount should be confirmed before launch.

---

## Appendix A — Design tokens and type rules

### A.1 Color roles

| Role | Dark | Light |
|---|---|---|
| Page background | `#15171c` | `#f6f6f8` |
| Sidebar | `#1b1d22` | `#ecedf1` |
| Surface / card | `#1e2027` | `#ffffff` |
| Surface hover | `#23262e` | `#f3f3f6` |
| Chip / quiet button | `#2b2e37` | `#ecedf1` |
| Chip hover | `#343843` | `#e1e3e9` |
| Border | `#ffffff14` | `#00000014` |
| Main text | `#ffffff` | `#15171c` |
| Secondary text | `#9a9da6` | `#5e616b` |
| Accent | `#8b7cf6` | `#5b49d6` |
| Accent hover | `#a094f8` | `#4b39c4` |
| Accent soft | `#8b7cf629` | `#5b49d61f` |
| On accent | `#15171c` | `#ffffff` |
| Success | `#34d399` | `#0f7b55` |
| Warning | `#f5b544` | `#8a5a00` |
| Danger | `#f26b6b` | `#c23838` |

### A.2 Spacing and radii

- Space: 4, 8, 12, 16, 20, 24, 32, 40, 48.
- Radii: 8, 12, 16, 20, pill.
- Sidebar: 260px.
- Content max: 1000px.
- Section spacing: 40px.
- Card gap: 20px.

### A.3 Type

- Font: `-apple-system, "SF Pro Text", "Inter", "Segoe UI", system-ui, sans-serif`.
- Greeting: 32/40, semibold.
- Title: 20/28, semibold.
- Card title: 16/24, semibold.
- Body: 14/22, regular.
- Label: 12/16, medium.
- Badges: 11–12, uppercase allowed.
- Icons: 1.5px stroke.

### A.4 Visual rules

- No gradients, shadows, glows or emoji.
- One accent primary per view.
- Status colors always have a word or icon.
- Wordmark only; no logo tile in the sidebar.
- Sentence case; no uppercase sentence labels.
- Focus: 2px accent outline, 2px offset.
- Contrast: 4.5:1 body; 3:1 large text/icons.

---

## Appendix B — Original WF traceability

| Original story | MVP surface | Production follow-up |
|---|---|---|
| WF-101 Start instantly | DICT-01, HOME-02 | PROD-02 global activation |
| WF-102 Live feedback | DICT-02 | PROD-01 real partials |
| WF-103 Noise handling | SET-01 noise suppression copy | PROD-01 |
| WF-104 Insert into any field | Not in MVP; Copy is the bridge | PROD-02 |
| WF-105 Filler removal | Not in MVP | PROD-03 |
| WF-106 Auto punctuation | Not in MVP | PROD-03 |
| WF-107 Spoken punctuation | Not in MVP | PROD-03 |
| WF-108 Tone rephrase | Not surfaced in MVP | PROD-03 |
| WF-109 Lists/formatting | Not in MVP | PROD-03, PROD-10 |
| WF-110 Copy/redo/rephrase | DICT-03, DICT-04 | PROD-03 |
| WF-111 Inline correction | Not in MVP | PROD-03 |
| WF-112 Mic picker | SET-01 | PROD-01 |
| WF-113 Custom hotkey | SET-03 | PROD-08 |
| WF-114 Mic permission | ONB-01 | PROD-01 |
| WF-115 Practice | ONB-02 | — |
| WF-116 Tour | ONB-03 | — |
| WF-117 Email signup | AUTH-01, AUTH-03 | PROD-04 |
| WF-118 Google sign-in | AUTH-02 | PROD-04 |
| WF-119 No server audio | PRIVACY UI, SET-04 | PROD-01, PROD-07 |
| WF-120 No training | SET-04 | PROD-07 |
| WF-121 Encryption | SET-04 copy | PROD-07 |
| WF-122 Usage clarity | BILL-01 | PROD-12 |
| WF-123 Limit warning | BILL-06 | PROD-12 |
| WF-124 Rate limiting | Not in MVP | PROD-12 |
| WF-125 Session/minute limits | BILL-01/02 | PROD-12 |
| WF-201 Snippets | SNIP-01..05 | PROD-03 (runtime expansion) |
| WF-202 Quiet mode | SET-01 control | PROD-01 |
| WF-203 Multilingual | SET-01/language | PROD-09 |
| WF-204 Auto-detect | SET-01 toggle | PROD-09 |
| WF-301 Rich output | Not in MVP | PROD-03, PROD-10 |
| WF-302 Export formats | HIST-04 | PROD-10 |
| WF-401 Checkout | BILL-03 | PROD-05 |
| WF-402 Plans | BILL-02 | PROD-05 |
| WF-403 Plan changes | BILL-05 | PROD-05 |
| WF-404 Usage transparency | BILL-01, NAV-02 | PROD-12 |

---

## Appendix C — Keyboard shortcuts (MVP)

| Keys | Action |
|---|---|
| ⌘⌥ | Open the dictation drawer while WhisperFlow is focused |
| ⌘K | Open Snippets |
| ⌘, | Open Settings |
| Esc | Close the drawer/dialog |
| Enter | Submit the focused form |
| Tab / Shift+Tab | Move focus |

The full-screen dictation recorder’s Space/⌘R shortcuts are not part of the routed MVP. Production adds the real global activation shortcut.

---

## Appendix D — Key copy

- `Start dictation`
- `Try voice command`
- `Enable voice wake`
- `Hey WhisperFlow`
- `Share the love`
- `Invite friends`
- `Your referral code`
- `JOHNDOE-XYZ`
- `Listening`
- `Paused`
- `Dictation complete`
- `Copy`
- `Copied`
- `Send email` / `Send message` / `Create page`
- `Usage and billing`
- `Billing and usage`
- `Upgrade to Pro`
- `Current plan`
- `Contact sales`
- `Shortcuts`
- `Start dictating`
- `Microphone access granted`
- `Sounds great`
- `Enter a valid referral code, or leave it blank`
- `Enter a valid email address`
- `Use at least 8 characters`
