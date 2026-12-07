# Technical Feasibility & Threat Analysis — SafeListing

**Project:** SafeListing — AI-Powered Rental Trust & Property Passport  
**Challenge Context:** ILMUcode: Jom Bina (December 2026)

## 1. Architectural Separation of Trust

SafeListing is designed around three strict trust boundaries:

1. **Issuer Record Integrity (`ListingAuth`):** An issuer statement covers a specific unit, authorised representative, contact channel, monthly rent, and time window (`CURRENT`, `EXPIRED`, `REVOKED`, `PENDING REVIEW`).
2. **Untrusted Claim Parsing + Deterministic Comparison (`AI TermsGuard`):** Any advertisement text pasted from WhatsApp, Facebook, or a portal is treated as untrusted input. Candidate extraction (rules-based parser in the current prototype; optional OCR/LLM extraction in future releases) feeds editable fields, which are compared deterministically against the issuer record.
3. **Explicit Unknowns (`Payment Recipient: NOT VERIFIED`):** Matching rent and contact details never establish bank-account ownership or transaction safety. SafeListing always marks bank-transfer recipients as `NOT VERIFIED` unless an independent payee verification mechanism exists.

## 2. Threat Model Highlights

| Attack Pattern | SafeListing Mitigation |
| --- | --- |
| **Copied reference with altered rent/contact** | Deterministic comparison highlights `CONTRADICTION` side-by-side with exact delta (e.g., RM1,700 vs. RM1,850). |
| **Borrowed screenshot or expired mandate** | Independent lookup on canonical domain checks live status (`EXPIRED` / `REVOKED`) rather than trusting a static image. |
| **Valid listing, swapped bank account** | Explicit `NOT VERIFIED` payee warning prevents false "safe to pay" reassurance. |
| **Prompt injection in ad text** | Pasted text is parsed purely as data; deterministic code evaluates field comparisons. |

## 3. Prototype Implementation Status

- **Root Overview (`src/App.tsx`):** React 19 + TypeScript + Vite launch shell linking to the interactive Flagship V3 prototype and isolated legacy routing reference.
- **Flagship V3 Prototype (`SafeListing-Flagship-V3/` mirrored to `public/prototype/`):** Three connected views (`/`, `/verify/:reference`, `/issuer`) with WebGL2 Grainient visuals, responsive layouts (320px–1440px), sample listing lookup (`SL-2026-PJ-1208`), rules-based ad extraction, deterministic comparison, and illustrative issuer ledger management.
