# SafeListing Specification — Sections 04–06

**Project:** SafeListing — AI-Powered Rental Trust & Property Passport  
**Challenge:** ILMUcode: Jom Bina (December 2026)

## 04. Solution & User Journeys
- **Renter Verification & Compare (`/` and `/verify/:reference`):** Account-free reference lookup, authorised scope display, pasted-ad extraction into editable candidate fields, deterministic comparison (`MATCH`, `CONTRADICTION`, `NOT VERIFIED`), and copyable verification questions.
- **Issuer Workspace (`/issuer`):** Ledger overview (`CURRENT`, `EXPIRED`, `PENDING REVIEW`), lifecycle inspection, draft preparation, and explicit authority review boundaries.

## 05. Technology & Architecture
- **Frontend:** React 19, TypeScript (strict mode), Vite 6, and the Flagship V3 connected static bundle (`SafeListing-Flagship-V3/` mirrored to `public/prototype/`).
- **TermsGuard Logic:** Deterministic numerical rent comparison and normalised contact comparison over extracted candidate claims; any missing or ambiguous input stays `NOT VERIFIED`.
- **Cryptographic Target (Roadmap):** IETF JWS (RFC 7515) / Ed25519 (RFC 8037) with durable multi-instance status checks and fail-closed outage handling.

## 06. Security, Trust & Privacy
- **Integrity ≠ Ownership:** A valid issuer record confirms the issuer's signed scope, not Malaysian land-title ownership.
- **Payment Boundary:** Bank-transfer payees remain `NOT VERIFIED` unless an independent payee check is implemented.
- **Untrusted Input Handling:** Advertisement text is treated strictly as data to prevent prompt injection or UI spoofing.
- **Data Minimisation:** No real NRIC, land deeds, or private tenant PII are exposed in public verification results or stored in the repository.
