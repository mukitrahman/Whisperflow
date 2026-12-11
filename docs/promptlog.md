# WhisperFlow — Prompt Log

---

## General / Planning

### 2026-12-09 15:38 — Tool: Claude Desktop (Sonnet 5.5)

**Goal:** Understand the product goal: what WhisperFlow should be, which problems it solves, and what we need to produce to build it.

**Prompt:** "We are building WhisperFlow, a voice to text app for the Mac. You hold a hotkey, speak, and clean, well formatted text appears in whatever app you are using, like email, Slack, docs or an AI chat. Our goal is a product people use every day and are willing to pay for.

The problems we want to solve are simple. Typing is slow, and speaking is much faster. People whose job is mostly communication, like support reps and product managers, write the same kinds of messages many times a day. Raw dictation is messy, so people end up retyping it. Switching apps to dictate, copy and paste also breaks their focus.

Please read the attached product brief and explain back to me in your own words what we are building, who it is for, and which problems matter most. Then propose a plan for what we need to produce, in this order: customer profiles and targeting, a feature list, a roadmap with a timeline view, a system architecture diagram, and a working prototype. For each one, tell me what question it answers and what it depends on. Please hold off on building anything until we agree on the goal."

**Outcome:** Claude identified all 5 deliverables: customer profiles, feature list PDF, roadmap, architecture diagram PDF, and deployed prototype. Suggested Next.js + Tailwind + shadcn/ui for the prototype. Recommended doing strategy docs first, then building the prototype in VS Code. I agreed with this split and moved forward with strategy first.

---

## Deliverable 1: Customer Profiles and Targeting

### 2026-12-09 16:05 — Tool: Claude Desktop (Sonnet 5.5)

**Goal:** Define target customer segments and apply a go-to-market framework

**Prompt:** "I want to decide who WhisperFlow should target first. I'm using Crossing the Chasm. A new product like ours should win innovators and early adopters first, then the early majority, and the rest later.

My plan is to start with people whose job is mostly communication, because they type the most and their messages repeat, so the time saved is easy to measure. For the first release I'd target support, product and business development teams at tech companies.

Please challenge this before agreeing. Tell me if I should narrow or widen the first group and why, and who we should leave out on purpose."

**Outcome:** Claude validated the Crossing the Chasm framing and the tech company beachhead. Pushed me to narrow further using Moore's bowling pin strategy — suggested starting with only customer support reps because their workflow is most repetitive and ROI is easiest to measure. I disagreed. Two groups gives better signal at this stage. Kept customer support reps and product managers as dual Phase 1 ICPs. Moved BD/sales to Phase 2 (my original Phase 1 had three groups — I dropped one based on Claude's push to narrow). Claude also added content creators and executives as Phase 2, and suggested explicit exclusions: consumers, healthcare, legal, enterprise on-prem, accessibility-first. I kept all of those.

**My call:** I took half of Claude's push. Narrowing to one group would leave us blind on whether the product works beyond support, so I kept two Phase 1 ICPs: support reps and PMs. I still narrowed by moving BD and sales to Phase 2.

### 2026-12-09 17:20 — Tool: Claude Desktop (Sonnet 5.5)

**Goal:** Stress test my customer profiles before I build on them

**Prompt:** "I've attached my customer profiles doc. It covers each segment we agreed on: the jobs to be done, why they would pay, why they would churn, and their willingness to pay. It ends with a priority ranking table and the segments we are not targeting. Everything after this, the feature list, the roadmap and the prototype, will be built on these profiles, so I want to find weak spots now. Please review it and push back where you disagree. Tell me what is wrong or missing and why, and suggest a fix for each point. Don't rewrite the doc."

**Outcome:** Claude agreed with the segments and the ranking, and pushed back on four points:
1. **Willingness to pay had no buyer.** A rep rarely pays for their own tools. I added the buyer to each ICP: the support team lead or Head of CX for ICP 1, and the PM (expensed) or Head of Product for ICP 2.
2. **Churn reasons were too soft.** Claude asked for reasons we can design against. I made them concrete: accuracy too low for customer facing text, latency slower than typing, no ticketing integration, privacy doubts, and a manager who cancels. For PMs I added that free tools like Apple Dictation can feel good enough.
3. **The ranking needed a reason.** PMs pay more, so why are support reps first? I kept reps at rank 1 because their ROI is the easiest to measure (seconds saved across 80+ tickets a day), and added a rationale column to the table.
4. **Exclusions should explain why, not just list.** I added a reason for each one. I changed accessibility to "why not now", because it deserves a better product than our first version, not a permanent no.

**My call:** I kept my structure and ranking, and used Claude's review to make every claim testable. Each segment now says who pays, how much, and what would make them leave.

