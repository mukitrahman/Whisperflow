# WhisperFlow — MVP User Stories

> **Purpose:** Communicate the problems we're solving, not the features we're building. Each story describes a real frustration or unmet need. The engineering team should read these and understand *why* something matters before looking at the technical spec.
>
> **Format:** `As a [persona], I need to [do something], because [real problem I face today].`
>
> **Scope:** Month 1 MVP only. 35 features across 4 goals.

---

## Goal 1: Get to Real Daily Usage

These stories describe the core dictation experience. If these problems aren't solved, nothing else matters.

### Core Dictation

**WF-101** As a knowledge worker, I need to start dictating instantly from any app without switching windows, because every extra step between thinking and capturing kills my flow. Right now I either type it out or lose the thought.

**WF-102** As a knowledge worker, I need to see my words appear on screen as I speak, because without real-time feedback I don't trust the tool. I need to know it's keeping up with me and I can course-correct mid-sentence.

**WF-103** As someone who works from home or in an open office, I need my dictation tool to handle background noise without mangling my words, because my environment isn't a quiet studio and I shouldn't have to care about that.

**WF-104** As a knowledge worker, I need my dictated text to land directly in whatever text field I'm working in, whether that's Slack, Gmail, Notion, a terminal, or a CRM ticket, because if I have to copy-paste from a separate window, I might as well just type.

### AI Processing

**WF-105** As someone who dictates naturally, I need my filler words (um, uh, like, you know) stripped out automatically, because I talk like a human, not a script. Cleaning up every transcript manually defeats the purpose of voice input.

**WF-106** As a dictator, I need proper punctuation added based on my pauses and tone, because I'm not going to say "period" and "comma" constantly. The output should read like I wrote it, not like a wall of unpunctuated text.

**WF-107** As someone who occasionally needs precise punctuation, I need the ability to say "period," "new paragraph," or "question mark" and have it placed correctly, because sometimes the auto-punctuation guesses wrong and I need direct control.

**WF-108** As a knowledge worker who dictates emails and messages, I need to quickly rephrase my dictated text into a different tone (formal for a client, casual for a teammate), because what I say out loud and what I'd write are different registers. Rewriting the whole thing by hand wastes the time I saved dictating.

**WF-109** As someone who dictates structured content, I need my spoken "first," "second," "third" or "next item" to become actual numbered or bullet lists, because formatting dictated text by hand is tedious and I end up just typing instead.

### Editing and Output

**WF-110** As a dictator, I need a quick way to copy, redo, or rephrase the text I just dictated without reaching for a keyboard, because the moment I have to switch input modes to fix something, the voice workflow breaks down.

**WF-111** As someone whose dictation isn't always perfect, I need to quickly correct specific words inline rather than re-dictating the whole sentence, because one wrong word shouldn't cost me the whole thought.

### Settings and Configuration

**WF-112** As someone with multiple audio devices (headset, webcam mic, AirPods), I need to pick which microphone the tool uses, because the wrong mic means garbled input and I lose trust in the product.

**WF-113** As a power user, I need to set my own hotkey for activation, because the default shortcut might conflict with other tools I use, and muscle memory matters.

### Onboarding

**WF-114** As a first-time user on macOS, I need a clear guide to granting microphone permissions, because macOS buries this in System Settings and if I can't get the mic working in the first 2 minutes, I'm closing the app.

**WF-115** As someone trying a new dictation tool, I need a low-stakes way to practice before using it for real work, because I don't want my first experience to be dictating something important and watching it come out wrong.

**WF-116** As a new user, I need a quick walkthrough that shows me the key interactions (hotkey, dictation, editing) in under 60 seconds, because I don't have time to read docs and I need to know the three things that matter right now.

### Auth

**WF-117** As someone signing up for a new tool, I need to create an account with email/password or Google login, because I don't want to think about signup. If you make me verify my email before I can try dictating, I might not come back.

**WF-118** As someone who uses Google for everything at work, I need to sign in with Google in one click, because typing a new password for yet another SaaS tool is friction I don't need.

### Privacy and Trust

**WF-119** As someone dictating sensitive work content (customer data, internal strategy, HR notes), I need assurance that my audio is never stored on servers, because if my company's security team finds out my voice recordings are sitting on some server, this tool gets banned.

**WF-120** As a privacy-conscious user, I need to know my dictation data isn't being used to train AI models, because I'm not willing to trade my company's proprietary content for a free transcription service.

**WF-121** As someone handling confidential information, I need my audio stream encrypted end-to-end, because unencrypted audio traveling across the internet is a dealbreaker for any security-aware organization.

### Usage Limits and Guardrails

**WF-122** As a free-tier user, I need to know what my limits are and how much I've used, because hitting an unexpected wall mid-workflow makes me angry, not motivated to upgrade. Tell me upfront.

**WF-123** As a free-tier user, I need warnings before I hit my limit, because running out of dictation minutes in the middle of an important email is worse than knowing I'm close and planning accordingly.

**WF-124** As an operator of a service with API costs, I need per-user rate limiting, because one bot or power user hammering the STT pipeline shouldn't degrade the experience for everyone else.

**WF-125** As a free-tier user, I need clear session and minute limits, because I need to understand the value I'm getting for free before I'll consider paying, and fuzzy limits feel like a trap.

---

## Goal 2: Win Support Reps (ICP 1)

These stories describe the specific pain points of customer support reps who type the same things dozens of times a day.

