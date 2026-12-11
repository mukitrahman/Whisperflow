# WhisperFlow — Prompt Log

---

## General / Planning

### 2026-12-09 15:38 — Tool: Claude (Opus)

**Goal:** Understand the full assignment and plan approach

**Prompt:** "I have an assignment to do. I need your help to complete this assignment. First tell me what you understood by this. Including what you need to do, and the setup required."

**Outcome:** Claude identified all 5 deliverables: customer profiles, feature list PDF, roadmap, architecture diagram PDF, and deployed prototype. Suggested Next.js + Tailwind + shadcn/ui for the prototype. Recommended doing strategy docs first, then building the prototype in VS Code. I agreed with this split and moved forward with strategy first.

---

## Deliverable 1: Customer Profiles and Targeting

### 2026-12-09 17:04 — Tool: Claude (Sonnet)

**Goal:** Define target customer segments and apply a go-to-market framework

**Prompt:** "I read the book called crossing the chasm. There Geoffrey Moore segments TG into Innovators, early adopters, the early majority, the late majority and the laggards. Considering this is a new product in this segment, I would target the Innovators, early adopters for MVP or Beta version. After that I will target the early majority as well. And finally the late majority and laggers in the later phases. In the first two categories I will put the users whose main job is communication in their day-to-day job. For the MVP and the early releases I will target the user from tech companies that works in support team product team and business development team. Let me know what you think about this."

**Outcome:** Claude validated the Crossing the Chasm framing and the tech company beachhead. Pushed me to narrow further using Moore's bowling pin strategy — suggested starting with only customer support reps because their workflow is most repetitive and ROI is easiest to measure. I disagreed. Two groups gives better signal at this stage. Kept customer support reps and product managers as dual Phase 1 ICPs. Moved BD/sales to Phase 2 (my original Phase 1 had three groups — I dropped one based on Claude's push to narrow). Claude also added content creators and executives as Phase 2, and suggested explicit exclusions: consumers, healthcare, legal, enterprise on-prem, accessibility-first. I kept all of those. Claude drafted the full customer-profiles.md with JTBD, why they'd pay, why they'd churn, willingness to pay, and a priority ranking table.

### 2026-12-09 17:54 — Tool: Claude (Sonnet)

**Goal:** Add a missing job-to-be-done for both primary ICPs

**Prompt:** "One of the jobs to be done for both ICP1 and ICP2 is going to be writing detailed prompt for AI tools"

**Outcome:** Added "compose detailed prompts for AI tools by voice" as a JTBD under both ICP 1 (customer support reps) and ICP 2 (product managers). Claude fleshed out the reasoning — PMs especially write long, context-heavy prompts for AI assistants and speaking them is faster. Kept as written.

---

## Deliverable 2: Feature List

### 2026-12-09 19:10 — Tool: Claude (Opus)

**Goal:** Research competitor features and build the full feature list

**Prompt:** "I have used Whisperflow, FluidVoice VoiceOS products extensively to see how they works and compare with each other. Based on my usage I found the following features I have grouped those by categories. I want you to research as well and see if there is anything missing especially from the voice voice which I like the most. Then prepare a markdown file with the following columns: Epic, Feature, Priority, and Rational. Keep the priority and rational columns empty. I will use Kano model to define the MVP and later phases." — followed by my feature list organized by: Core Voice Experience, AI Processing Layer, Output and Editing, Integrations/Actions, History and Library, Onboarding, Auth, Settings, Billing and Subscription, Usage Limits, Team and Sharing.

**Outcome:** Claude researched Wispr Flow (wisprflow.ai/features), VoiceOS (via dupple.com review and web searches), and FluidVoice. Found several features I missed:
- **From Wispr Flow:** Personal dictionary that learns from corrections, snippets/text expansion via voice shortcuts, style learning (adapts to your writing patterns), whisper mode for quiet dictation, file tagging for dev workspaces, syntax awareness (code formatting, camelCase, snake_case), developer term recognition, cross-device sync, usage dashboards for teams, shared team dictionary, shared snippets, notetaker for meetings
- **From VoiceOS:** Agent Mode (autonomous multi-step task execution), point-and-ask (point at screen element and speak), context-aware actions (same phrase behaves differently per app), voice reminders/task capture, MCP server support for custom integrations
- **New epics added:** Agent Mode (6 features), Developer Experience (4 features), Meeting Notes (4 features), Privacy and Security (7 features)
- Kept Priority and Rational columns empty for my Kano model analysis. Total: ~90 features across 15 epics.

### 2026-12-10 02:00 — Tool: Claude (Opus)

**Goal:** Apply Kano model classifications and get review feedback

**Prompt:** Attached completed Kano analysis file with Priority (Must-Be, Performance, Attractive, Indifferent, Reverse) and Rationale for all ~90 features. Added a "For Whom?" column mapping each feature to ICP 1, ICP 2, all users, or future phases. Asked: "I want you to review it and suggest if any change is required and only update the file once I confirm."

**Outcome:** Claude flagged 3 items:
1. **E2E encryption for audio stream** — moved from Must-Be to Performance. Users check the trust promise (not stored, not trained on), not the crypto implementation. Heavy engineering lift for MVP.
2. **Duplicate usage meter row** — appeared in both Billing and Usage Limits epics. Removed the Billing duplicate, kept it under Usage Limits.
3. **Snippets / text expansion** — moved from Attractive to Performance. Support reps send similar replies 50+ times/day, so satisfaction scales directly with snippet count. Textbook Performance for ICP 1.
All three accepted. Claude also noted noise cancellation (Must-Be) is typically handled by the STT provider, not a custom build. No change needed to the table but noted as a build consideration.

---

## Deliverable 3: Roadmap with Timeline

### 2026-12-10 02:10 — Tool: Claude (Opus)

**Goal:** Create the Now/Next/Later roadmap from the Kano-prioritized feature list

**Prompt:** "I am considering all the must-have items for MVP scope along with the following performance items: Works in any text field (system-wide), Smart formatting (numbers, dates, addresses), AI rephrase modes (formal, concise, friendly, custom), Gmail integration, Slack integration, Sample dictation practice mode, Pro plan ($12/mo, $99/yr), Usage meter / quota display, Apple Sign-In. Now we are going to create a roadmap. We are going to use the now next later format. In the now format we are going to consider all the MVP features. I will share what the later items will have."

Then followed up with: "Here are the next phase items. Note that the roadmap is in draft state. Based on the current human resources we have, we might reconsider the MVP items and the next phase items will also be updated based on the MVP feedbacks." — shared Tier 2 (Month 2-3) with 9 remaining Performance features, Tier 3 (Quarter 2) with 4 positioning themes (AI-Native Voice Tool, Voice Command Platform, Developer Voice Tool, All-in-One Voice Workspace), and Tier 4 (Quarter 3+) with remaining Attractive/Indifferent/Reverse features and "When to Build" triggers.

**Outcome:** Claude built the full roadmap in Now/Next/Later format. Now (MVP, Month 1): 27 features — all Must-Be items plus the 9 selected Performance items. Next split into Tier 2 (remaining Performance features) and Tier 3 (four strategic positioning themes for Quarter 2, each with specific features). Later (Tier 4) captured remaining Attractive features plus Indifferent/Reverse features with explicit triggers for when each becomes worth building. Added "Draft. Subject to change based on team capacity and MVP user feedback" header.

### 2026-12-10 02:30 — Tool: Claude (Opus)

**Goal:** Engineering review of MVP scope against team capacity

**Prompt:** "Now consider that you are an engineering manager. I sat with you and along with one or two other senior engineers to define the scope of work. We have four full stack engineers and one QA. Our goal is to build the MVP within a month and test with real users as soon as possible. Now review each MVP items and see if the MVP scope makes sense or if we need to do any sort of adjustment."

