# SafeListing — Codex handover

Read `AGENTS.md`, `DESIGN.md`, `README.md`, `docs/DECISIONS.md`, `docs/HANDOFF.md` and `docs/WORKFLOW.md`. Canonical repo: https://github.com/TanjimArup/SafeListing-for-ILMUcode-Jom-Bina.

## Approved direction
**SafeListing — AI-Powered Rental Trust & Property Passport**, built for **ILMUcode: Jom Bina** (1–8 December 2026). Independent, free, account-free rental verification tool for Malaysian university students and renters. Not a marketplace or affiliated with any property developer.

Core pillars:
1. ListingAuth: issuer-reviewed, property-specific rental authorisations with expiry, amendment and revocation.
2. AI TermsGuard: extraction of untrusted ad/screenshot/message claims, then deterministic comparison with currently authorised terms.
3. HomeLedger Lite: selected property facts, provenance labels and controlled disclosure; not complete condition certification.

## Existing implementation
React 19, Vite and strict TypeScript overview shell (`src/App.tsx`), paired with the Flagship V3 interactive three-page prototype (`SafeListing-Flagship-V3/` mirrored to `public/prototype/`) supporting sample reference lookup, local rules-based ad claim extraction, deterministic comparison, and illustrative issuer workspace views. Separate legacy mobility screen in `src/legacy/MobilityDemo.tsx`; fictional graph and route tests under `src/lib/`.

No live land-registry lookup, production cryptographic signing service, or bank-payee verification is connected. Do not present the mobility demo as rental verification features.

## Boundaries and missing evidence
Sample catalogue properties, identities and issuer decisions are synthetic. Current legal letting authority is not verified against a land registry. A signature proves issuer-statement integrity, not ownership; valid records do not establish transaction/bank-payee safety. Rules-based parsing or AI extracts untrusted claims; deterministic logic evaluates them against trusted records. HomeLedger Lite is not complete property-condition certification. Basic tenant verification stays independently accessible, free and account-free.

## Working protocol
Use Node 22, `npm install`, then `npm run check`; verify desktop/phone layouts. Record actual results and limitations.

End sessions with paths, branch/commit/CI, checks, blockers and exact next task in handoff, material AI use in `docs/AI_USAGE.md` and approved decisions in `docs/DECISIONS.md`.
