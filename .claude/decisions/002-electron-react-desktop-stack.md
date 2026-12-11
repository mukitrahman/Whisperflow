# ADR-002: Build the prototype as a local Electron + React desktop app

**Date:** 2026-12-11
**Status:** Accepted

## Context
The design-phase brief (`docs/Detailed-WhisperFlow-PRD.md`) proposed Next.js, NextAuth and Stripe, deployed on Vercel. The prototype requirement has since been narrowed: no backend, and the app must feel like a real desktop product that anyone can run on their own machine. The product itself is macOS-first, and all 20 design artboards are desktop windows (1280×800).

## Decision
Use Electron with React, TypeScript and Vite (via electron-vite). For the UI, keep what the brief chose: Tailwind CSS v4 with the design system tokens, Radix UI primitives and Lucide icons. Unit and integration tests run on Vitest (see ADR-001).

There is no server. All data (user, snippets, history, settings, usage) is mock seed data kept on the device. Auth, Stripe, STT and integrations are simulated in the renderer.

## Consequences
- Easier: it opens as a real native window (hidden-inset title bar, traffic lights, app menu, global shortcut). Anyone with Node can run it with `npm install && npm start`, and it can be packaged as a `.dmg`. There's nothing to deploy or keep running.
- Harder: Electron adds a main/preload/renderer split, and a larger install. Without a server, "real" auth and payments can only be demonstrated as UI flows. The Vercel deploy in the handover doc is dropped.
- Next.js file routing is replaced by client-side routing (react-router, hash/memory history).