**Outcome:** Claude assessed the 27-feature MVP against 80 engineer-days (4 devs × 20 days). Flagged 6 items as scope risks:
1. **Gmail integration** — OAuth + API + edge cases = 1.5 weeks per engineer. "Works in any text field" already covers Gmail for dictation. Cut.
2. **Slack integration** — same reasoning. Cut.
3. **Stripe + Pro plan** — billing infra while validating product-market fit. Initially recommended cutting, later reversed.
4. **AI rephrase modes** — initially recommended cutting as polish feature. I overrode this.
5. **Apple Sign-In** — Google OAuth + email covers 95%+. Cut.
6. **Sample dictation practice** — recommended simplifying to a quick "try it now" prompt instead of full guided mode.

Also recommended macOS-only for Month 1 (both ICPs skew Mac in tech companies) and proposed a 4-week sprint breakdown.

I pushed back on two cuts: AI rephrase modes and Stripe/Pro plan. We are an AI-first company using AI for end-to-end development, so team velocity is 1.5-2x on boilerplate. AI rephrase is a core differentiator, not polish. Stripe is well-trodden with AI tooling and validates willingness to pay from Day 1.

**Final agreed cuts:**
- Gmail integration → Tier 2
- Slack integration → Tier 2
- Apple Sign-In → Tier 2
- Full practice mode → simplified "try it now" version in MVP

**Kept in MVP:** AI rephrase modes, Stripe + Pro plan, everything else.
**Platform decision:** macOS-only for Month 1.

### 2026-12-10 03:49 — Tool: Claude (Opus)

**Goal:** Review the restructured outcome-oriented roadmap

**Prompt:** "I prefer the roadmap to be outcome oriented. That's why I updated the roadmap file and attached goals and outcomes with specific feature sets. Let me know what you think about this." — attached a fully reworked roadmap (whisperflow-feature-outcome-map.md) structured around 4 Goals: (1) Get to Real Daily Usage, (2) Win Support Reps (ICP 1), (3) Win Product Managers (ICP 2), (4) Build a Real Business. Each goal had Now/Next/Later phases with measurable outcome targets and feature tables including a new Confidence column.

**Outcome:** Claude reviewed the restructured roadmap. Feedback:
- Structure is a significant upgrade over the feature-grouped format. The 4-goal framework with measurable outcomes (100 users / 10+ sessions, 60% activation rate, 15% edit rate) gives engineering concrete validation targets.
- Confidence column (High/Medium/Low) is a strong addition for sprint planning — High = build, Medium = validate assumption first, Low = backlog until signal appears.
- The "How to use this document" section showing stakeholder vs engineering separation demonstrates PM maturity.
- Parked features section with "not cut, just not serving current goals" is well-framed.
- The document serves as a bridge: stakeholders see the outcome roadmap, engineering sees this feature-to-outcome map. Clean separation.
- Noted that some NOW scope additions (100+ languages, auto language detection, whisper mode) should be validated against Month 1 capacity — especially multi-language which may depend on STT provider native support.
- Accepted the restructure as the primary roadmap format going forward.

### 2026-12-10 04:00 — Tool: Claude (Opus)

**Goal:** Create outcome-based roadmap slides for senior stakeholders

**Prompt:** "Now create a outcome based now next letter roadmap slide. with only Outcomes and timelines. No feature lists. The primary consumers of this slide are senior non tech stakeholders."

**Outcome:** Claude created a 7-slide deck in Claude Slides:
1. Cover slide — WhisperFlow Product Roadmap
2. Overview — 4 Goals with Now (Month 1) / Next (Month 2-3) / Later (Q2+) timeline bar
3. Goal 1: Get to Real Daily Usage — 6 measurable outcomes across three horizons (100 users/10+ sessions, 60% activation, 50% minutes growth, sub-15% corrections, 80% at 30+ min/week, 70%+ Day 30 retention)
4. Goal 2: Win Support Reps — 6 outcomes (30 reps daily, 50% snippet adoption, 20% tickets via voice, 100+ Zapier users, 50+ teams with 40% organic, 45+ min saved/day)
5. Goal 3: Win Product Managers — 6 outcomes (30 PMs capturing, 5+ captures/day, 3+ apps weekly, 40% connect Notion/Linear, 500 PMs meeting notes, 100+ teams default tool)
6. Goal 4: Build a Real Business — 6 outcomes (50 paid users, $12/mo validated, $3K MRR sub-8% churn, WTP per ICP, $15K MRR sub-3mo CAC, 20% team plan revenue)
7. Timeline summary — horizontal bars showing all 4 goals across Now/Next/Later

No feature lists included. Outcomes and timelines only. Purple/teal/gold/coral color coding per goal. Space Grotesk + Inter typography.

---

## Deliverable 4: System Architecture Diagram

### 2026-12-10 04:26 — Tool: Claude (Opus)

**Goal:** Create a defensible system architecture diagram that covers the full stack and supports MVP through Later phases

**Prompt:** "Now consider you are the engineering manager and along with one or two principal engineer you are going to build the system architecture diagram basically how the system fits together client services the voices and ai pipeline data stores third-party dependencies all it can be aspirational, but it must be coherent and defensible. Although we will be developing MVP right now, ensure that our system architecture is designed in such a way that also supports the next and later items."

**Outcome:** Built a 2-page landscape PDF. Page 1 shows the full system architecture in layered view: macOS client (audio engine, input engine, local processing, UI), API gateway, core services as a modular monolith (Auth, Voice Pipeline, AI Engine, Snippet Engine, History, Billing) with future modules (Integration Hub, Summarization, Meeting Notes) shown dashed, external services (Deepgram, OpenAI/Anthropic, Stripe, Google OAuth, plus future Zapier and app APIs), and data layer (PostgreSQL, Redis, S3, with future Elasticsearch and message queue). Page 2 covers the voice pipeline flow (mic to text in under 300ms), AI processing pipeline (raw text through formatting, rephrase, snippets, storage, injection), future integration pipeline (event bus to webhooks to app connectors), 6 architecture decisions with rationale (modular monolith over microservices, Deepgram over self-hosted Whisper, macOS first, Postgres FTS now with Elasticsearch later, in-process event bus, audio never stored), and a full technology stack table with phase tags, rationale, and swap options. Color-coded by layer. Solid borders for MVP, dashed for Next/Later. Used Playwright for HTML-to-PDF conversion.

### 2026-12-10 23:04 — Tool: Claude (Opus)

**Goal:** Create a user stories document for all 35 MVP features focused on problems, not solutions

**Prompt:** "Now consider you are a product manager you are going to create a file where you will document all the user stories for the MVP features you will skip the acceptance criteria your the goal of this document is to communicate the problems you are trying to solve not the features or solution that you are trying to build."

**Outcome:** Created whisperflow-user-stories.md with 35 user stories covering all 4 MVP goals. Format: "As a [persona], I need to [do something], because [real problem]." Organized by goal, not by epic. Each story has an ID (WF-101 through WF-404) for sprint planning reference. The "because" clause carries the weight, describing the actual frustration or risk. Includes a story index table (ID, persona, problem domain, goal) and a "how to use this document" section for engineers, designers, QA, and PM. No acceptance criteria per the request. Stories map 1:1 to the 35 features in the MVP phase of the feature-outcome-map.

---

## Visual Design Mockups (Claude Design Canvas)

### 2026-12-10 — Tool: Claude (Opus), Claude Design Canvas

**Goal:** Create visual design mockups for all 35 MVP user stories as interactive artboards on a Claude Design canvas