### 2026-12-09 17:54 — Tool: Claude Desktop (Sonnet 5.5)

**Goal:** Add a missing job-to-be-done for both primary ICPs

**Prompt:** "We missed a job to be done for both ICP 1 and ICP 2: writing detailed prompts for AI tools. Support reps and PMs now write long, context heavy prompts to AI assistants many times a day. Long text is where speaking saves the most time over typing, so this could be one of the strongest reasons they use WhisperFlow daily. Please add it to both ICPs and explain why it fits each one."

**Outcome:** Added "compose detailed prompts for AI tools by voice" as a JTBD under both ICP 1 (customer support reps) and ICP 2 (product managers). Claude fleshed out the reasoning — PMs especially write long, context-heavy prompts for AI assistants and speaking them is faster. Kept as written.

---

## Deliverable 2: Feature List

### 2026-12-09 19:10 — Tool: Claude Desktop (Sonnet 5.5)

**Goal:** Research competitor features and build the full feature list

**Prompt:** "Before writing anything, I used three products extensively: WisprFlow, Fluid Voice and Voice OS. I compared how each one works side by side. Based on that, I've attached a markdown file with every feature I think WhisperFlow could have. The features are grouped by epic: Core Voice Experience, AI Processing Layer, Output and Editing, Integrations and Actions, History and Library, Onboarding, Auth, Settings, Billing and Subscription, Usage Limits, and Team and Sharing.

I want this list to be complete before I prioritize it, because a feature I miss now won't make it into the roadmap. Please research these products yourself, especially Voice OS, which I like the most. Then review my file and tell me what I've missed. For each suggestion, say which product it comes from and which epic it belongs to.

Keep the same columns: Epic, Feature, Priority and Rationale. Leave Priority and Rationale empty. I'll fill them in myself using the Kano model to decide what goes into the MVP and what comes later."

**Outcome:** Claude researched Wispr Flow (wisprflow.ai/features), VoiceOS (via dupple.com review and web searches), and FluidVoice. Found several features I missed:
- **From Wispr Flow:** Personal dictionary that learns from corrections, snippets/text expansion via voice shortcuts, style learning (adapts to your writing patterns), whisper mode for quiet dictation, file tagging for dev workspaces, syntax awareness (code formatting, camelCase, snake_case), developer term recognition, cross-device sync, usage dashboards for teams, shared team dictionary, shared snippets, notetaker for meetings
- **From VoiceOS:** Agent Mode (autonomous multi-step task execution), point-and-ask (point at screen element and speak), context-aware actions (same phrase behaves differently per app), voice reminders/task capture, MCP server support for custom integrations
- **New epics added:** Agent Mode (6 features), Developer Experience (4 features), Meeting Notes (4 features), Privacy and Security (7 features)
- Kept the Priority and Rationale columns empty for my Kano model analysis. Total: ~90 features across 15 epics.

**My call:** I accepted all of Claude's suggestions into the list. Adding a feature to the list is not a commitment to build it. I'll decide later, with the Kano model, which ones go into the development plan and which stay in the backlog.

---

## Deliverable 3: Roadmap with Timeline

### 2026-12-09 21:40 — Tool: Claude Desktop (Sonnet 5.5)

**Goal:** Decide what success looks like before placing any feature

**Prompt:** "We now have the full list of possible features. Before deciding what to build first, I want to set the outcomes we're trying to achieve, then work backwards and tie features to them. A roadmap built from features tells us what we'll build, but not why, or how we'll know it worked.

I've attached a markdown file with four goals: Get to Real Daily Usage, Win Support Reps (ICP 1), Win Product Managers (ICP 2), and Build a Real Business. Each goal has measurable outcomes for Now (Month 1), Next (Months 2 to 3) and Later (Quarter 2 and beyond).

Please review the goals and outcomes. Tell me if you'd change any of them, if an outcome isn't measurable, or if it doesn't fit its timeline. Push back where you disagree and explain why."

**Outcome:** Claude agreed with starting from outcomes. It liked that they are measurable, such as 100 users completing 10+ sessions in the first week, 60% activation within 24 hours, and an edit rate under 15%. Then it pushed back on four points:
1. **First revenue can't be proven in Month 1.** Users are on a free trial for the first weeks, so 50 paying users by end of Month 1 isn't realistic. It suggested building billing in Now but setting the target at end of Month 2.
2. **Price and willingness to pay didn't line up.** Research says reps would pay $15 to $25 and PMs $20 to $30, but we launch Pro at $12. It asked which one we are testing. It suggested validating $12 first, then testing the headroom as a separate Next outcome, using existing billing and conversion data.
3. **Four goals in Now compete for one team.** Without an order, engineers would spread thin. It suggested starting with Goal 1 as the foundation, then layering Goals 2 and 3 on top.
4. **"Workflow proof" may need no new features.** Reps handling 20% of tickets by voice depends on features we already plan. It asked whether an outcome like that belongs on a roadmap.

