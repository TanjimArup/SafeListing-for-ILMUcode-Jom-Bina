# SafeListing Specification — Sections 01–03

**Project:** SafeListing — AI-Powered Rental Trust & Property Passport  
**Challenge:** ILMUcode: Jom Bina (December 2026)

## 01. Product Definition
SafeListing is an independent, free, account-free rental-listing verifier and property passport prototype built for university students and everyday renters across Malaysia. It consists of three pillars:
- **ListingAuth:** Property-specific, time-bounded rental authorisations with explicit lifecycle states (`CURRENT`, `EXPIRED`, `REVOKED`, `PENDING REVIEW`).
- **AI TermsGuard:** Rules-based (and future model-assisted) extraction of untrusted advertisement claims paired with deterministic field-by-field comparison against the authorised record.
- **HomeLedger Lite:** Roadmap for selective, provenance-labelled property facts without claiming full structural condition certification.

## 02. Problem & Market Evidence
Online rental fraud frequently copies genuine property details or listing references while altering rent, contact numbers, and deposit instructions.
- *The Star* (12 Jan 2026, citing Bukit Aman CCID): 184 rental fraud cases in 2023, 307 in 2024, and 922 in 2025 (~RM2.5 million losses in 2025) [S1].
- PDRM (19 Jan 2026): separate category of property-agent impersonation scams (24 cases, RM5.1 million losses in 2025), frequently via Facebook Marketplace [S2].
- DOSM (*Basic Amenities Survey Report Malaysia, 2024*): 19.7% of citizen households rent nationally; 23.1% in urban areas [S3].
- PropertyGuru advisory: recommends LPPEH checks for agent registration [S4]. SafeListing complements LPPEH by checking *unit-specific* authorised terms across external messages.

## 03. Competitive Landscape & Differentiation
Existing platforms such as PropertyGuru (`Verified Agent`, `Official Listings Badge`) and SPEEDHOME (`verified landlords`, managed in-app tenancy) provide valuable in-portal trust. Digital property passports (e.g., HomeLynx) and W3C Verifiable Credentials v2.0 establish prior art for provenance and cryptographic records. SafeListing focuses specifically on **portable, cross-channel verification** for advertisements encountered outside managed portals (WhatsApp, Telegram, Facebook Marketplace), with deterministic diffing and explicit `NOT VERIFIED` payment boundaries.