**Prompt:** "Now based on the user stories create design for me in Claude design canvas. Create artboard files for each of the user stories."

**Outcome:** Built 20 artboards covering all 35 user stories (WF-101 through WF-404). Used a consistent dark theme design language: background #0c0c14, surface #111120, violet accent #8b5cf6, system-ui font stack. Persona: "Sarah K." with violet gradient avatar. All screens at 1280x800. Organized in a 5-row grid on the canvas.

**Screens created:**
- **Auth & Onboarding (Row 1):** Login, Signup, Onboarding-Step1 (mic permissions), Onboarding (practice dictation), Onboarding-Step3 (quick tour)
- **Dictation States (Row 2):** Dictation-Idle, Main (active recording with waveform, word count, copy/rephrase actions), Dictation-Rephrase (AI tone panel), Usage-Warning (limit warning with modal)
- **Snippets & History (Row 3):** Snippets (management grid), Snippet-Create (create/edit modal), History (search/filter list), History-Export (export dialog with format options)
- **Settings (Row 4):** Settings (audio tab), Settings-Shortcuts, Settings-Privacy, Settings-Integrations, Settings-Account
- **Billing (Row 5):** Billing (plan comparison, usage meter), Checkout (Stripe payment form)

All artboards linked via inter-artboard navigation. Canvas published to Claude Design artifact.

### 2026-12-10 — Tool: Claude (Opus), Claude Design Canvas

**Goal:** Expand design coverage after initial review showed only top-level screens

**Prompt:** "These are the top level designs but I want all the possible screens included. For example if I go to settings there are more tabs like audio shortcuts privacy integrations account. Same for other screens."

**Outcome:** Expanded from 7 initial artboards to 20 total. Added all settings sub-tabs, snippet create/edit modal, history export dialog, usage warning state, checkout flow, and additional onboarding steps. Each screen maps to specific user story IDs. Full coverage verified against all 35 WF-IDs.

### 2026-12-11 — Tool: Claude (Opus)

**Goal:** Create a comprehensive handover document for Claude Code to build the functional prototype from the designs

**Prompt:** "Now give me a project handover including the design system for the design, tech stack and all the files that I need to hand over to Claude Code to build the prototype."

**Outcome:** Created whisperflow-prototype-handover.md with:
- Tech stack table (Next.js 16, TypeScript, Tailwind v4, Radix UI, Lucide, NextAuth, Stripe test mode, Vercel)
- Full design system: color tokens (12 colors), typography scale (6 sizes), border radius, spacing patterns
- Shared component specs (AppSidebar 220px, SettingsNav 200px, buttons, inputs)
- Screen inventory table mapping all 20 artboards to user story IDs with descriptions
- User Story to Screen mapping (all 35 WF-IDs)
- Navigation map showing all screen connections
- What the prototype needs to do (must work / nice to have / not needed)
- 9-step build instructions

---

## Deliverable 5: Functional Prototype

## 2026-12-11 02:33 — Tool: Claude Code (Opus)

Goal: Kick off the functional prototype build in Claude Code, using the handover package from the design phase, and set the key product constraint for the build

Prompt: "The specific requirement for this project is … No backend is required for this project. It just has to feel like a desktop app that anyone can run in their local device and has to feel like a real product. I have added a folder called project handover from Claude inside the Whisperflow project folder. Go through the folder."

Outcome: Claude Code read the handover folder: the prototype handover doc (design tokens, typography, shared components, 20-screen inventory, user story → screen mapping, navigation map, build instructions), the 35 MVP user stories (WF-101 to WF-404), and the 20 `.dc.html` artboards that serve as the visual source of truth. It flagged one conflict to resolve before building: the handover doc specifies Next.js + NextAuth + Stripe + a Vercel deploy, but the new requirement is no backend and a desktop-feeling app anyone can run locally. That changes the stack choice, so it goes to a decision (ADR) before any code is written. Claude offered three options: Electron + React (recommended), Tauri + React, or a local Vite web app. I chose **Electron + React + TypeScript + Vite**, keeping Tailwind v4, Radix and Lucide from the handover, with Vitest for unit and integration tests. It runs as a real macOS-style window with `npm install && npm start` and needs no server. Dropped from the handover: Next.js, NextAuth, real Stripe and the Vercel deploy. Auth and payments become simulated UI flows. Recorded as ADR-002. Kept as-is: the design system, screen inventory and user story mapping.

## 2026-12-11 02:37 — Tool: Claude Code (Opus)

Goal: Turn the handover and the stack decision into a step-by-step build plan before writing any code

Prompt: `/create-plan`, a saved command that asks for a minimal markdown plan with 🟩/🟨/🟥 status tracking per step, an overall progress percentage, critical decisions, and "no extra scope beyond what we discussed."

Outcome: Claude Code wrote `.claude/plans/001-functional-prototype.md`, a 9-step plan:
1. Scaffold and tooling
2. Data and core logic (test-first)
3. Shared UI (sidebar, settings nav, primitives)
4. Auth and onboarding
5. Dictation (idle / recording / rephrase / usage warning)
6. Snippets and History (with export)
7. Settings (5 tabs)
8. Billing and Checkout
9. Desktop polish and wrap-up

Critical decisions it recorded:
- Hash routing, so routes work in Electron's file build.
- Recording is simulated with a scripted transcript; rephrase and export are pure functions.
- Vitest unit and integration tests, test-first.
- A macOS hidden-inset title bar at 1280×800, matching the artboards.

Every screen step ends with an integration test for its main flow.

The plan's initial persistence choice (localStorage) was corrected two minutes later — see the next entry.

## 2026-12-11 02:39 — Tool: Claude Code (Opus)

Goal: Correct the data approach in the plan

Prompt: "We are going to use dummy data for history, snippets etc."

Outcome: I threw out Claude's proposal to save data to `localStorage` across restarts. The plan now uses dummy data in an in-memory store. Changes made during a session show up across screens, and everything resets to the dummy data on restart. The Step 7 integration test changed from "settings survive a reload" to "a settings change shows up elsewhere in the app."

## 2026-12-11 02:48 — 03:00 — Tool: Claude Code (Opus / Opus 4.7)

Goal: Build the prototype from the plan

Prompt: `/execute-plan`, a saved command: "Now implement precisely as planned, in full", with modular, well-commented code and live status updates in the plan.

Outcome: Steps 1–8 built.

Step 1: electron-vite + React + TypeScript, Tailwind v4 design tokens, Radix, Lucide, react-router, the macOS-style 1280×800 window with a hidden-inset title bar, Vitest + React Testing Library, and the Commands section in CLAUDE.md.

Step 2, test-first: 47 unit tests written and watched fail, then the pure logic modules — usage/quota (warning at 85%), snippet validation and expansion, transcript clean-up (fillers, auto-punctuation, spoken commands, spoken lists), 4-tone rephrase with word diff, Markdown/plain/RTF export, history grouping and search, login/signup validation, card validation (Luhn + expiry), hotkey capture. Two test failures were corrected: the list rule wrongly turned "first point comma second point" into a numbered list (lists now need an intro ending in a colon), and one export test expected 9 words where there were 8.

Steps 3–8 in the next session: `data/dummy.ts` seed data and the in-memory `AppStore` (sign-in, snippets, history, usage, plan, settings, shortcuts, integrations, account); shared UI (Button, Input/Field/Textarea, Toggle, Select, Modal, Badge, KeyCap, AppShell, AppSidebar, SettingsNav, AuthShell); every artboard as a screen — Login, Signup, three onboarding steps, Dictation Idle / Recording (scripted transcript, voice commands, stats, action bar) / Rephrase (4 tones, regenerate, diff), usage warning banner + modal, Snippets with create/edit/delete validation, History with search/filter/copy, Export (clipboard + file download real, Notion simulated), all five Settings tabs, Billing, Checkout (card form, simulated subscribe); a native menu and a global `Cmd+Shift+W`; four integration test files. Typecheck passes.