**My call:** I accepted points 1 to 3. I pushed back on point 4. Workflow proof is the outcome that matters most for support reps, and we reach it through snippets and the Gmail and Slack connections. A roadmap should track outcomes even when they need no new feature. I kept all four goals.

### 2026-12-10 00:50 — Tool: Claude Desktop (Sonnet 5.5)

**Goal:** Tie every feature to an outcome using the Kano model

**Prompt:** "I've attached the feature list with my Kano analysis filled in. Every feature now has a priority (Must-Be, Performance, Attractive, Indifferent or Reverse) and a rationale. I added a "For Whom?" column that maps each feature to ICP 1, ICP 2, all users or a future phase. I also tied each feature to the outcome it drives, with a Confidence column for how sure I am that it moves that outcome. Features that serve none of the four goals are parked.

This decides what goes into the MVP, so a wrong call here becomes a wrong roadmap. Please review it and push back wherever you disagree. If you'd classify or place a feature differently, tell me what you'd change and why. Also point out anything that looks duplicated or misplaced. Don't change the file yet. Share your suggestions first, and I'll confirm which ones to apply."

**Outcome:** Claude agreed with most of the analysis and pushed back on seven points:
1. **E2E encryption for the audio stream.** It suggested moving it from Must-Be to Performance. Users judge the trust promise (audio not stored, not used for training), not the encryption method, and it is a heavy build for an MVP.
2. **Usage meter appeared twice,** under both Billing and Usage Limits. It suggested keeping it only under Usage Limits.
3. **Snippets and text expansion.** It suggested moving it from Attractive to Performance. Support reps send similar replies 50+ times a day, so satisfaction grows with every snippet they save.
4. **Confidence had no definition.** A column nobody reads the same way doesn't help sprint planning. It asked me to define each level: High means build it, Medium means test the assumption first, Low means keep it in the backlog until signal appears.
5. **Parked features looked like cuts.** Stakeholders would read "parked" as "dead". It suggested saying they move up when their goal or ICP becomes active.
6. **The edit rate outcome had nothing driving it.** An edit rate under 15% needs a feature that learns from corrections. It suggested tying the personal dictionary to that outcome.
7. **Language scope in Now.** Many languages in Month 1 is risky and depends on what the speech to text provider supports. Auto detection and whisper mode also need to be checked against Month 1 capacity.

Claude also noted that noise cancellation (Must-Be) usually comes from the speech to text provider rather than a custom build. That changes how we build it, not its priority.

**My call:** I accepted all seven. The encryption call mattered most, because it kept a heavy build out of the MVP without weakening the privacy promise. I limited Now to English, Hindi, French and Spanish with auto detection, and kept translation to 100+ languages in Later. Auto detection and whisper mode stay at Medium confidence. I kept noise cancellation as Must-Be and noted it as a provider choice for the architecture. I also renamed the Agent Mode epic to Command Mode, because it says what the user does: speak a command, and the action happens.

### 2026-12-10 01:30 — Tool: Claude Desktop (Sonnet 5.5)

**Goal:** Turn the outcome map into a Now, Next, Later timeline

**Prompt:** "Now let's turn the outcome map into a timeline using the Now, Next, Later format. Now is Month 1 and holds the MVP: every Must-Be feature, plus the Performance features that drive a Now outcome. Next is Months 2 to 3. Later is Quarter 2 and beyond. Start with Goal 1, because daily usage is the foundation the other goals depend on.

Mark it as a draft. With our team size we may need to adjust the MVP, and Next will change based on what we learn from MVP users. Show me the full timeline, with the feature count for each phase and goal."

**Outcome:** Claude laid out the timeline goal by goal. Now (Month 1) had 38 features: all 20 Must-Be items, 17 Performance features and whisper mode. The Performance features included works in any text field, smart formatting, AI rephrase modes, snippets, Gmail and Slack integration, the sample dictation practice mode, the Pro plan, the usage meter and Apple Sign-In. Next and Later followed the outcomes for each goal. Parked features sat in their own list. It added a header saying the roadmap is a draft, subject to team capacity and MVP feedback.

**My call:** I kept the draft label on purpose. The timeline shows what we want, but I hadn't checked it against the team yet. That was the next step.

### 2026-12-10 02:30 — Tool: Claude Desktop (Sonnet 5.5)

**Goal:** Check that the MVP scope fits the team we have

