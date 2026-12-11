# **WhisperFlow — Customer Profiles & Targeting**

## **Go-to-Market Framework**

We're applying Geoffrey Moore's Crossing the Chasm model to phase our targeting. WhisperFlow is a new product in an emerging category (AI voice-to-text \+ actions). We start narrow, dominate a beachhead, then expand.

* **Phase 1 (MVP / Beta):** Innovators and Early Adopters — tech-savvy users at tech companies who already live in tools like Slack, Notion, Jira, and Zendesk. They tolerate rough edges, give quality feedback, and talk about products they like.  
* **Phase 2 (Post-Chasm):** Early Majority — broader knowledge workers at mid-size companies who need proven ROI before adopting.  
* **Phase 3 (Scale):** Late Majority and Laggards — traditional industries and less tech-forward teams. Only viable once the product is mature and the value is undeniable.


**How phases map to the roadmap:** Phase 1 covers Now (Month 1) and Next (Months 2 to 3). Phase 2 is Later (Quarter 2+). Phase 3 is beyond the current roadmap.

**How the PRD personas map to ICPs:** Priya (support rep) is ICP 1. Sam (product manager) is ICP 2. Alex (knowledge worker) stands for the broader Phase 2 market. Maya (security-conscious), Jordan (first-time user) and Riya (growth-minded) describe needs that cut across both ICPs.

---

## **Primary ICPs (Phase 1\)**

### **ICP 1: Customer Support Reps at SaaS / Tech Companies**

**Who they are:** Frontline support agents at B2B SaaS companies (team size 5-50 agents). They use tools like Zendesk, Intercom, Freshdesk, and Slack daily. Typically aged 22-35, comfortable with technology, often working remotely or in hybrid setups.

**Jobs to be done:**

* Respond to customer tickets faster without sacrificing quality  
* Draft replies to common issues without retyping similar responses  
* Escalate issues to engineering or product teams with clear context  
* Log notes and summaries after customer calls  
* Update CRM or ticketing systems with interaction details  
* Compose detailed prompts for AI tools (e.g., drafting a prompt for an AI assistant to generate a customer reply or summarize a thread) faster by speaking than typing

**Why they'd pay:**

* Time saved per ticket is directly measurable. Even 30 seconds saved across 80+ tickets a day is significant.  
* Reduces fatigue from repetitive typing, especially during peak hours  
* Voice capture after calls eliminates the "I'll write it up later" problem where context gets lost  
* The "actions" layer (e.g., "escalate this to engineering with priority high") removes tool-switching friction

**Why they'd churn:**

* Transcription accuracy is too low for customer-facing text. They can't send sloppy replies.  
* Latency is noticeable. If it's slower than just typing, they'll stop.  
* Doesn't integrate with their actual ticketing tool (Zendesk, Intercom, etc.)  
* Privacy concerns. They handle sensitive customer data and need confidence it's not being stored or leaked.  
* Manager doesn't see the value and kills the subscription

**Willingness to pay:** \$15-25/user/month. This is a productivity tool, not a nice-to-have for high-volume teams. The buyer is the support team lead or Head of CX, not the individual rep. We launch Pro below this at \$12/month (\$99/year) to make the first upgrade easy, and test a higher team price later.

---

### **ICP 2: Product Managers at Tech Companies**

**Who they are:** PMs at startups and mid-size tech companies (Series A through Series D). They juggle Slack, Notion, Linear/Jira, Figma, Google Docs, and email daily. Typically aged 26-40. They type constantly but their communication is more varied and context-heavy than support reps.

**Jobs to be done:**

* Quickly capture meeting notes and action items without breaking flow  
* Draft PRDs, specs, and briefs faster by talking through ideas first  
* Send Slack updates to multiple stakeholders without typing each one  
* Log decisions and rationale after discussions before they forget  
* Create tickets and tasks from verbal notes (e.g., "create a Linear issue for the auth bug we discussed")  
* Write detailed prompts for AI tools by voice. PMs increasingly use AI for drafting specs, analyzing data, and brainstorming. Speaking a rich, context-heavy prompt is faster and more natural than typing one out.

**Why they'd pay:**

* PMs are bottlenecked by communication, not thinking. They know what to say but typing it all out across five tools eats their day.  
* Quick capture between back-to-back meetings is a killer use case. Walk out of a meeting, speak for 60 seconds, and the notes plus action items land in Notion.  
* The "actions" layer is a natural fit. PMs already think in terms of "send X to Y" and "create a task for Z."  
* Voice-first drafting lets them get a rough version out fast, then edit. Faster than staring at a blank doc.

**Why they'd churn:**

