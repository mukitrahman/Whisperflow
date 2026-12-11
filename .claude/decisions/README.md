# Architecture Decision Records

ADRs capture *why* a decision was made — not what was built (the code shows that).

## Format

Each ADR is a numbered markdown file: `NNN-short-title.md`

```
# ADR-NNN: Title

**Date:** YYYY-MM-DD
**Status:** Proposed | Accepted | Deprecated | Superseded by ADR-NNN

## Context
What situation or problem forced this decision?

## Decision
What did we decide?

## Consequences
What becomes easier? What becomes harder? What are the trade-offs?
```

## Rules

- **Append-only.** Never edit a past ADR. If a decision changes, write a new ADR and mark the old one `Superseded by ADR-NNN`.
- **Write it at decision time.** An ADR written six months later is a rationalization, not a record.
- **One decision per ADR.** If you find yourself writing "and also…", split it.