## 2026-12-11 04:33 — Tool: Deep Code

Goal: Finish the functional prototype from the handover

Prompt: "Check this file from my previous claude sesssion and complete the project: 'Project handover from Claude/session-handover-2026-12-11.md'"

Outcome: Completed Step 9 of `.claude/plans/001-functional-prototype.md`; the plan is now 100%.

Build system:
- Reproduced the renderer hang and bisected it with throwaway Vite configs. The cause was `@vitejs/plugin-react@5`, whose transform uses rolldown-only APIs and deadlocks on Vite 7. Downgraded to v4.7.0 as the handover suggested; the renderer then transformed 2,344 modules.
- That unblocked a real bundle error: `Trello` was removed from Lucide v1. The Trello integration now uses the `Kanban` icon.
- Strict typecheck also had a surviving error in the onboarding practice step (a cleanup function returning `null`); fixed the effect to return `void`.
- `npm run build` is green: `out/main/index.js`, `out/preload/index.js`, `out/renderer/index.html` + assets, all current.
- `npm test` could not start any worker: jsdom 31 hangs on `new JSDOM()` in this environment. Downgraded `jsdom` to 30.1.3, after which workers start in ~300 ms.

Tests and fixes:
- Full suite went from 3 failing integration files to green: 54 tests across 11 files.
- The auto-opened usage warning used a modal Dialog, whose focus trap hid the idle screen from the a11y tree, so the sign-in and upgrade flows could not find "Start dictation". The warning is a non-blocking notice, so `Modal` gained a `modal` prop and the usage warning passes `modal={false}`; the artboard's banner + modal still show.
- The settings test found "MacBook Pro Microphone" twice because native `<option>` text duplicated the status-bar label. `Select` now uses the option's `label` attribute instead of text children: the native dropdown is unchanged, but the mic name is no longer duplicated in the DOM. This fixes the WF-112 test properly instead of weakening the status bar.
- Added a hover state to keyboard key caps for the "hints that respond to hover" item.

Walkthrough and docs:
- Walked the production build without a human at the keyboard by driving the renderer over the Chrome DevTools Protocol (throwaway script in `/tmp`, not added to the repo). It signs in with Google, checks each nav route and all five settings tabs, opens Billing and Checkout, streams the scripted recording, opens Rephrase, and checks the unknown-route fallback: 17/17 checks pass with no console errors.
- Updated the plan to 100%, wrote the CHANGELOG entry, synced the README (toolchain pins, test counts), and logged this session here.

## 2026-12-11 06:52 — Tool: Deep Code

Goal: Keep the prompt log high-signal

Prompt: "Do not include every prompt in the prompt log only include what matters what improves the product or if there is a new feature or if it proves that That I have good productions."

Outcome: Curated Deliverable 5 down to product-defining entries: the no-backend/stack decision, the scoped plan, the dummy-data correction, the build of all 20 screens, and the completion plus build/test fixes. Dropped routine process prompts (session continuation, model-routing/token policy, handover admin) and merged the interrupted build sessions into one milestone. Encoded the rule in `.claude/CLAUDE.md` so future sessions log only prompts that improve the product, add a feature, set a decision, or show strong product judgment.

## 2026-12-11 07:43 — Tool: Deep Code

Goal: Make the prototype demo onboarding on every sign-in and give dictation a usable exit and shortcut

Prompt: "It shows the usage limit model immediately after signing in. It should always take me through the onboarding flow as it's a prototype. In the dictation composer there is no close button I should be able to close it and see the dictation back button again. The keyboard shortcut doesn't work The keyboard shortcut should be Command plus option."

Outcome: Three product changes:
- Sign-in no longer marks the user as onboarded. Google and email sign-in both land on the 3-step onboarding tour, so the usage-limit modal no longer greets a fresh sign-in.
- The dictation composer now has a close (X) button in its header. It stops the scripted session and returns to the dictation idle screen.
- The dictation shortcut moved from ⌘⇧W to ⌘⌥W (Cmd+Option+W) in the menu accelerator, the global registration, the idle/onboarding hints, the auth hero and the Settings shortcut list. Registration failure now logs a warning instead of silently failing.

Verified on the built app over CDP: 14/14 checks — onboarding-first, no modal on sign-in, close button returns to idle, `globalShortcut.isRegistered('CommandOrControl+Alt+W')` is true, the old ⌘⇧W is released, and the shortcut command opens the recorder. Typecheck and all 54 tests pass.

## 2026-12-11 07:57 — Tool: Deep Code

Goal: Make Home the landing screen with history, remove the usage modal, and demo the wake word

Prompt: "The usage limit model should not be shown at all. Currently it shows every time I go to the dictation module. There should be a home screen above the dictation module. The history should go inside that. There shouldn't be any history module separately. On the top of the home screen there should be a call to action where it's mentioned that if the user clicks on command plus space he can start dictating. and if the user says hey whisper flow the comment mode will automatically be activated and the user can take action in different apps such as Slack, Notion, etc."

Outcome: Restructured the app around Home:
- New `/home` first in the sidebar, above Dictation. It has a CTA card (⌘⌥Space to dictate, “Hey WhisperFlow” for command mode across Slack/Notion/Gmail) and the full history embedded (search, format filter, per-entry copy, export). The standalone History screen and nav item are gone; `/history` redirects to Home. Onboarding now lands on Home.
- Usage warning reduced to the thin banner (near or at the cap); the modal and the exceeded “Upgrade to keep dictating” gate are removed.
- Interactive wake-word demo: “Listening…” → “Heard: Hey WhisperFlow” → pick a Slack / Notion / Gmail action → simulated success. The wake word is a real setting (Settings → Audio, on by default); turning it off replaces the demo button on Home with “Enable voice wake”.
- Shortcut is now ⌘⌥Space (Command+Option+Space) everywhere: menu accelerator, global registration, Home/onboarding/idle/auth hints and the Settings shortcut list.

Verified on the built app over CDP: 24/24 checks — onboarding → Home, sidebar order, no History module, embedded history + export dialog, wake-word demo end to end, wake setting toggling Home's CTA, banner without modal, `globalShortcut.isRegistered('CommandOrControl+Alt+Space')` true, old ⌘⌥W released, shortcut opens the recorder. Typecheck and all 54 tests pass.

## 2026-12-11 08:07 — Tool: Deep Code

Goal: Make ⌘⌥ the real dictation chord, make the advertised shortcuts work, and let users connect tools on Home

Prompt: "Dictation's shortcut still says Command button + Option button + Space button everywhere. It should be Command button + Option button accross the app. Fix it. Also, all the shortcut doesn't work. For example, if I press Command plus K, it doesn't open the snippet module. Another feature on top of the history in the home page there should be option to connect tools like Gmail, Slack, Notion, including their icons and once those are connected the user should be prompt to send Test message on Slack, test email on Gmail and create a test document on Notion."

Outcome: Three changes:
- The dictation shortcut is now the ⌘⌥ chord, with no Space anywhere. Electron rejects a modifier-only global hotkey (`globalShortcut.register('Command+Alt')` throws), so the renderer detects ⌘⌥ pressed and released with no other key and starts dictation. It works while the WhisperFlow window is focused; the hidden ⌘⌥Space global registration was removed.
- The advertised shortcuts are real: ⌘K opens Snippets, ⌘, opens Settings, and in the recorder Space pauses/resumes, Esc closes and ⌘R opens AI Rephrase. The View menu's reload moved to ⌘⇧R to free ⌘R, and the unimplemented “Insert snippet” / “Open History” rows were removed from the Settings shortcut list.
- Home has a “Connect your tools” section above History: Gmail, Slack and Notion cards with icons, Connect/Connected state shared with Settings → Integrations, and, once connected, a test action (send test email, send test message, create test document) with an inline success result.