* Output quality isn't good enough to send without heavy editing. If they're rewriting everything, it's not saving time.  
* Doesn't understand PM-specific vocabulary and tool concepts (sprint, backlog, P0, etc.)  
* Limited integrations. If it can't talk to Notion, Slack, and their project tracker, it's a toy.  
* Context switching. If using WhisperFlow itself takes too many steps, PMs will just type.  
* Free tier of a competitor (like Apple Dictation or built-in Slack voice messages) feels "good enough"

**Willingness to pay:** \$20-30/user/month. The buyer could be the individual PM (expensed) or the Head of Product for team licenses. PMs have more purchasing autonomy than support reps. Pro launches at \$12/month (\$99/year), well within what a PM can expense.

---

## **Secondary ICPs (Phase 2\)**

### **Business Development / Sales Reps**

**Who they are:** SDRs, AEs, and BDRs at tech and SaaS companies. They send 50-100+ emails and LinkedIn messages daily, update CRMs after every call, and live in tools like Salesforce, HubSpot, Outreach, and Gmail.

**Why they come second:** The pain is real but the buying motion is different. Sales teams already have heavy tool stacks and budgets are controlled by RevOps or Sales Ops. Harder to land without a proven track record from Phase 1\.

**Key jobs to be done:**

* Log call notes into CRM without manual entry  
* Draft follow-up emails by voice right after a call  
* Quick capture of prospect details and next steps between meetings

---

### **Content Creators and Writers**

**Who they are:** Journalists, copywriters, bloggers, and content marketers. They think faster than they type and use voice to get rough drafts out.

**Why they come second:** Their use case is more about creation than communication. The "actions across apps" piece is less relevant to them. They mostly need high-quality dictation, which is a narrower feature set. Good expansion market once the core transcription engine is strong.

**Key jobs to be done:**

* Voice-first drafting of articles, scripts, and social posts  
* Capture ideas on the go before they disappear  
* Transcribe interviews and extract key quotes

---

### **Executives and Founders**

**Who they are:** C-suite and founders at startups and SMBs. Always moving, rarely at a desk, need to fire off decisions quickly.

**Why they come second:** They have high willingness to pay but low patience. The product needs to be polished before this group trusts it. They also have assistants (human or AI) that partially solve this problem already.

**Key jobs to be done:**

* Quick capture between meetings: "remind me to follow up with the investor"  
* Draft replies to emails and messages by voice  
* Delegate tasks verbally: "tell Sarah to reschedule the board meeting"

---

## **Explicit Exclusions (Not Targeting)**

### **Consumers / General Public**

**Why not:** The consumer voice assistant market is dominated by Apple, Google, and Amazon. Competing there requires massive scale and distribution we don't have. Consumer willingness to pay for a standalone voice tool is near zero. We'd burn cash chasing a market that doesn't convert.

### **Healthcare Professionals**

**Why not:** Medical dictation has strict compliance requirements (HIPAA in the US, similar regulations elsewhere). The accuracy bar is life-or-death. Specialized players like Nuance/DAX already own this space. Entering healthcare requires dedicated compliance infrastructure, medical vocabulary models, and long sales cycles. Not viable for a startup at our stage.

### **Legal Professionals**

**Why not:** Similar to healthcare. Legal dictation requires domain-specific accuracy, confidentiality guarantees, and integration with legal practice management software. The sales cycle is long, the compliance burden is heavy, and incumbents are entrenched.

### **Enterprise with On-Prem Requirements**

**Why not:** Large enterprises that require on-premise deployment, air-gapped environments, or custom security reviews are not our market yet. The sales cycle is 6-12 months, requires a dedicated sales team, and demands enterprise-grade infrastructure we haven't built. We revisit this in Phase 3 once we have revenue and credibility.

### **Accessibility-First Users**

**Why not now:** People who rely on voice input due to physical disabilities are an important user group, but building for accessibility as a primary use case requires a different level of reliability, error handling, and UX sensitivity. We don't want to serve this group poorly. We will invest in accessibility as the product matures, but it's not our go-to-market wedge.

---

## **ICP Priority Ranking (Summary)**

| Rank | Segment | Phase | Rationale |
| ----- | ----- | ----- | ----- |
| 1 | Customer Support Reps (SaaS/Tech) | Phase 1 | High volume, measurable ROI, repetitive workflows, clear integration targets |
| 2 | Product Managers (Tech) | Phase 1 | Heavy communicators, varied use cases, higher willingness to pay, good feedback loop |
| 3 | BD / Sales Reps | Phase 2 | Strong pain but complex buying motion, needs proven track record first |
| 4 | Content Creators / Writers | Phase 2 | Narrower use case (dictation-heavy), less need for the "actions" layer |
| 5 | Executives / Founders | Phase 2 | High WTP but low patience, needs polished product |
| 6 | Enterprise / Regulated Industries | Phase 3 | Long sales cycles, compliance overhead, requires maturity |

