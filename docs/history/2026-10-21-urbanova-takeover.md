# Historical baseline — Initial Engineering Takeover

Archived engineering baseline notes prior to SafeListing's interactive Flagship V3 prototype and ILMUcode: Jom Bina adaptation.

## Initial implementation baseline
- Vite + React 19 + TypeScript frontend (`src/App.tsx` and `src/legacy/MobilityDemo.tsx`).
- Deterministic routing graph and unit tests under `src/lib/`.
- Shared `AGENTS.md` and `DESIGN.md` documentation structure.

## Notes
- The mobility simulator in `src/legacy/MobilityDemo.tsx` is preserved strictly as an isolated legacy engineering reference and is separate from SafeListing's rental-trust workflow.
- Full verification checks run via `npm run check` (`tsc -b`, `eslint`, `vitest`, `vite build`).