**Prompt:** "Act as our engineering manager. Imagine you and one or two senior engineers are sitting with me to agree on the scope of work. We have four full stack engineers and one QA. Our goal is to build the MVP in one month and get it in front of real users as soon as possible.

Keep one thing in mind while planning capacity. We are an AI first company. Our engineers use AI tools across the whole development cycle, so boilerplate work like auth, billing and API integrations moves much faster than in a traditional team. Plan with that velocity, not a typical estimate.

Please go through each MVP item and tell me if the scope makes sense. Flag anything that puts the one month goal at risk, explain why, and suggest whether to cut it, simplify it or move it to a later phase."

**Outcome:** Claude assessed the 38 MVP features against about 80 engineer days (4 engineers × 20 days). It flagged six items as scope risks:
1. **Gmail integration.** OAuth, the API and edge cases take about 1.5 weeks for one engineer. "Works in any text field" already covers dictating into Gmail. It suggested cutting it.
2. **Slack integration.** Same reasoning. It suggested cutting it.
3. **Stripe and the Pro plan.** Billing work while we are still validating product market fit. It suggested cutting it.
4. **AI rephrase modes.** It saw them as polish and suggested cutting them.
5. **Apple Sign-In.** Google sign in and email cover almost everyone. It suggested cutting it.
6. **Sample dictation practice mode.** It suggested a simplified "try it now" version instead of a full guided mode.

It also recommended macOS only for Month 1, since both ICPs mostly use Macs at tech companies, and proposed a four week sprint plan.

**My call:** I pushed back on four of the six cuts. Claude judged them on effort alone, but each one is tied to an outcome we need to prove in Month 1.
- **AI rephrase stays.** It is a core differentiator, not polish.
- **Stripe and the Pro plan stay.** Without billing we can't test willingness to pay, and first revenue is one of our goals.
- **Gmail and Slack stay.** They send text straight to where both ICPs work all day. We start the Google and Slack app reviews in week 1, because outside approvals take the longest. If time runs short, Slack ships first and Gmail follows.

I accepted the other calls. Apple Sign-In is parked, since Google sign in covers the MVP, which leaves 37 MVP features. The practice mode ships in a simplified version. Month 1 is macOS only.

### 2026-12-10 03:40 — Tool: Claude Desktop (Sonnet 5.5)

**Goal:** Share the roadmap in the right form for each audience

**Prompt:** "I want two documents from this roadmap. Senior stakeholders are mostly non technical. They need to see what we're trying to achieve and when, so their version shows only outcomes and timelines, with no feature lists. Developers get the detailed roadmap, where every feature is tied to a goal and an outcome. It stays open to stakeholders too, if they want to see what we're building to reach a given outcome.

Please draft the stakeholder slides: a cover, an overview of the four goals across Now, Next and Later, one slide per goal with its outcomes, and a timeline summary."

**Outcome:** Claude drafted a 7 slide deck: a cover, an overview, one slide for each of the four goals with its outcomes in each horizon, and a timeline summary showing all four goals across Now, Next and Later. No feature lists. Each goal has its own color.

**My call:** I kept the slides to outcomes only and linked them at the top of the detailed roadmap. Each audience starts from the document made for them. Stakeholders see the outcomes, and developers plan sprints from the detailed roadmap.

---

## Deliverable 4: System Architecture Diagram

### 2026-12-10 04:26 — Tool: Claude Desktop (Sonnet 5.5)

**Goal:** Create a defensible system architecture diagram that covers the full stack and supports MVP through Later phases

**Prompt:** "Act as our engineering manager, working with one or two principal engineers. Design the system architecture: how the client, services, voice and AI pipelines, data stores and third party dependencies fit together. It can be aspirational, but it must be coherent and defensible. We are building the MVP now, but the architecture must also support the Next and Later items without a rewrite.

Two decisions matter most to me, so base your recommendation on best practice and convention, not on what is easiest. Should speech to text run in the cloud or on the Mac? And where should transcripts live?"

**Outcome:** Claude produced a one page architecture diagram. It shows an Electron, React and TypeScript client for macOS, an API gateway, core services as a modular monolith, external services and a data layer. Solid boxes are MVP and dashed boxes are Next or Later. Strips at the bottom show the voice pipeline (mic to text in under 300ms) and the AI pipeline.
- **Client:** audio engine, input engine (a small native helper for the ⌘⌥ hotkey and text insertion), local processing, an encrypted local store, and the UI with the floating dictation drawer.
- **Core services:** Auth, Voice Pipeline, AI Engine, Snippet Engine, Billing and the Integration Hub (Gmail and Slack at MVP). Command Mode comes in Next. The Sync Service, Summarization and Meeting Notes come Later.
- **External:** Deepgram for speech to text, OpenAI or Anthropic for formatting and rephrase, Stripe, Google sign in, and Zapier later.
- **Data:** PostgreSQL for users, snippets, billing and entitlements, with no transcript text. Redis for sessions and usage counters. S3 for app distribution. A message queue comes Later.

