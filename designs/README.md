# Designs

- [`WhisperFlow_design_system/`](./WhisperFlow_design_system/) — the design system the app follows. Start with [`Implementation.md`](./WhisperFlow_design_system/Implementation.md); `tokens.css` / `tokens.json`, the component APIs and the previews are the source of truth. `bundle.css` / `bundle.js` are reference bundles and are not imported by the app.
- [`WhisperFlow_design_system.zip`](./WhisperFlow_design_system.zip) — original archive of the design system.
- [`WhisperFlow_Dashboard.html`](./WhisperFlow_Dashboard.html) — Home page design reference.
- Original design artboards: kept locally in the backup (not in the public repo).

The app maps these tokens into `src/renderer/src/styles.css` (Tailwind `@theme` plus `.wf-*` components). Open any HTML file in a browser to preview it.
