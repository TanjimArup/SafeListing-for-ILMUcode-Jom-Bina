# SafeListing Specification — Section 10: Delivery & Roadmap

**Project:** SafeListing — AI-Powered Rental Trust & Property Passport  
**Challenge:** ILMUcode: Jom Bina (1–8 December 2026)

## 10.1 Delivered Prototype Scope
- **Root Application (`src/App.tsx`):** Clean overview shell with direct links to the live Vercel deployment and local Flagship V3 prototype, plus isolated legacy mobility reference (`src/legacy/MobilityDemo.tsx`).
- **Flagship V3 Interactive Prototype (`SafeListing-Flagship-V3/` mirrored to `public/prototype/`):**
  - Sample listing verification (`SL-2026-PJ-1208`, Bayu Meranti Residences, Block B, Unit 12-08).
  - Expired sample lifecycle (`SL-2026-PJ-1208-SEP`).
  - Rules-based advertisement parsing + editable candidates + deterministic rent/contact comparison.
  - Illustrative Issuer Workspace with ledger search/filtering, lifecycle inspector, and session-local draft preview.

## 10.2 ILMUcode: Jom Bina Submission Checklist (Due 8 Dec, 12pm)
1. **Live link to working product:** `https://safelisting-flagship-v3-alpha.vercel.app`
2. **GitHub repository:** Updated with clean commits during 1–7 Dec 2026 and passing `npm run check`.
3. **2-minute demo video:** Walkthrough of reference verification, copied-ad contradiction detection, and issuer ledger.
4. **Target user & proof of use:** One-line summary of the student/renter user plus screenshot/quote/photo proof.

## 10.3 Post-Challenge Roadmap
- Persistent backend with Ed25519 JWS signing and multi-instance revocation checks.
- Multilingual OCR / AI-assisted extraction feeding the deterministic comparator.
- Permissioned HomeLedger Lite provenance disclosures.