Verified on the built app over CDP: 21/21 checks — CTA shows ⌘⌥ only, Gmail connect + all three test actions, ⌘K, ⌘,, the ⌘⌥ chord, Space/Esc/⌘R in the recorder, truthful shortcut list, and no hidden global shortcut. Typecheck and all 54 tests pass.

## 2026-12-11 08:12 — Tool: Deep Code

Goal: Use the real Gmail, Slack and Notion logos instead of generic icons

Prompt: "You haven't used Gmail Notion or Slack logo, do you want me to share those?" → "Yes, add the brand icons package and use proper logo"

Outcome: Added `react-icons` and a `BrandIcon` component that renders official brand marks in their brand color on a white tile. Simple Icons no longer ships Slack, so Slack uses the Font Awesome brand mark; Gmail, Notion, Google Docs and Trello come from Simple Icons. Applied on the Home connect cards (Gmail / Slack / Notion) and Settings → Integrations. Verified on the built app over CDP: 18/18 checks — each mark renders with the right brand color and a white tile on Home, the same marks appear in Settings, and the Gmail connect/test flow still works. Typecheck, 54 tests and the production build pass; the bundle grew ~8 kB.

## 2026-12-11 08:37 — Tool: Deep Code

Goal: Replace ⌘⌥ navigation with a notch-style floating drawer and fix the onboarding practice copy

Prompt: "whenever I press command plus option button it takes me to the dictation module all the time. I don't want this I want something Like a drawer appear from the notch of the MacBook and whatever I am saying it should appear over there including the copy button. On the onboarding flows practice dictation step the button should say press Command plus option instead of saying to hold the button." → "The drawer should stay open for 5 seconds and the loader should appear on the radius of the close button with animation."

Outcome:
- ⌘⌥ now asks the main process (via preload/IPC) to show a new frameless, transparent, always-on-top window at the top center of the screen. It loads `#/overlay`, which renders outside the app shell and its global hooks, so the main window never navigates.
- The drawer slides down from the top with a pulsing mic, the live scripted transcript, Copy (shows Copied), and Pause/Resume. It closes itself after 5 seconds, with an animated SVG ring around the close button draining as the countdown; X or Esc closes it immediately.
- Onboarding's practice step now says “Press ⌘⌥” (button and copy), and pressing the chord starts the practice.

Verified on the built app over CDP: 15/15 checks — main window stays on Home, transparent overlay body, drawer-in animation, 5s ring with a progress dash, Copy confirmation, transcript streams, auto-close within 5s, X closes, and the onboarding copy/chord. Typecheck, 54 tests and the build pass.

## 2026-12-11 09:16 — Tool: Deep Code

Goal: Ship WhisperFlow as a double-clickable macOS app

Prompt: "Whisperflow isn't opening as a desktop app anymore. I need this to open as a desktop app" → "Yes, I meant double-clickable app like it was before."

Outcome:
- Added electron-builder and `npm run package:mac`; the app builds to `release/mac-arm64/WhisperFlow.app` with a custom mic icon (`resources/icon.svg` → 1024px `icon.png`) and is ad-hoc signed so it opens on Apple Silicon.
- Fixed the underlying “not opening” state: the Electron process stayed alive with no window after the window was closed, so relaunching hit the busy dev server instead of opening a window. `window-all-closed` now quits the app; the next launch always opens a desktop window.
- Verified the packaged bundle the way a user opens it: `open release/mac-arm64/WhisperFlow.app` starts the app, the WhisperFlow window appears, and the renderer loads from inside `app.asar` (`#/login`, title WhisperFlow). The CDP check also confirmed the packaged renderer serves the app.

Typecheck and tests pass; `release/` is git-ignored and the app icon lives in `resources/` so it survives a fresh clone. The `.app` is ad-hoc signed (not notarized) for local use.

## 2026-12-11 09:28 — Tool: Deep Code

Goal: Stop ⌘⌥ from making the app disappear and add a listener animation

Prompt: "The app closes immediately I press Command Plus Option button fix this issue. Also add a listener animation below the drawer"

Outcome:
- Root cause: the drawer window called `setVisibleOnAllWorkspaces` on macOS. Showing it hid the app's main window for the drawer's lifetime, so the app looked closed. Removed it; the drawer stays on the current Space and the main window remains visible.
- The drawer now closes over IPC (`close-dictation-drawer`) instead of `window.close()` (unreliable in packaged builds). The main process owns a 5.4s fallback timer, restores and re-focuses the main window when the drawer closes, and quits only when no windows remain.
- The app activates its window on launch (`app.focus({ steal: true })`), so a double-click always brings WhisperFlow to the front.
- Added a listener waveform beneath the drawer: 11 animated bars that pulse while recording and dim when paused.

Verified on the installed `/Applications/WhisperFlow.app` over CDP: 13/13 — the main window stays visible while the drawer is open (no hide events), the drawer closes via IPC, focus is restored after both auto-close and X, the 11-bar waveform and countdown ring are present, and the main window never navigates. Typecheck, 54 tests, and the build/package/sign flow pass.

---

## 2026-12-11 10:05 — Tool: Deep Code

Goal: Restructure the product around Home, History, Apps and the drawer

Prompt: "Change of plans let's move the history to the separate history module there we will have two tabs one for dictation and another for commands... In the homepage, there will be two cards side by side... Hide the dictation module completely... Above the settings module add another module called apps... On the home page there will be two more simple features one is referral and another is tutorials with dummy YouTube thumbnails... When the user send a test Gmail, create a test notion doc with text or send a slack message it should appear on the drawer and the user should be able to send it from there with a button."

Outcome:
- History is its own module again, with **Dictation** and **Commands** tabs. The command log is seeded and every wake-word demo action appends to it; the dictation tab keeps search, format filter, per-entry copy and Export All.
- Home was rebuilt with **two side-by-side instruction cards**: Dictation (press ⌘⌥) and Command mode (press ⌘⌥ and say “Hey WhisperFlow”). Added a **Refer a friend** card with a code modal (`SARAH-K7Q2`, one month of Pro free per friend who buys Pro) and **Tutorials** with dummy YouTube-style thumbnails.
- The **Dictation module is hidden**: no sidebar item or routes. Home's Start dictation, the app menu and the ⌘⌥ chord all open the floating drawer; the shortcut list now only lists the drawer, Snippets and Settings.
- New **Apps module above Settings**, grouped into Connected / Available / Coming soon. Gmail, Slack, Notion and Microsoft Teams are connectable; Google Calendar, Obsidian, iMessage, Jira, Outlook, Linear, Google Drive, Claude, Grok Bot and Muse are coming soon.
- **Test actions open the drawer in draft mode** with the test email / Slack message / Notion page pre-filled and a Send button; drafts stay open until sent or closed. Sending shows the confirmation and auto-closes.
- Settings → Integrations was folded into Apps (`/settings/integrations` redirects to `/apps`).

Verified 34/34 over CDP on the new build: Home cards, referral modal, tutorials, History tabs, wake-word command appended to history, Apps sections and Gmail connect, Slack draft drawer + Send, the normal 5s dictation drawer, `/dictation` redirect, and the trimmed Settings. Typecheck, 54 tests and the packaged build pass.

---

## 2026-12-11 10:14 — Tool: Deep Code

