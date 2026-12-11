# Whisperflow — Claude Code Guidance

## Project overview

Whisperflow is a functional prototype. The product scope and tech stack aren't settled yet. Until they are, don't add frameworks, dependencies or app code. Ask first.

## Stack

Local desktop app with no backend (ADR-002): Electron + React + TypeScript + Vite (electron-vite), Tailwind CSS v4, Radix UI, Lucide icons, Vitest for tests. All data is local mock/seed data, and auth, payments, STT and integrations are simulated.

Design source of truth: `designs/WhisperFlow_design_system/` and `docs/Detailed-WhisperFlow-PRD.md`; the original artboards and session handover are kept locally in the backup, not in the public repo.

**Prompt log (required deliverable):** log only the prompts that matter in `docs/promptlog.md`, under "Deliverable 5: Functional Prototype" only, in the Goal / Prompt / Outcome format. Keep an entry when it improves the product, adds a feature, sets a product/architecture decision, or shows strong product judgment. Skip routine continuation, tooling, model-routing and admin prompts. Never edit the earlier sections.

## Commands

```bash
npm install         # once
npm start           # launch the desktop app (electron-vite dev, hot reload)
npm run build       # production bundles into out/
npm run typecheck   # tsc --noEmit
npm test            # all unit + integration tests (Vitest)
npm run test:watch  # tests in watch mode
```

Layout: `src/main` (Electron main), `src/preload` (bridge), `src/renderer/src` (React app: `data/` dummy data, `store/` in-memory store, `lib/` pure logic, `components/`, `screens/`). Tests import renderer code via the `@/` alias.

## Testing

The prototype already carries the tests written during Step 2 and the first integration flows (in `test/unit/` and `test/integration/`). As of 2026-12-11 the user asked to skip new tests on this project to save tokens. Keep the existing tests green; don't add more unless explicitly asked.

- `test/unit/` — pure logic, no network, no I/O.
- `test/integration/` — React flows against the in-memory store. External services (STT, payments, Google) are simulated.
- Don't break or remove existing tests when changing the code they cover.

## Documentation

| Document | Purpose | Update trigger |
|---|---|---|
| `.claude/CLAUDE.md` | Architecture overview for Claude Code | Stack or structure changes |
| `.claude/decisions/NNN-*.md` | WHY decisions were made (ADRs) | A new architectural choice. Append-only: never edit past ADRs |
| `.claude/issues/NNN-*.md` | Captured bugs/features (`/create-issue`) | New idea or bug mid-work |
| `.claude/plans/NNN-*.md` | Implementation plans (`/create-plan`) | Before building a feature |
| `docs/` | Schema, routes, APIs | When those exist and change |
| `CHANGELOG.md` | What changed and when | Each meaningful commit |

Run `/document` after any significant change to keep these in sync.

## Feature workflow (slash commands)

1. `/explore` — understand the codebase and the request; ask questions, don't build.
2. `/create-plan` — write the plan to `.claude/plans/` with status emoji tracking.
3. `/execute-plan` — build it test-first, updating the plan as steps finish.
4. `/review` — code review; `/peer-review` to weigh another model's findings.
5. `/document` — update CHANGELOG and docs.

Also: `/create-issue` to capture an idea fast, `/learning-opportunities` to explain a concept in depth.

## Design prototypes

HTML prototypes live in `designs/` as read-only visual references. They are gitignored and never imported into source code.

## Security & API keys

- **Never ask the user to share or paste API keys.** If a key, token or secret is needed, give the exact command or config steps instead (e.g. `export SOME_API_KEY=your-key`, or put it in `.env.local`).
- Never write secrets into tracked files. `.env*` files are gitignored.

## Branch strategy

- Develop locally on `main` (or a feature branch).
- **Don't push, create remote branches or merge without explicit permission from the user.**
- Never force-push, rebase or amend commits that have been pushed.