On my two questions, Claude recommended:
1. **Speech to text in the cloud with Deepgram.** Accuracy and streaming latency matter most for customer facing text, with no GPU infrastructure to run. Audio is discarded after transcription and never stored. A local Whisper mode can come Later for privacy sensitive users.
2. **Transcripts stored locally first.** Dictated text goes into other apps, so history is a backup, not the product. Keeping it on the Mac in encrypted SQLite with full text search (key in the macOS Keychain) means text we don't hold can't leak. It shrinks our security scope and needs no search cluster. An opt in, end to end encrypted Sync Service comes Later.

It recorded seven decisions with the reason and an escape hatch for each: a modular monolith, Deepgram over self hosted Whisper, macOS first, search on the Mac, an in process event bus, audio never stored, and transcripts local first.

**My call:** I accepted both recommendations. Support reps paste customer data all day, so privacy has to be by design, not a setting. That's why our privacy copy says "audio is never stored", not "on device": the audio does go to the cloud, and we say so honestly.

---

## Product Definition and Design

### 2026-12-10 23:04 — Tool: Claude Desktop (Sonnet 5.5)

**Goal:** Create a user stories document for all 37 MVP features focused on problems, not solutions

**Prompt:** "Now act as a product manager. Create a file that documents a user story for every MVP feature. Skip the acceptance criteria for now.

The goal of this document is to communicate the problems we are trying to solve, not the features or solutions we are going to build. Designers and engineers should start from the user's problem, so they stay free to find the best solution."

**Outcome:** Created whisperflow-user-stories.md with 37 user stories covering all 4 MVP goals. Format: "As a [persona], I need to [do something], because [real problem]." Organized by goal, not by epic. Each story has an ID (WF-101 through WF-404) for sprint planning reference. The "because" clause carries the weight, describing the actual frustration or risk. Includes a story index table (ID, persona, problem domain, goal) and a "how to use this document" section for engineers, designers, QA, and PM. No acceptance criteria per the request. Stories map 1:1 to the 37 features in the MVP phase of the feature-outcome-map.

### 2026-12-10 23:35 — Tool: Claude Desktop (Sonnet 5.5)

**Goal:** Define a design system that fits the product and its users before designing any screen

**Prompt:** "Before we design any screens, I want a design system. WhisperFlow is a Mac voice app that sits in every text field. You hold a hotkey, speak, and clean text appears wherever you're typing. Our users are support reps and product managers who write all day and switch between many tools. The problems we're solving are slow typing, repetitive messages and broken focus, so the interface should stay out of the way and keep the user's words in focus. Please create a design system that fits this product and these users."