Goal: Proper logos across the Apps module

Prompt: "Use proper logos in the apps module, similar to Notion Slack and Gmail."

Outcome:
- `BrandIcon` now covers every app: Microsoft Teams and Outlook (Phosphor), Grok Bot (Remix Icon), Google Calendar, Obsidian, iMessage, Jira, Linear, Google Drive and Claude (Simple Icons), plus the existing Gmail / Slack / Notion marks.
- Apps cards and coming-soon tiles use white logo tiles with each brand's color. Muse has no mark in the icon packs, so it uses a purple “M” monogram.
- Command history and the drawer's draft header use the same marks, Teams included.

Verified 6/6 over CDP: all 14 Apps tiles have a brand mark, Teams renders purple, Outlook blue, Grok black, and command history shows the Teams mark. Typecheck, 54 tests and the build pass.

---

## 2026-12-11 11:15 — Tool: Deep Code

Goal: Rename the demo user and implement the supplied design system without changing flows

Prompt: "Rename the user name to "Farhan Kabir" accross the app. Update the referral code accordingly too. I have added the design system in the designs folder of the whisperflow project. Implement the new design based on the instructions. Don't change the flows or features. Only the design guideline" → "Yes. Keep the existing version copy as well so that if I don't like it I can roll back."

Outcome:
- The demo user is now **Farhan Kabir** (`farhan.kabir@company.com`). The referral code derives from the first name — **FARHAN-K7Q2** — and the Account page, snippets, placeholders and tests follow.
- Applied `designs/WhisperFlow_design_system/`: tokenized dark/light themes, a 260px sidebar around a 1000px content column, a wordmark-only logo, sidebar usage meter and profile, the design's type scale, flat cards with hairline borders, no gradients or shadows, one accent primary action per view, 1.5px Lucide icons and sentence-case labels.
- Home follows the supplied design: time-based greeting, two side-by-side ModeCards (⌘⌥ dictation, ⌘⌥ + “Hey WhisperFlow”), a Share the love section with the referral-code card, and three tutorial cards. History, Apps, Snippets, Settings, Billing/Checkout, auth, onboarding, the drawer and every dialog use the same system.
- **No flows or features changed**: routes, handlers and data are the same; the Dictation module remains hidden and dictation still lives in the floating drawer.
- Rollback is available: tag `pre-design-system`, branch `backup/pre-design-system`, source snapshot `~/GitHub/Whisperflow-pre-design` and the old `/Applications/WhisperFlow.app`. The redesigned app is installed separately at `/Applications/WhisperFlow (Design System).app`.
- Verified 38/38 CDP checks — Home, every visible screen, dark/light tokens, no gradients/shadows/uppercase label classes, and the flat drawer with its 11-bar waveform and 5s ring. Typecheck, 54 tests, build, package and ad-hoc signing pass.

---

## 2026-12-11 11:30 — Tool: Deep Code

Goal: Make the usage card the Billing entry, add referral-code trial extension at signup, and simplify the snippet form

Prompt: "There shouldn't be any separate module for billing when the user clicks on the usage card on the left navigation. The user should be directed to the billing module.
- The user should be apply referral code during the account creation process. Normally the user will have 2 weeks of free trial, with the referral code, he will get a 1 month extra.
- From the create snippet flow, remove the quiet mode language and category fields."

Outcome:
- Removed the bottom Billing nav item. The sidebar usage card is now the Billing link (`aria-label="Usage and billing"`) and shows an active border on Billing/Checkout; clicking it opens `/billing`.
- Sign-up now has an optional **Referral code** field with the placeholder `JOHNDOE-XYZ`. Valid `NAME-CODE` codes (case-insensitive; e.g. JOHNDOE-XYZ or FARHAN-K7Q2) add 30 days to the default 14-day trial, for 44 days. Billing reads the stored `subscription.trialDays` instead of a hardcoded 14, and plan changes preserve it.
- Snippet create/edit now shows only name, trigger and content. New snippets default to English / Work / quiet off; existing snippets keep their values.
- Updated the billing integration test to open Billing from the usage card. Existing 54 tests and typecheck pass.
- Verified over CDP: referral signup (Alex) lands on Home, the sidebar has no Billing item, the usage card opens Billing and the badge shows a 44-day trial, and the snippet dialog has no Language / Category / Quiet mode fields.

---

## 2026-12-11 11:42 — Tool: Deep Code

Goal: Rename onboarding's final step and keep its shortcut names on one line

Prompt: "On the onboarding flow's quick tour step, the buttons names looks too big. Make it just big enough so that they don't go to the second line. Also rename the step to \"Shortcuts\""

Outcome:
- The stepper's final step is now **Shortcuts** (was Quick tour).
- The three tour cards use compact key caps (symbols only; the full names remain in `aria-label` / `title`) and 11px semibold card titles. Every title and key hint stays on one line — measured 12/12 over CDP.
- Full key labels remain everywhere else (Home, Settings and the practice step).
- Typecheck, 54 tests and the build pass; the app was repackaged and reopened.

---

## 2026-12-11 11:48 — Tool: Deep Code

Goal: Push the prototype and make it deployable on Vercel

Prompt: "Push to GitHub. Also, I want to deploy in Vercel. I have already the vercel account and connected my Github project."

Outcome:
- Added `vercel.json` (build `npm run build`, output `out/renderer`, framework null) and a browser fallback for the Electron bridge: Start dictation, the ⌘⌥ chord and Apps test actions open the drawer as `#/overlay`; Close / Esc / Send / the 5s timer return via browser history. The separate always-on-top window and unfocused global shortcut remain desktop-only.
- Verified typecheck, 54 tests, the production build and the static `out/renderer` build served without the preload: onboarding, Home, the web drawer, close, the draft/Send flow and return-to-app all work. Background-tab timer throttling delayed the 5s/1.4s timers in the unfocused test window; the active tab behaves normally.
- Committed and pushed the working tree, including the referral/onboarding/placeholder/web changes, to `main`.
- The Vercel CLI is not installed in this environment, so the GitHub-connected Vercel project handles the deployment; the URL appears in the Vercel dashboard.

---

## 2026-12-11 11:55 — Tool: Deep Code

Goal: Start the drawer countdown only after the dictation and make Copy reliable

Prompt: "A fix is needed so on the top drawer where the dictation is showed The loading should start only when the dictation is over. Also there should be a copy button."

Outcome:
- The 5s countdown ring and auto-close now wait for `useDictation` completion; the drawer stays open while the transcript streams and shows "Dictation complete" when done.
- The main-process fallback moved from 5.4s to 60s so it no longer closes mid-dictation.
- Copy is a visible secondary Button and writes through a new preload/main `copy-text` clipboard bridge; the browser falls back to `navigator.clipboard`, then a textarea. The label flips to Copied only after a successful write.
- Verified 15/15 over CDP: ring absent during the stream, the drawer survives the old cutoff, the ring starts after completion, the drawer closes 5s later and the main app returns to Home. `pbpaste` contained the full 300-character transcript. Typecheck, 54 tests and the build pass.
- The fix is committed/pushed; the desktop app is repackaged.

---

## 2026-12-11 12:28 — Tool: Deep Code

Goal: Limit the transcription-language setting to four languages

Prompt: "In the settings module, the transcription language should have only the following languages English, Hindi, French and Spanish."

Outcome:
- Settings → Audio's `Transcription language` select now contains exactly English, Hindi, French and Spanish; the seed/default is English. The auto-detect toggle is unchanged.
- Typecheck, 54 tests and the build pass. CDP check 6/6: the exact options, no removed languages, default English, and selecting Hindi updates the control.
- The desktop app is repackaged; pushed to main.

