# ADR-001: Work test-first with unit and integration tests

**Date:** 2026-12-11
**Status:** Accepted

## Context
Whisperflow starts as a functional prototype, and its stack isn't chosen yet. Prototypes tend to skip tests and then become hard to change once they turn into the real product.

## Decision
Use unit tests, integration tests and test-driven development from the first line of feature code. The test runner is set up as part of choosing the stack, before any feature work.

## Consequences
- Easier: refactoring as the prototype changes direction; catching regressions early.
- Harder: every feature takes a little longer up front; external services (e.g. transcription APIs) must be stubbed.