### Voice Shortcuts

**WF-201** As a support rep who types the same troubleshooting steps and greetings 50+ times a day, I need to say a short phrase and have it expand into a full response, because my wrists hurt, my responses get sloppy by hour six, and copy-pasting from a canned response doc is slower than it should be.

### Quiet Dictation

**WF-202** As a support rep in an open-plan office or on a shared floor, I need a quiet dictation mode that works when I'm speaking softly, because I can't be the person loudly talking to their computer. My colleagues are on calls too, and I'll stop using voice if it only works at full volume.

### Multilingual Support

**WF-203** As a support rep serving international customers, I need to dictate in the customer's language, because our support team handles tickets in English, Spanish, Portuguese, and French. Switching between keyboard layouts is slow. Speaking the language I'm responding in is natural.

**WF-204** As a multilingual support rep, I need the tool to detect which language I'm speaking automatically, because I switch between languages mid-shift and stopping to change a setting every time breaks my flow.

---

## Goal 3: Win Product Managers (ICP 2)

These stories describe the pain points of PMs who bounce between meetings, tools, and stakeholders all day.

### Rich Output

**WF-301** As a PM who dictates PRD sections, meeting notes, and Slack updates, I need my dictated text to come out with proper formatting (bold, headers, lists) when I indicate it, because the output needs to be close to sendable. If I have to manually format every dictation into something readable, I saved no time.

### Export Flexibility

**WF-302** As a PM who works across Notion (markdown), Google Docs (rich text), and Slack (plain text), I need to export my dictated content in the right format for where it's going, because reformatting text to match each tool's expectations is exactly the kind of busywork I'm trying to eliminate.

---

## Goal 4: Build a Real Business

These stories describe what it takes to actually charge money and understand if the price is right.

### Payments

**WF-401** As a user who wants to upgrade from the free tier, I need a simple, trusted checkout flow, because if paying feels risky, broken, or confusing, I'll stay on free even if I want Pro. Stripe checkout is the standard I expect.

**WF-402** As a potential paying user, I need to see clear plan options (monthly and annual) with what I get at each tier, because if I can't quickly understand the difference between free and paid, I won't bother upgrading.

### Plan Management

**WF-403** As a paying user, I need to upgrade or downgrade my plan without contacting support, because SaaS tools that make me email someone to change my subscription feel outdated and untrustworthy.

**WF-404** As a user approaching my usage limit, I need to see exactly how much of my quota I've used and what's left, because I make my upgrade decision based on whether I'm actually hitting the ceiling. Without this data, I can't justify the cost.

---

## Story Index

| ID | Persona | Problem Domain | Goal |
|----|---------|---------------|------|
| WF-101 | Knowledge worker | Activation friction | 1 |
| WF-102 | Knowledge worker | Transcription trust | 1 |
| WF-103 | Remote/hybrid worker | Noise interference | 1 |
| WF-104 | Knowledge worker | Copy-paste friction | 1 |
| WF-105 | Dictator | Filler word cleanup | 1 |
| WF-106 | Dictator | Missing punctuation | 1 |
| WF-107 | Dictator | Punctuation control | 1 |
| WF-108 | Knowledge worker | Tone mismatch | 1 |
| WF-109 | Knowledge worker | Manual formatting | 1 |
| WF-110 | Dictator | Input mode switching | 1 |
| WF-111 | Dictator | Correction overhead | 1 |
| WF-112 | Multi-device user | Wrong mic selection | 1 |
| WF-113 | Power user | Hotkey conflicts | 1 |
| WF-114 | New macOS user | Permission setup | 1 |
| WF-115 | New user | First-use anxiety | 1 |
| WF-116 | New user | Discovery friction | 1 |
| WF-117 | New user | Signup friction | 1 |
| WF-118 | Google workspace user | Auth friction | 1 |
| WF-119 | Security-conscious user | Audio storage risk | 1 |
| WF-120 | Privacy-conscious user | Training data risk | 1 |
| WF-121 | Enterprise user | Encryption gap | 1 |
| WF-122 | Free-tier user | Opaque limits | 1 |
| WF-123 | Free-tier user | Unexpected cutoff | 1 |
| WF-124 | Platform operator | Abuse/cost risk | 1 |
| WF-125 | Free-tier user | Unclear value boundary | 1 |
| WF-201 | Support rep | Repetitive typing fatigue | 2 |
| WF-202 | Support rep | Office noise constraint | 2 |
| WF-203 | Multilingual support rep | Language switching | 2 |
| WF-204 | Multilingual support rep | Manual language toggle | 2 |
| WF-301 | Product manager | Unformatted output | 3 |
| WF-302 | Product manager | Cross-tool reformatting | 3 |
| WF-401 | Upgrading user | Payment trust | 4 |
| WF-402 | Potential paying user | Plan confusion | 4 |
| WF-403 | Paying user | Plan change friction | 4 |
| WF-404 | Usage-aware user | Invisible quota | 4 |

---

## How to use this document

1. **Engineers:** Read the "because" clause of each story before writing code. That's the problem. If your implementation doesn't address that specific pain, revisit.
2. **Designers:** Each story implies a user moment. Map these to screens and flows. The persona tells you who you're designing for.
3. **QA:** Each story's "because" clause is the failure condition. If the delivered feature still leaves the user with that problem, it's a bug.
4. **PM (me):** Use story IDs in sprint planning, PRDs, and tickets. When someone asks "why are we building this," point to the story.