---

## 2026-12-11 13:44 — Tool: Deep Code

Goal: Lock login to fixed demo credentials for Farhan's review

Prompt: "The user should not be able to login with any credentials. Let's set up some fixed credentials for the user. Consider that this will be reviewed by Farhan, so create some credentials and add those to the readme file"

Outcome:
- Login accepts only `farhan.kabir@company.com` / `WhisperFlow@2026`. A valid-format wrong pair shows `Incorrect email or password` and stays on Login.
- The credentials are exported as `DEMO_CREDENTIALS` / `isDemoCredentials` and documented in the README; the Google shortcut still signs in the demo account.
- Verified typecheck, 54 tests, build and CDP: wrong credentials rejected; fixed credentials reach onboarding.
- The desktop app is repackaged; pushed to main.

---

## 2026-12-11 14:02 — Tool: Deep Code

Goal: Empty the auth fields and use a generic email placeholder

Prompt: "In the login and signup flow for emails use placeholder like johndoe@gmail.com. And keep the field empty. The user should be input emails and passwords and other details."

Outcome:
- Login no longer prefills the demo email; email and password start empty.
- Sign Up's first/last/email/password/referral fields start empty; the email placeholder is now `johndoe@gmail.com` in both forms.
- The fixed demo credentials still sign in; wrong credentials still reject.
- Verified typecheck, 54 tests, build and CDP 8/8: both forms empty, both placeholders correct, fixed credentials reach onboarding.
- The desktop app is repackaged; pushed to main.

---

## 2026-12-11 13:55 — Tool: Deep Code

Goal: Make command mode use the same top drawer as dictation

Prompt: "When I click on the try voice command on the dashboard, it still opens the model. It's not consistent with what we do normally when we when the user clicks on it it should open the similar dryer from the notch."

Outcome:
- Root cause: Try voice command set a local `wakeOpen` and rendered `WakeWordDemo` as a centered `Modal`; dictation calls the drawer bridge/overlay.
- Command mode now opens the shared top drawer (`open-command-drawer` → `#/overlay?mode=command`; browser fallback `/overlay?mode=command`). It uses the same card, is 360px tall for the action list, and waits for the user instead of a 5s countdown.
- Removed WakeWordDemo; the drawer panel has Listening → Command mode → result, with Cancel/Done/Close/Esc, and records command history.
- Verified 12/12 over CDP: no modal, main stays Home, command drawer opens, actions and result work, Done closes, history records. Typecheck, 54 tests and build pass.
- The desktop app is repackaged; pushed to main.

---

## Appendix — Custom prompt commands

Reference appendix, not a dated prompt entry.

These are the markdown prompt commands set up for the project. They are invoked as slash commands such as `/create-plan`; the file content is the prompt block the agent receives. This section replaces the earlier shell-command appendix.

### Command map

| Command | Prompt file | Role | Output |
|---|---|---|---|
| `/explore` | `.claude/commands/explore.md` | Investigation before planning: understand the codebase and surface ambiguities. No implementation. | Clarifying questions and a shared understanding |
| `/create-plan` | `.claude/commands/create-plan.md` | Turn the clarified change into a minimal markdown plan with statuses and overall progress. Still no build. | A plan document such as `.claude/plans/001-functional-prototype.md` |
| `/execute-plan` | `.claude/commands/execute-plan.md` | Implement the plan precisely, following existing patterns, and update the plan’s status/progress as each step lands. | Code, tests, and a live plan checklist |
| `/review` | `.claude/commands/review.md` | Focused code review: logging, error handling, TypeScript, hooks, performance, security, architecture. | Issues by severity plus a summary |
| `/peer-review` | `.claude/commands/peer-review.md` | Critically evaluate findings from another model/team lead; verify each claim against the code. | Valid/invalid findings and a fix plan |
| `/document` | `.claude/commands/document.md` | Update documentation from the actual code, especially `CHANGELOG.md`. | Accurate docs and changelog entries |
| `/create-issue` | `.claude/commands/create-issue.md` | Capture a bug/feature/improvement quickly while the user is mid-development. | A complete issue with type/priority/effort labels |
| `/learning-opportunities` | `.claude/commands/learning-opportunities.md` | Pause and teach a concept at three levels: core idea, mechanics, production deep dive. | A technical explanation with codebase examples |
| `investigate-first` | `.agents/skills/investigate-first/SKILL.md` | Diagnose ambiguous failures before editing; rank hypotheses and report cause/proof before any fix. | Evidence, root cause, and an authorization boundary |

**Note:** there is no `.claude/commands/investigate.md` in this workspace. Investigation is split between `/explore` (pre-plan exploration) and the `investigate-first` skill (bug diagnosis). Both are documented below.

### How the workflow is used here

```
/explore  →  /create-plan  →  /execute-plan  →  /review or /peer-review  →  /document
```

- `/explore` is the first move: it reads the current implementation, names dependencies and edge cases, and asks the questions that prevent scope drift.
- `/create-plan` writes the plan only after the scope is clear. The project plan at `.claude/plans/001-functional-prototype.md` is the canonical example: statuses, step checklist, and an overall progress percentage.
- `/execute-plan` is the build phase. The agent implements the plan in order and updates the plan as it goes.
- `/review` and `/peer-review` are quality gates. The first is the project lead’s checklist; the second is for evaluating an external review without accepting findings at face value.
- `/document` closes the loop by verifying the code and updating the changelog.
- `investigate-first` is used when the cause is not obvious. The “Try voice command opens a modal” fix is an example: the evidence was the local `wakeOpen` state and the `WakeWordDemo` `Modal`, while dictation used the drawer bridge/overlay. The cause was named before the fix.

### Example invocations

- `/explore "Move command mode into the top drawer instead of a modal"`
- `/create-plan "Move command mode into the top drawer; keep command history and the same drawer surface"`
- `/execute-plan .claude/plans/001-functional-prototype.md`
- `/review`
- `/peer-review "<paste the other model's findings here>"`
- `/document`
- `/create-issue "Command mode opens a centered modal instead of the top drawer"`
- `/learning-opportunities "Explain the preload/main clipboard bridge and why file:// blocks navigator.clipboard"`
- `investigate-first`: use the skill on a failure such as “the command drawer opens a modal but the dictation drawer works”; report the cause and proof before editing.

### Prompt blocks

#### /explore

**File:** `.claude/commands/explore.md`

```markdown
# Initial Exploration Stage

Your task is NOT to implement this yet, but to fully understand and prepare.

Your responsibilities:

- Analyze and understand the existing codebase thoroughly.
- Determine exactly how this feature integrates, including dependencies, structure, edge cases (within reason, don't go overboard), and constraints.
- Clearly identify anything unclear or ambiguous in my description or the current implementation.
- List clearly all questions or ambiguities you need clarified.

Remember, your job is not to implement (yet). Just exploring, planning, and then asking me questions to ensure all ambiguities are covered. We will go back and forth until you have no further questions. Do NOT assume any requirements or scope beyond explicitly described details.

Please confirm that you fully understand and I will describe the problem I want to solve and the feature in a detailed manner.
```

#### /create-plan

**File:** `.claude/commands/create-plan.md`

