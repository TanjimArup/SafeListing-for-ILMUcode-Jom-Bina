# SafeListing — agent handoff

## Current state — December 2026 (Asia/Kuala_Lumpur)
**SafeListing — AI-Powered Rental Trust & Property Passport**. Built for **ILMUcode: Jom Bina** (1–8 December 2026). Canonical repository: https://github.com/TanjimArup/SafeListing-for-ILMUcode-Jom-Bina.

## Existing versus planned
- Implemented: React 19 / Vite overview shell (`src/App.tsx`), Flagship V3 three-page interactive prototype (`SafeListing-Flagship-V3/` mirrored to `public/prototype/`) featuring sample reference lookup (`SL-2026-PJ-1208`), rules-based advertisement claim extraction, deterministic rent/contact comparison, payment limitation disclosure, and illustrative issuer workspace views.
- Preserved: deterministic fictional routing graph and route tests in `src/lib/` alongside `src/legacy/MobilityDemo.tsx` as an isolated legacy engineering reference.
- Roadmap: live cryptographic JWS issuance/revocation backend, live land-registry integration, model-powered screenshot OCR, and HomeLedger Lite provenance records.
- Boundaries: all sample catalogue properties, identities and issuer decisions are synthetic; a signature proves issuer-statement integrity, not legal ownership or bank-payee safety; tenant basic verification stays independently accessible, free and account-free.

## Working protocol
Use Node 22+ and run `npm run check` (typecheck, ESLint, Vitest, production Vite build) after edits.

## Exact next task
Verify live deployment at `https://safelisting-flagship-v3-alpha.vercel.app`, capture the 2-minute demo video and real-user proof screenshot/quote, and submit before 8 December 2026, 12:00 PM MYT.
