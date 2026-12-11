# WhisperFlow — Feature to Outcome Mapping

This is the bridge between the outcome-based roadmap (what we want to achieve) and the feature backlog (what we're building). Share the roadmap with stakeholders. Use this map with your engineering team.

---

### How to use this document

1. **Stakeholders get the roadmap [slides](https://docs.google.com/presentation/d/1NWKXwTcVjN19VTfgyz-BhgTk4oU-bN3JbjUlz4FX2Wc/edit?usp=sharing).** Outcomes and timelines. No feature lists.  
2. **Engineering gets this map.** They see which features serve which outcome and in what order.  
3. **Sprint planning pulls from "Now" sections first.** Start with Goal 1 (foundation), then layer Goal 2 and 3 features.  
4. **Confidence column tells you where to validate.** High \= build it. Medium \= test the assumption first. Low \= keep it in the backlog until signal appears.  
5. **Parked features aren't dead.** They move up when their goal or ICP becomes active.
6. **Phase names.** Now and Next are Phase 1 in the Customer Profile. Later is Phase 2. Phase 3 is beyond this roadmap.

## NOW — Month 1 (MVP)

### Goal 1: Get to Real Daily Usage

#### Outcome: First value moment — 100 users complete 10+ dictation sessions in first week

The core dictation experience must be good enough that people come back after the first try.

| Feature | Epic | Priority | Confidence |
| :---- | :---- | :---- | :---- |
| Always-on voice activation (global hotkey) | Core Voice | Must-Be | Medium |
| Real-time streaming transcription with live preview | Core Voice | Must-Be | High |
| Noise cancellation / background noise filtering | Core Voice | Must-Be | High |
| Works in any text field system-wide | Core Voice | Performance | High |
| Filler word removal (um, uh, like) | AI Processing | Must-Be | High |
| Auto-punctuation based on pauses and tone | AI Processing | Must-Be | High |
| Spoken punctuation commands | AI Processing | Must-Be | High |
| Post-dictation editing toolbar (copy, redo, rephrase) | Output/Editing | Must-Be | High |
| Manual text correction with inline suggestions | Output/Editing | Must-Be | High |
| AI rephrase modes (formal, casual, concise, friendly) | AI Processing | Performance | High |
| Smart formatting (numbered lists, bullet points) | AI Processing | Performance | High |
| Microphone source selection | Settings | Must-Be | High |
| Hotkey / shortcut customization | Settings | Must-Be | High |

#### Outcome: Activation rate — 60% of signups complete first real dictation within 24 hours

Onboarding and trust must be fast. Every friction point between signup and first dictation kills this number.

| Feature | Epic | Priority | Confidence |
| :---- | :---- | :---- | :---- |
| Microphone permission setup wizard | Onboarding | Must-Be | High |
| Sample dictation practice mode (simplified) | Onboarding | Performance | High |
| Welcome walkthrough / product tour | Onboarding | Performance | Medium |
| Email \+ password signup/login | Auth | Must-Be | High |
| Google OAuth | Auth | Must-Be | High |
| Free tier with usage limits | Billing | Must-Be | High |
| Dictation minute limits (60 min/month Free, 500 Pro) | Usage Limits | Must-Be | High |
| Rate limiting per minute/hour | Usage Limits | Must-Be | High |
| Overage warnings and notifications | Usage Limits | Must-Be | High |
| Audio not stored on servers | Privacy | Must-Be | High |
| Data not used for model training | Privacy | Must-Be | High |
| End-to-end encryption for audio stream | Privacy | Performance | Medium |

**25 features. Mostly Must-Be plus key Performance items. This is the foundation.**

---

### Goal 2: Win Support Reps (ICP 1\)

#### Outcome: Early adopters — 30 support reps at SaaS companies using WhisperFlow daily

Get the first batch of support reps hooked. They type the same responses 50+ times a day. Voice shortcuts change their workflow.

| Feature | Epic | Priority | Confidence |
| :---- | :---- | :---- | :---- |
| Snippets / text expansion (voice shortcuts) | AI Processing | Performance | High |
| Whisper mode for quiet dictation | Core Voice | Attractive | Medium |

#### Outcome: Snippets adoption — 50% of support rep users create at least 5 voice snippets

Snippets are the killer feature. If reps build a library of voice shortcuts, they can't leave.

| Feature | Epic | Priority | Confidence |
| :---- | :---- | :---- | :---- |
| Dictation in English, Hindi, French and Spanish language. | Core Voice | Performance | Medium |
| Auto language detection | Core Voice | Performance | Medium |

**4 features on top of Goal 1 foundation. Snippets is the hook for this ICP.**

---

### Goal 3: Win Product Managers (ICP 2\)

#### Outcome: Early adopters — 30 PMs using WhisperFlow for quick voice capture

PMs bounce between meetings and tools all day. Voice capture into any text field is the entry point. No integrations needed yet.

| Feature | Epic | Priority | Confidence |
| :---- | :---- | :---- | :---- |
| Rich text output (bold, italic, headers by voice) | Output/Editing | Performance | Medium |

#### Outcome: Capture habit — PMs use WhisperFlow for 5+ captures per day across browser and native apps

System-wide dictation plus formatted output works in any app. Gmail and Slack connections send text straight where both ICPs work all day.

| Feature | Epic | Priority | Confidence |
| :---- | :---- | :---- | :---- |
| Export as text, markdown, or formatted doc | Output/Editing | Performance | Medium |
| Gmail integration (compose, reply) | Integrations | Performance | High |
| Slack integration (send message, reply) | Integrations | Performance | High |

**4 features. Voice capture in any app, sent straight to Gmail and Slack.**

---

### Goal 4: Build a Real Business

#### Outcome: First revenue — 50 paying users on Pro plan by end of Month 2

Basic billing infrastructure. Can someone give you money? That's the bar.

| Feature | Epic | Priority | Confidence |
| :---- | :---- | :---- | :---- |
| Stripe integration for payments | Billing | Must-Be | High |
| Pro plan ($12/month or $99/year) | Billing | Performance | High |

#### Outcome: Pricing validated — Test the \$12/month (\$99/year) Pro price, measure conversion from free to paid

Is the price right? The free-to-paid conversion rate tells you.

| Feature | Epic | Priority | Confidence |
| :---- | :---- | :---- | :---- |
| Plan upgrade / downgrade flow | Billing | Performance | High |
| Usage meter / remaining quota display | Billing | Performance | High |
| 14-day free trial, plus 30 days with a referral code (44 days total) | Billing | Performance | High |
| Referral program (personal code and rewards) | Billing | Attractive | Medium |
| Invoice history | Billing | Indifferent | High |

**7 features. Minimum billing infrastructure, plus the trial and referral loop.**

---

**NOW Total: 40 features across 4 goals.**

---

## NEXT — Month 2-3

### Goal 1: Get to Real Daily Usage

#### Outcome: Sticky habit — Weekly active dictation minutes per user up 50% from launch baseline

More reasons to open WhisperFlow. More use cases unlocked. Users dictate more because the product does more.

| Feature | Epic | Priority | Confidence |
| :---- | :---- | :---- | :---- |
| Searchable voice note history | History | Performance | High |
| Saved transcriptions with timestamps | History | Performance | High |
| Transcripts saved locally on device | Privacy | Performance | High |
| Full-text search across all transcriptions | History | Performance | Medium |
| Default language preference | Settings | Performance | Medium |
| Privacy controls (audio storage, data retention) | Settings | Performance | Medium |

#### Outcome: Edit rate — Users manually correct less than 15% of transcriptions

Transcription accuracy improves so users spend less time fixing mistakes. Lower edit rate means higher trust and more usage.

| Feature | Epic | Priority | Confidence |
| :---- | :---- | :---- | :---- |
| Personal dictionary (learns from corrections) | AI Processing | Attractive | High |

**7 features. Mix of Performance and Attractive. Drives retention.**

---

### Goal 2: Win Support Reps (ICP 1\)

#### Outcome: Workflow proof — Active support reps handle 20%+ of daily tickets using voice dictation

Voice becomes part of the ticket workflow, not just a side tool. Reps close tickets faster with WhisperFlow, using snippets and the Gmail and Slack connections.

#### Outcome: Voice escalations — Reps escalate by voice in Slack and Teams

Escalations reach engineering in seconds, without leaving the ticket.

| Feature | Epic | Priority | Confidence |
| :---- | :---- | :---- | :---- |
| Microsoft Teams integration (send message, reply) | Integrations | Performance | High |

**1 feature. Escalations reach engineering in seconds, without leaving the ticket.**

---

### Goal 3: Win Product Managers (ICP 2\)

#### Outcome: Multi-app usage — Active PMs dictate into 3+ apps weekly via dedicated integrations

Dedicated integrations make the experience faster than copy-paste. This is what locks PMs in.

| Feature | Epic | Priority | Confidence |
| :---- | :---- | :---- | :---- |
| Command Mode: voice commands with "Hey WhisperFlow" | Command Mode | Attractive | Medium |

#### Outcome: Notion live — 40% of PM users connect Notion

Notion is where PMs do their real work. This is what they will pay for.

| Feature | Epic | Priority | Confidence |
| :---- | :---- | :---- | :---- |
| Notion integration (create page, append) | Integrations | Attractive | High |

**2 features. Say "Hey WhisperFlow" and the action happens where PMs work.**

---

### Goal 4: Build a Real Business

#### Outcome: Growing MRR — \$3K MRR with less than 8% monthly churn

Revenue growth at this stage comes from product quality (Goals 1-3), not billing features.

| Feature | Epic | Priority | Confidence |
| :---- | :---- | :---- | :---- |
| AI processing toggle (on/off per mode) | Settings | Attractive | Medium |

#### Outcome: Pricing headroom tested — Support Reps show WTP at \$15-25/user, PMs at \$20-30/user

Pro launches at \$12/month. Research says both ICPs would pay more. We test that headroom for a future team plan before changing any price.

No new features. We measure this with existing billing and conversion data.

**1 feature. Revenue is a trailing indicator of product quality at this stage.**

---

**NEXT Total: 11 features across 4 goals.**

---

## LATER — Quarter 2+

### Goal 1: Get to Real Daily Usage

#### Outcome: Default tool — 80% of active users dictate 30+ minutes per week

The product feels personalized. It learned your vocabulary, your style, your workflow. Switching costs are real.

| Feature | Epic | Priority | Confidence |
| :---- | :---- | :---- | :---- |
| Style learning (adapts to writing patterns) | AI Processing | Attractive | Medium |
| Inline voice cursor (edit mid-sentence by voice) | Core Voice | Attractive | Medium |
| Cross-device sync (desktop \+ mobile) | Core Voice | Attractive | Medium |
| Favorites / pinned notes | History | Attractive | Low |
| Tags and folders for organization | History | Attractive | Low |
| Output format preferences (plain text, markdown, rich text) | Settings | Performance | Medium |
| Context-aware spelling | AI Processing | Performance | High |
| Backtracking / mid-sentence corrections | AI Processing | Attractive | Medium |
| Undo / redo with voice commands | Output/Editing | Performance | Medium |

#### Outcome: Retention — Month-over-month retention above 70% for users past Day 30

Trust and reliability features that prevent churn. Users stay because the product works even in edge cases.

| Feature | Epic | Priority | Confidence |
| :---- | :---- | :---- | :---- |
| Offline / local fallback mode | Core Voice | Attractive | Low |
| Usage stats (total words, top apps, trends) | History | Attractive | Low |
| Anonymous diagnostics (optional) | Privacy | Performance | Low |

**12 features. Mostly Attractive. Deepens the habit.**

---

### Goal 2: Win Support Reps (ICP 1\)

#### Outcome: Team spread — Present in 50+ support teams, word-of-mouth driving 40% of new signups

One rep tells another. Teams adopt it together. Growth comes from inside the support floor.

| Feature | Epic | Priority | Confidence |
| :---- | :---- | :---- | :---- |
| Shared snippets (team) | Team/Sharing | Reverse (now) | Medium |
| Shared team dictionary | Team/Sharing | Reverse (now) | Low |
| Team workspaces | Team/Sharing | Reverse (now) | Medium |

#### Outcome: Time saved — Average support rep saves 45+ minutes per day vs keyboard-only

The ROI becomes undeniable. Managers can justify the cost with time savings alone.

| Feature | Epic | Priority | Confidence |
| :---- | :---- | :---- | :---- |
| Translate to 100+ languages on the fly | AI Processing | Attractive | Medium |
| Summarization (voice notes to structured summaries) | AI Processing | Performance | High |
| Summary templates (ticket recap) | AI Processing | Performance | Medium |

#### Outcome: Integration pull — Webhook/Zapier connects to Zendesk, Intercom, or Freshdesk for 100+ users

WhisperFlow plugs into the tools reps already use. No switching between apps.

| Feature | Epic | Priority | Confidence |
| :---- | :---- | :---- | :---- |
| Webhook / Zapier / Make integration | Integrations | Attractive | High |
| AI prompt composition (dictate prompts for AI tools) | AI Processing | Attractive | Medium |

**8 features. The Reverse-tagged team features become necessary here, not at MVP. Summaries and Zapier connect voice to the ticketing tools reps live in.**

---

### Goal 3: Win Product Managers (ICP 2\)

#### Outcome: Meeting notes pull — 500 PMs use WhisperFlow to capture meeting notes and action items weekly

Meeting notes unlocks a whole new use case. PMs who discover this use the product daily.

| Feature | Epic | Priority | Confidence |
| :---- | :---- | :---- | :---- |
| AI meeting notetaker (auto-join meetings) | Meeting Notes | Attractive | High |
| Meeting summary with action items | Meeting Notes | Attractive | High |
| Speaker identification / diarization | Meeting Notes | Attractive | Medium |

#### Outcome: Voice-first PMs — WhisperFlow is the default capture tool in 100+ product teams

WhisperFlow becomes how the team captures and shares decisions. Not just one PM, the whole team.

| Feature | Epic | Priority | Confidence |
| :---- | :---- | :---- | :---- |
| Share meeting notes to Slack / email | Meeting Notes | Attractive | High |
| Share transcription via link | Team/Sharing | Attractive | Medium |
| Collaborative editing on shared notes | Team/Sharing | Attractive | Low |
| Linear integration (create issue, update status) | Integrations | Attractive | Medium |
| Google Calendar (create event, check schedule) | Integrations | Attractive | Medium |
| Google Docs (insert text, create doc) | Integrations | Attractive | Medium |

**9 features. Meeting notes is a whole new use case that unlocks a much bigger PM audience.**

---

### Goal 4: Build a Real Business

#### Outcome: Sustainable growth — \$15K MRR with CAC payback under 3 months

Unit economics work. You can afford to acquire customers.

| Feature | Epic | Priority | Confidence |
| :---- | :---- | :---- | :---- |
| Team workspaces | Team/Sharing | Reverse (now) | Medium |
| Role-based access control (admin, member) | Team/Sharing | Reverse (now) | Medium |

#### Outcome: Expansion revenue — Team plans launched, 20% of revenue from multi-seat accounts

Single-player value proven. Now unlock team revenue.

| Feature | Epic | Priority | Confidence |
| :---- | :---- | :---- | :---- |
| Team usage dashboards | Team/Sharing | Reverse (now) | Medium |
| Command mode session limits (free tier) | Usage Limits | Indifferent | Low |

**4 features. Team plan infrastructure. The "Reverse" priority flips to necessary once single-player value is proven.**

---

**LATER Total: 33 features across 4 goals.**

---

## Features NOT mapped to any goal (parked)

These features don't directly serve the 4 goals or the two MVP ICPs. They're real features but they belong to future ICPs or phases.

| Feature | Epic | Priority | Why parked |
| :---- | :---- | :---- | :---- |
| Syntax awareness (code formatting) | Developer Experience | Attractive | Future ICP: Developers |
| File tagging in IDE workspaces | Developer Experience | Attractive | Future ICP: Developers |
| Developer term recognition | Developer Experience | Attractive | Future ICP: Developers |
| IDE integration (Cursor, VS Code) | Developer Experience | Attractive | Future ICP: Developers |
| MCP server support | Command Mode | Attractive | Future ICP: Developers |
| Context-aware actions (app-aware commands) | Command Mode | Attractive | Needs Command Mode maturity |
| Point-and-ask (screen element) | Command Mode | Attractive | Novel but unproven. R\&D bet |
| Multi-step task chaining | Command Mode | Attractive | Depends on Command Mode foundation |
| Voice reminders and task capture | Command Mode | Attractive | Needs Command Mode foundation |
| Google Drive (find file) | Integrations | Indifferent | Low demand signal |
| Obsidian (create note, append) | Integrations | Attractive | Niche. Community-driven later |
| Messages / WhatsApp | Integrations | Attractive | Crosses work/personal boundary |
| Chrome browser actions | Integrations | Attractive | Broad scope. Needs focus |
| Finder / file system search | Integrations | Attractive | Broad scope. Needs focus |
| Jira (create issue, update status) | Integrations | Attractive | Coming soon in the app. Linear comes first |
| Outlook (compose, reply) | Integrations | Attractive | Coming soon in the app. Gmail covers MVP |
| Claude (send a dictated prompt) | Integrations | Attractive | Coming soon in the app |
| Grok Bot (send a dictated prompt) | Integrations | Attractive | Coming soon in the app |
| Muse (send dictated text) | Integrations | Attractive | Coming soon in the app |
| Apple Sign-In | Auth | Performance | Tier 2\. Google OAuth covers MVP |
| SSO / SAML (enterprise) | Auth | Reverse | Phase 3 enterprise. Listed on the Enterprise card only |
| Magic link login | Auth | Indifferent | OAuth covers it |
| Two-factor authentication | Auth | Indifferent | Adds friction at MVP |
| Hotkey customization during onboarding | Onboarding | Indifferent | Do it later in Settings |
| Integration connection during onboarding | Onboarding | Reverse | Bounces new users |
| Theme (light / dark mode) | Settings | Indifferent | Nobody buys a voice tool for its theme |
| Notification preferences | Settings | Indifferent | Minimal notifications at MVP |
| Enterprise plan (custom pricing) | Billing | Reverse | Phase 3. Shown as a Contact sales card only |
| SOC 2 Type II compliance | Privacy | Indifferent | Phase 3 enterprise |
| Zero data retention option | Privacy | Indifferent | Phase 3 enterprise |

**30 features parked. Not cut. Just not serving the current goals.**

---

## Summary

| Phase | Goal 1: Daily Usage | Goal 2: Support Reps | Goal 3: PMs | Goal 4: Business | Phase Total |
| :---- | :---- | :---- | :---- | :---- | :---- |
| Now | 25 | 4 | 4 | 7 | **40** |
| Next | 7 | 1 | 2 | 1 | **11** |
| Later | 12 | 8 | 9 | 4 | **33** |
| **Goal Total** | **44** | **12** | **16** | **12** | **84** |
| Parked (future ICPs/phases) | — | — | — | — | **30** |
| **Grand total** |  |  |  |  | **114**\* |

\* Team workspaces is counted twice in Later (Goal 2 and Goal 4). That makes 113 unique features, the same as the feature list.


---

## Delivery plan (draft for review)

This is how the team ships the roadmap. The team is 4 full-stack engineers (E1 to E4) and 1 QA. Month 1 has 16 engineer weeks for 40 features. That is tight, so the cut list below matters as much as the plan.

### Who owns what

| Person | Area | Main features |
| :---- | :---- | :---- |
| E1 | Client and capture | Electron app, dictation drawer, global hotkey, insert into any text field, onboarding, settings |
| E2 | Voice and AI | Deepgram streaming, filler removal, punctuation, rephrase, smart formatting, languages |
| E3 | Platform and data | Auth, API gateway, database, snippets, history, export, privacy |
| E4 | Business and apps | Stripe, plans, usage limits, trial, referral, Gmail and Slack, later Notion and Teams |
| QA | Quality | Test plan, automated end to end tests, latency and privacy checks, release sign off |

### Month 1 (Now): week by week

| Week | E1 | E2 | E3 | E4 | QA | Milestone |
| :---- | :---- | :---- | :---- | :---- | :---- | :---- |
| 1 | Electron shell, mic capture, hotkey spike | Deepgram streaming spike, 300 ms latency test | Auth (email and Google), database, API gateway | Stripe account, plans and usage model, start Google and Slack app reviews | Test plan, CI, test Macs | **M1:** Speech shows up live in the drawer (internal) |
| 2 | Drawer, live preview, mic picker, noise suppression, onboarding (mic, practice, tour) | Filler removal, auto punctuation, spoken punctuation | Snippets, local store for settings, "audio never stored" path | Free tier limits, rate limiting, usage warnings, usage meter | End to end tests for onboarding and dictation | **M2:** Core dictation works end to end (internal alpha) |
| 3 | Insert into any text field, editing toolbar, shortcut settings | Rephrase modes, inline correction, smart formatting | Export (text, markdown, rich text), encryption review | Checkout, upgrade and downgrade, invoices, 14 day trial, referral codes | Regression, latency and privacy checks | **M3:** Private beta with 20 support reps and PMs |
| 4 | Packaging, signing, auto update, polish | English, Hindi, French, Spanish, auto detect, whisper mode | Bug fixes, monitoring, backups | Gmail and Slack connectors, billing edge cases | Full regression and release gates | **M4:** Public MVP launch |

### Month 2 to 3 (Next): two week sprints

| Sprint | Weeks | Focus | Owners |
| :---- | :---- | :---- | :---- |
| 1 | 5 to 6 | Command Mode with "Hey WhisperFlow" (wake word, intent parsing) | E1, E2 |
| 1 | 5 to 6 | Notion and Microsoft Teams connectors | E4 |
| 1 | 5 to 6 | Saved transcriptions, history search and full-text search, all stored on the Mac | E3 |
| 2 | 7 to 8 | Personal dictionary | E2 |
| 2 | 7 to 8 | Default language, privacy controls, AI processing toggle | E3, E1 |
| 2 | 7 to 8 | Command Mode actions in Gmail, Slack, Notion and Teams | E4 |
| 3 to 4 | 9 to 12 | Hardening, accuracy work, pricing tests, and discovery for Later (summaries, Zapier) | All |

QA tests each sprint and runs a full regression before every release.

Later (Quarter 2+) is planned at the outcome level only. We plan it in detail once Next is live and we have usage data.

### Dependencies

1. **Speech to text first.** The Deepgram spike in week 1 blocks the live preview and all AI clean up. If we can't reach 300 ms by the end of week 1, we switch provider through the adapter.
2. **Auth and database first.** History, snippets, billing and referral all need them in week 1.
3. **Global hotkey and text insertion.** Electron cannot register a modifier-only global shortcut. We need a small native helper and the macOS Accessibility permission. This is E1's biggest risk.
4. **Outside approvals take time.** Google OAuth verification, Gmail scopes, the Slack app review and Stripe activation can take weeks. We start them in week 1.
5. **Command Mode needs the integration hub.** It builds on the Gmail and Slack connectors from Month 1.
6. **Notion and Teams reuse the same hub.** Each new app is one adapter, with no core changes.

### What we cut under pressure

We cut from the top of this list first.

1. Smart formatting (lists, bullets). We ship clean plain text first.
2. Inline correction suggestions. Copy and redo stay.
3. Extra rephrase modes. We ship one mode first and add the rest in Next.
4. Whisper mode. It moves to Next.
5. Extra languages. We launch in English only and add Hindi, French and Spanish in Next.
6. Gmail connector. Slack ships first and Gmail follows in week 6.
7. Referral program. We keep the 14 day trial and add referral codes in Next.

**Never cut:** global hotkey, live transcript, filler removal and punctuation, insert into any text field, mic onboarding, "audio never stored", Stripe checkout and Free tier limits.