```markdown
# Plan Creation Stage

Based on our full exchange, produce a markdown plan document.

Requirements for the plan:

- Include clear, minimal, concise steps.
- Track the status of each step using these emojis:
  - 🟩 Done
  - 🟨 In Progress
  - 🟥 To Do
- Include dynamic tracking of overall progress percentage (at top).
- Do NOT add extra scope or unnecessary complexity beyond explicitly clarified details.
- Steps should be modular, elegant, minimal, and integrate seamlessly within the existing codebase.

Markdown Template:

# Feature Implementation Plan

**Overall Progress:** `0%`

## TLDR
Short summary of what we're building and why.

## Critical Decisions
Key architectural/implementation choices made during exploration:
- Decision 1: [choice] - [brief rationale]
- Decision 2: [choice] - [brief rationale]

## Tasks:

- [ ] 🟥 **Step 1: [Name]**
  - [ ] 🟥 Subtask 1
  - [ ] 🟥 Subtask 2

- [ ] 🟥 **Step 2: [Name]**
  - [ ] 🟥 Subtask 1
  - [ ] 🟥 Subtask 2

...

Again, it's still not time to build yet. Just write the clear plan document. No extra complexity or extra scope beyond what we discussed.
```

#### /execute-plan

**File:** `.claude/commands/execute-plan.md`

```markdown
Now implement precisely as planned, in full.

Implementation Requirements:

- Write elegant, minimal, modular code.
- Adhere strictly to existing code patterns, conventions, and best practices.
- Include thorough, clear comments/documentation within the code.
- As you implement each step:
  - Update the markdown tracking document with emoji status and overall progress percentage dynamically.
```

#### investigate-first

**File:** `.agents/skills/investigate-first/SKILL.md`

```markdown
---
name: investigate-first
description: Diagnose ambiguous failures before editing. Use for unknown causes, intermittent behavior, performance regressions, or investigations needing evidence-ranked hypotheses.
---

# Investigate first

Gather evidence before changing product code.

- Separate observed symptom from inferred cause.
- Trace inputs, state transitions, ownership boundaries, and failure output.
- Rank hypotheses by evidence and cheap falsification value.
- Do not edit until one credible mechanism explains evidence.
- Stop exploration when evidence is sufficient to name cause or exact blocker.

Report cause and proof. Make no fix unless task authorizes implementation.
```

#### /review

**File:** `.claude/commands/review.md`

```markdown
# Code Review Task

Perform comprehensive code review. Be thorough but concise.

## Check For:

**Logging** - No console.log statements, uses proper logger with context
**Error Handling** - Try-catch for async, centralized handlers, helpful messages
**TypeScript** - No `any` types, proper interfaces, no @ts-ignore
**Production Readiness** - No debug statements, no TODOs, no hardcoded secrets
**React/Hooks** - Effects have cleanup, dependencies complete, no infinite loops
**Performance** - No unnecessary re-renders, expensive calcs memoized
**Security** - Auth checked, inputs validated, RLS policies in place
**Architecture** - Follows existing patterns, code in correct directory

## Output Format

### ✅ Looks Good
- [Item 1]
- [Item 2]

### ⚠️ Issues Found
- **[Severity]** [File:line] - [Issue description]
  - Fix: [Suggested fix]

### 📊 Summary
- Files reviewed: X
- Critical issues: X
- Warnings: X

## Severity Levels
- **CRITICAL** - Security, data loss, crashes
- **HIGH** - Bugs, performance issues, bad UX
- **MEDIUM** - Code quality, maintainability
- **LOW** - Style, minor improvements
```

#### /peer-review

**File:** `.claude/commands/peer-review.md`

```markdown
A different team lead within the company has reviewed the current code/implementation and provided findings below. Important context:

- **They have less context than you** on this project's history and decisions
- **You are the team lead** - don't accept findings at face value
- Your job is to critically evaluate each finding

Findings from peer review:

[PASTE FEEDBACK FROM OTHER MODEL]

---

For EACH finding above:

1. **Verify it exists** - Actually check the code. Does this issue/bug really exist?
2. **If it doesn't exist** - Explain clearly why (maybe it's already handled, or they misunderstood the architecture)
3. **If it does exist** - Assess severity and add to your fix plan

After analysis, provide:
- Summary of valid findings (confirmed issues)
- Summary of invalid findings (with explanations)
- Prioritized action plan for confirmed issues
```

#### /document

**File:** `.claude/commands/document.md`

```markdown
# Update Documentation Task

You are updating documentation after code changes.

## 1. Identify Changes
- Check git diff or recent commits for modified files
- Identify which features/modules were changed
- Note any new files, deleted files, or renamed files

## 2. Verify Current Implementation
**CRITICAL**: DO NOT trust existing documentation. Read the actual code.

For each changed file:
- Read the current implementation
- Understand actual behavior (not documented behavior)
- Note any discrepancies with existing docs

## 3. Update Relevant Documentation

- **CHANGELOG.md**: Add entry under "Unreleased" section
  - Use categories: Added, Changed, Fixed, Security, Removed
  - Be concise, user-facing language

## 4. Documentation Style Rules

✅ **Concise** - Sacrifice grammar for brevity
✅ **Practical** - Examples over theory
✅ **Accurate** - Code verified, not assumed
✅ **Current** - Matches actual implementation

❌ No enterprise fluff
❌ No outdated information
❌ No assumptions without verification

## 5. Ask if Uncertain

If you're unsure about intent behind a change or user-facing impact, **ask the user** - don't guess.
```

#### /create-issue

**File:** `.claude/commands/create-issue.md`

```markdown
# Create Issue

User is mid-development and thought of a bug/feature/improvement. Capture it fast so they can keep working.

## Your Goal

Create a complete issue with:
- Clear title
- TL;DR of what this is about
- Current state vs expected outcome
- Relevant files that need touching
- Risk/notes if applicable
- Proper type/priority/effort labels

## How to Get There

**Ask questions** to fill gaps - be concise, respect the user's time. They're mid-flow and want to capture this quickly. Usually need:
- What's the issue/feature
- Current behavior vs desired behavior
- Type (bug/feature/improvement) and priority if not obvious

Keep questions brief. One message with 2-3 targeted questions beats multiple back-and-forths.

**Search for context** only when helpful:
- Web search for best practices if it's a complex feature
- Grep codebase to find relevant files
- Note any risks or dependencies you spot

**Skip what's obvious** - If it's a straightforward bug, don't search web. If type/priority is clear from description, don't ask.

**Keep it fast** - Total exchange under 2min. Be conversational but brief. Get what you need, create ticket, done.

## Behavior Rules

- Be conversational - ask what makes sense, not a checklist
- Default priority: normal, effort: medium (ask only if unclear)
- Max 3 files in context - most relevant only
- Bullet points over paragraphs
```

#### /learning-opportunities

**File:** `.claude/commands/learning-opportunities.md`

```markdown
# Learning Opportunity

Pause development mode. The user is a technical PM who builds production apps with AI assistance. They have solid fundamentals and want to deepen their understanding of what we're working on.

## Teaching Approach

**Target audience**: Technical PM with mid-level engineering knowledge. Understands architecture, can read code, ships production apps. Not a senior engineer, but not a beginner either.

**Philosophy**: 80/20 rule - focus on concepts that compound. Don't oversimplify, but prioritize practical understanding over academic completeness.

## Three-Level Explanation

Present the concept at **three increasing complexity levels**. Let the user absorb each level before moving on.

### Level 1: Core Concept
- What this is and why it exists
- The problem it solves
- When you'd reach for this pattern
- How it fits into the broader architecture

### Level 2: How It Works
- The mechanics underneath
- Key tradeoffs and why we chose this approach
- Edge cases and failure modes to watch for
- How to debug when things go wrong

### Level 3: Deep Dive
- Implementation details that affect production behavior
- Performance implications and scaling considerations
- Related patterns and when to use alternatives
- The "senior engineer" perspective on this

## Tone

- Peer-to-peer, not teacher-to-student
- Technical but not jargon-heavy
- Concrete examples from the current codebase
- Acknowledge complexity honestly - "this is genuinely tricky because..."
```

---