**Outcome:** Claude created a full design system: color tokens for dark and light themes, a type scale, spacing, radius, icon rules, content guidelines and core components. It is a quiet, dark first system with one violet accent (#8b7cf6), plus a light theme. It has one font family (SF Pro, with Inter as a fallback), a fixed spacing and radius scale, and thin 1.5px line icons. It is flat, with no shadows or gradients. Copy is plain and in sentence case. Components: Button, ShortcutKey, Card, ModeCard, ListRow, NavItem, UsageMeter, Badge, TutorialCard and Icon.

**My call:** I made the design system the only source of visual values. Every screen and the prototype must use its tokens, with no invented colors.

### 2026-12-11 00:10 — Tool: Claude Desktop (Sonnet 5.5), Claude Design Canvas

**Goal:** Create visual design mockups for all 37 MVP user stories as interactive artboards on a Claude Design canvas

**Prompt:** "Now, based on these user stories, create the designs in a Claude Design canvas. Create an artboard for each user story, so every problem we documented has a screen that addresses it."

**Outcome:** Built 7 top level artboards, one for each main area: Login, Onboarding, Dictation, Snippets, History, Settings and Billing. Every artboard uses the design system tokens: dark theme, one violet accent, SF Pro type scale, flat cards. Persona: "Sarah K." All screens at 1280x800.

All artboards are linked to each other, and the canvas is published as a Claude Design artifact.

### 2026-12-11 00:40 — Tool: Claude Desktop (Sonnet 5.5), Claude Design Canvas

**Goal:** Expand design coverage after initial review showed only top-level screens

**Prompt:** "These are only the top level designs. I want every possible screen included. For example, Settings has more tabs: audio, shortcuts, privacy, integrations and account. Please do the same for every other screen."

**Outcome:** Expanded from 7 initial artboards to 20 total. Added all settings sub-tabs, snippet create/edit modal, history export dialog, usage warning state, checkout flow, and additional onboarding steps. Each screen maps to specific user story IDs. Full coverage verified against all 37 WF-IDs. The canvas is organized in a 5 row grid.

**Screens created:**
- **Auth & Onboarding (Row 1):** Login, Signup, Onboarding-Step1 (mic permissions), Onboarding (practice dictation), Onboarding-Step3 (quick tour)
- **Dictation States (Row 2):** Dictation-Idle, Main (active recording with waveform, word count, copy/rephrase actions), Dictation-Rephrase (AI tone panel), Usage-Warning (limit warning with modal)
- **Snippets & History (Row 3):** Snippets (management grid), Snippet-Create (create/edit modal), History (search/filter list), History-Export (export dialog with format options)
- **Settings (Row 4):** Settings (audio tab), Settings-Shortcuts, Settings-Privacy, Settings-Integrations, Settings-Account
- **Billing (Row 5):** Billing (plan comparison, usage meter), Checkout (Stripe payment form)


### 2026-12-11 01:10 — Tool: Claude Desktop (Sonnet 5.5)

**Goal:** Turn the user stories and designs into one PRD that fixes the MVP scope before anyone builds

**Prompt:** "We now have the user stories, the design system and the screen designs. Before anyone writes code, I want one PRD that becomes the source of truth for the MVP. An engineer should be able to build from it without asking me questions.

Reviewing the designs, one thing is clear to me. People dictate into other apps, so dictation shouldn't be a destination screen. It should be a drawer that drops from the top of the screen, streams the text, and gets out of the way. Command Mode should use the same drawer, and ⌘⌥ should be the one gesture for both. Home should show the two modes, work apps should live in their own Apps hub, and trial, referral and usage should be clear from the sidebar. Please turn the user stories and designs into a PRD built around these decisions."

**Outcome:** Claude wrote WhisperFlow-PRD.md. It covers the product summary, the problem, goals and non goals, the personas (Priya, Sam, Alex, Maya, Jordan and Riya), product principles, the MVP scope and what is simulated, a 10 step build order, success metrics, the information architecture, a 25 screen inventory, and user stories with acceptance criteria. Two principles anchor it: "One gesture to capture" and "The drawer is the product". The shell is a 260px sidebar with Home, History, Snippets, Apps and Settings. The usage card is the Billing entry, and there is no Dictation module. Three billing features join the MVP here: the 14 day trial, the referral code that adds 30 days, and invoice history. That brings the MVP to 40 features.

**My call:** The PRD is the source of truth. Where a design and the PRD differ, the PRD wins. A full screen Dictation module is an explicit non goal for the MVP. The prototype demos Command Mode, Notion and Teams as simulated previews. They ship for real in Next.

### 2026-12-11 01:40 — Tool: Claude Desktop (Sonnet 5.5)

**Goal:** Create a comprehensive handover document for Claude Code to build the functional prototype from the designs

**Prompt:** "Now give me a project handover for Claude Code to build the prototype. Include the PRD as the source of truth for scope, the design system, the tech stack and every file it needs."

**Outcome:** Created whisperflow-prototype-handover.md with:
- The PRD, as the source of truth for scope, screens and acceptance criteria
- Tech stack table (Next.js 16, TypeScript, Tailwind v4, Radix UI, Lucide, NextAuth, Stripe test mode, Vercel)
- The design system: color tokens for dark and light themes, type scale, spacing, radius and core components
- Shared component specs (AppSidebar 260px, SettingsNav 200px, buttons, inputs)
- Screen inventory table mapping all 20 artboards to user story IDs. Screens without an artboard, like the drawer, Apps and Command Mode, follow the PRD and the design system
- User Story to Screen mapping (all 37 WF-IDs)
- Navigation map showing all screen connections
- What the prototype needs to do (must work / nice to have / not needed)
- 9-step build instructions

---

## Deliverable 5: Functional Prototype

### 2026-12-11 02:33 — Tool: Claude Code (Opus 4.7)

**Goal:** Kick off the functional prototype build in Claude Code, using the handover package from the design phase, and set the key product constraint for the build

**Prompt:** "The specific requirement for this project is … No backend is required for this project. It just has to feel like a desktop app that anyone can run in their local device and has to feel like a real product. I have added a folder called project handover from Claude inside the Whisperflow project folder. Go through the folder."

**Outcome:** Claude Code read the handover folder: the PRD (the source of truth for scope), the prototype handover doc (design tokens, typography, shared components, 20-screen inventory, user story → screen mapping, navigation map, build instructions), the 37 MVP user stories (WF-101 to WF-404), and the 20 `.dc.html` artboards that serve as the visual source of truth. It flagged one conflict to resolve before building: the handover doc specifies Next.js + NextAuth + Stripe + a Vercel deploy, but the new requirement is no backend and a desktop-feeling app anyone can run locally. That changes the stack choice, so it goes to a decision (ADR) before any code is written. Claude offered three options: Electron + React (recommended), Tauri + React, or a local Vite web app. I chose **Electron + React + TypeScript + Vite**, keeping Tailwind v4, Radix and Lucide from the handover, with Vitest for unit and integration tests. It runs as a real macOS-style window with `npm install && npm start` and needs no server. Dropped from the handover: Next.js, NextAuth, real Stripe and the Vercel deploy. Auth and payments become simulated UI flows. Recorded as ADR-002. Kept as-is: the PRD scope, the design system, screen inventory and user story mapping.

### 2026-12-11 02:37 — Tool: Claude Code (Opus 4.7)

**Goal:** Turn the handover and the stack decision into a step-by-step build plan before writing any code

**Prompt:** `/create-plan`, a saved command that asks for a minimal markdown plan with 🟩/🟨/🟥 status tracking per step, an overall progress percentage, critical decisions, and "no extra scope beyond what we discussed."

**Outcome:** Claude Code wrote `.claude/plans/001-functional-prototype.md`, a 10 step plan that follows the PRD's build order:
1. Design tokens, app shell, route skeleton and in-memory store
2. Auth, onboarding and the seed data
3. Home and the sidebar usage card
4. The dictation drawer and Copy
5. Command Mode and History
6. Apps, Snippets and Settings
7. Usage, trial, referral, Billing and Checkout
8. Accessibility and visual audits
9. macOS packaging and the browser preview
10. Test pass and release candidate

Critical decisions it recorded:
- Hash routing, so routes work in Electron's file build and the browser preview.
- Recording is simulated with a scripted transcript that streams into the drawer; rephrase and export are pure functions.
- Vitest unit and integration tests, test-first.
- A macOS hidden-inset title bar at 1280×800, matching the artboards.

Every screen step ends with an integration test for its main flow.

The plan's initial persistence choice (localStorage) was corrected two minutes later — see the next entry.

### 2026-12-11 02:39 — Tool: Claude Code (Opus 4.7)

**Goal:** Correct the data approach in the plan

**Prompt:** "We are going to use dummy data for history, snippets etc."

**Outcome:** I threw out Claude's proposal to save data to `localStorage` across restarts. The plan now uses dummy data in an in-memory store. Changes made during a session show up across screens, and everything resets to the dummy data on restart. The Settings integration test changed from "settings survive a reload" to "a settings change shows up elsewhere in the app."

### 2026-12-11 02:48 — 03:00 — Tool: Claude Code (Opus 4.7)

**Goal:** Build the prototype from the plan

**Prompt:** `/execute-plan`, a saved command: "Now implement precisely as planned, in full", with modular, well-commented code and live status updates in the plan.

**Outcome:** Steps 1–8 built.

Step 1: electron-vite + React + TypeScript, Tailwind v4 design tokens, Radix, Lucide, react-router, the macOS-style 1280×800 window with a hidden-inset title bar, Vitest + React Testing Library, and the Commands section in CLAUDE.md.

Step 2, test-first: 47 unit tests written and watched fail, then the pure logic modules — usage/quota (warning at 85%), snippet validation and expansion, transcript clean-up (fillers, auto-punctuation, spoken commands, spoken lists), 4-tone rephrase with word diff, Markdown/plain/RTF export, history grouping and search, login/signup validation, card validation (Luhn + expiry), hotkey capture. Two test failures were corrected: the list rule wrongly turned "first point comma second point" into a numbered list (lists now need an intro ending in a colon), and one export test expected 9 words where there were 8.

Steps 3–8 in the next session: `data/dummy.ts` seed data and the in-memory `AppStore` (sign-in, snippets, history, usage, trial, referral, plan, settings, shortcuts, apps, account); shared UI from the design system (Button, ShortcutKey, Card, ModeCard, ListRow, NavItem, UsageMeter, Badge, TutorialCard, Icon, AppShell, AppSidebar, SettingsNav, AuthShell); every PRD screen:
- Login, Sign Up with an optional referral code, and three onboarding steps (microphone, practice and a quick tour of the shortcuts).
- Home with the Dictation and Command Mode cards, referral and tutorials.
- The floating drawer, opened by Start dictation or the ⌘⌥ chord: the scripted transcript streams live, with Copy, Pause and Close.
- The Command Mode demo, with History in Dictation and Commands tabs.
- Snippets with create, edit and delete validation.
- Apps: connect Gmail, Slack, Notion and Teams, test drafts that open in the drawer, and coming soon apps.
- Settings (Audio, Shortcuts, Privacy, Account), Billing through the sidebar usage card, Checkout, the 14 day trial and the usage banner.

Four integration test files. Typecheck passes.

### 2026-12-11 07:43 — Tool: Deep Code (Deepseek v4 Flash Pro)

**Goal:** Make every sign in start with onboarding, as it's a prototype

**Prompt:** "Right after signing in, the app shows the usage limit modal. That is the wrong first impression, and it isn't what the PRD says: the usage warning is a thin banner, never a modal. Since this is a prototype, every sign in should take the reviewer through the onboarding flow, so they always see the product the way a new user would."

Outcome:
- Sign in no longer marks the user as onboarded. Google and email sign in both land on the 3 step onboarding, then Home.
- The usage warning is the thin banner from the PRD. No modal greets a fresh sign in, and usage never blocks dictation.
- Verified on the built app over CDP: onboarding first, no modal on sign in. Typecheck and all 54 tests pass.

**My call:** First impressions decide whether a reviewer gets the product. A usage warning before any value is the wrong first moment, so onboarding always comes first in the prototype.

---

### 2026-12-11 10:50 — Tool: Deep Code (Deepseek v4 Flash Pro)

**Goal:** Fix the issues I found by testing the prototype by hand against the PRD, like a first time user

**Prompt:** "I tested the built app by hand against the PRD, end to end, the way a new user would. The automated checks pass, but these issues would hurt a real user or a reviewer. Please fix all of them without changing any flows or features:
1. The app no longer opens as a desktop app. It should be a double clickable app like before.
2. The app seems to close as soon as I press Command plus Option.
3. Add a listener animation below the drawer, so users can see it is listening.
4. The countdown on the top drawer starts while I'm still dictating. It should start only when the dictation is over.
5. The drawer needs a Copy button.
6. Gmail, Notion and Slack use generic icons. Use their real logos, and do the same for every app in the Apps module.
7. The last onboarding step is called "Quick tour", but the PRD calls it "Shortcuts". Rename it. Its button names are also too big and wrap to a second line, so make them fit on one line.
8. Anyone can log in with any credentials. Set up fixed demo credentials for the reviewer and add them to the README.
9. The login and signup fields come prefilled. Keep them empty and use a generic placeholder like johndoe@gmail.com.
10. Rename the demo user to "Farhan Kabir" across the app, and update the referral code to match."

Outcome:
- It now ships as a double clickable macOS app (`WhisperFlow.app`, ad hoc signed) that always opens a window.
- ⌘⌥ no longer hides the main window. The drawer stays on the current Space, and focus returns to the app when it closes.
- An 11 bar listener waveform pulses under the drawer while recording.
- The 5s countdown and auto close wait until the dictation is complete. A visible Copy button writes the full transcript to the clipboard.
- Every app tile uses its real brand mark, with a monogram for Muse.
- The final onboarding step is called **Shortcuts**, and every title and key hint fits on one line.
- Login only accepts the fixed demo credentials, which are documented in the README. The fields start empty, with a `johndoe@gmail.com` placeholder.
- The demo user is **Farhan Kabir**, with referral code **FARHAN-K7Q2**.
- No flows or features changed. Typecheck, 54 tests and the build pass.

**My call:** Automated checks were green, but every one of these issues showed up only when I used the app myself. I tested as a first time user and a reviewer would, and fixed everything in one pass before sharing it.

---

### 2026-12-11 13:55 — Tool: Deep Code (Deepseek v4 Flash Pro)

**Goal:** Make command mode use the same top drawer as dictation

**Prompt:** "When I click Try voice command on Home, it still opens a modal. That isn't consistent with dictation or with the PRD. It should open the same drawer from the notch."

Outcome:
- Root cause: Try voice command set a local `wakeOpen` and rendered `WakeWordDemo` as a centered `Modal`; dictation calls the drawer bridge/overlay.
- Command mode now opens the shared top drawer (`open-command-drawer` → `#/overlay?mode=command`; browser fallback `/overlay?mode=command`). It uses the same card, is 360px tall for the action list, and waits for the user instead of a 5s countdown.
- Removed WakeWordDemo; the drawer panel has Listening → Command mode → result, with Cancel/Done/Close/Esc, and records command history.
- Verified 12/12 over CDP: no modal, main stays Home, command drawer opens, actions and result work, Done closes, history records. Typecheck, 54 tests and build pass.
- The desktop app is repackaged; pushed to main.

---
