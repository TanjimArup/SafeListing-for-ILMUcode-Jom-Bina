# SafeListing — Complete Documentation

**AI-Powered Rental Trust & Property Passport | Built for ILMUcode: Jom Bina**  
**Last reviewed:** December 2026, Asia/Kuala_Lumpur  
**Version:** 5.0 — ILMUcode: Jom Bina edition  
**Status:** Working interactive frontend prototype and supporting product/security architecture.

---

## Project at a Glance

| Topic | Current Position |
| --- | --- |
| **Problem** | A genuine property or copied listing reference can appear in a misleading external advertisement with changed rent, contact, or payment instructions. |
| **Target User** | University students and everyday renters across Malaysia checking a rental offer before paying a booking deposit; property managers and landlords issuing scoped letting authorisations. |
| **Core Idea** | Independently compare externally advertised claims against a property-specific issuer record and surface contradictions and unverified claims clearly before any money changes hands. |
| **Delivered Application** | Public landing overview (`src/App.tsx`), Flagship V3 interactive application (`/`, `/verify`, `/verify/{reference}`, `/issuer`), sample catalogue lookup (`SL-2026-PJ-1208`), rules-based ad claim extraction with editable candidates, deterministic rent/contact comparison, explicit unverified payment warning, and illustrative issuer ledger/lifecycle views. |
| **Current Boundaries** | Sample catalogue properties, identities, and reviewer decisions are synthetic fixtures. No live land-registry lookup, production cryptographic signing backend, or bank-payee verification is connected. |
| **Production Path** | Accountable issuer governance, authenticated JWS signing and key management, durable multi-instance revocation status, privacy controls, and optional model-powered OCR extraction. |
| **Live Prototype** | [https://safelisting-flagship-v3-alpha.vercel.app/](https://safelisting-flagship-v3-alpha.vercel.app/) |

SafeListing tackles a recurring rental-listing trust gap: students and renters frequently receive property offers through WhatsApp, Facebook Marketplace, or forwarded screenshots without an independent record against which to verify the details. The working prototype lets a visitor open an issuer statement, paste an outside advertisement, inspect and edit the extracted claims, and see a deterministic field-by-field comparison.

The default sample unit is **Bayu Meranti Residences, Block B, Unit 12-08** (reference **`SL-2026-PJ-1208`**). Its authorised record lists **RM1,850/month** and **Nadia Rahman** as representative/contact. The sample copied message advertises **RM1,700/month** and **Daniel Lim**. The verifier returns **Rent: CONTRADICTION**, **Contact: CONTRADICTION**, and **Payment recipient: NOT VERIFIED**. Editing any candidate value immediately invalidates stale findings and re-runs the deterministic comparison.

---

## Current Prototype Capability Matrix

| Capability | Classification | Verified Scope |
| --- | --- | --- |
| **Landing shell & connected navigation** | **IMPLEMENTED** | Root overview + Flagship V3 routes (`/`, `/verify`, `/verify/{reference}`, `/issuer`) across desktop and mobile viewports (320px–1440px). |
| **Reference lookup & issuer statement** | **DEMONSTRATED / SIMULATED** | Exact sample references (`SL-2026-PJ-1208`, `SL-2026-PJ-1208-SEP`) resolve seeded records; unknown references report unavailable live verification. |
| **Sample-message population** | **IMPLEMENTED** | Inserts the Bayu Meranti advertisement message and triggers extraction. |
| **TermsGuard candidate extraction** | **IMPLEMENTED** | Regular-expression rules for `RM` amount, `Contact …`, and `Transfer to …` with full manual override/editing. |
| **Deterministic rent & contact comparison** | **IMPLEMENTED** | Positive numeric rent compared against authorised amount; trimmed, case-insensitive contact name compared against approved contact; missing/invalid values stay `NOT VERIFIED`. |
| **Payment recipient boundary** | **IMPLEMENTED** | Always reports `NOT VERIFIED` unless an independent payee check exists, preventing false "safe to pay" reassurance. |
| **Issuer ledger, details & lifecycle views** | **DEMONSTRATED / SIMULATED** | Interactive ledger filtering, search, lifecycle event inspection, and authority boundary review over seeded records. |
| **Issuer draft workflow** | **PARTIALLY IMPLEMENTED** | Form validation, live card preview, replacement draft preparation, and `sessionStorage` persistence; no remote signing server. |
| **Cryptographic JWS signing & live revocation** | **ROADMAP** | Architecture specified in Sections 05–06; confirmation dialogs honestly report unavailable signing/revocation service in static mode. |
| **Model-powered OCR & HomeLedger Lite** | **ROADMAP** | Future extensions beyond rules-based text parsing and deterministic comparison. |

---

## 01. Project Definition

**Project Name:** SafeListing  
**Subtitle:** AI-Powered Rental Trust & Property Passport  
**Challenge:** ILMUcode: Jom Bina (One-Week Student Build Challenge · Malaysia, 1–8 December 2026)

SafeListing is built on three focused pillars:
1. **ListingAuth** — Property-specific, time-bounded rental authorisations with explicit lifecycle states (`CURRENT`, `EXPIRED`, `REVOKED`, `PENDING REVIEW`) and versioned records.
2. **AI TermsGuard** — Untrusted claim extraction from pasted advertisements or forwarded chat messages, evaluated deterministically against the authorised issuer record.
3. **HomeLedger Lite** — Roadmap for provenance-labelled, consent-controlled property facts without exposing sensitive personal documents or claiming full structural condition certification.

### Non-Negotiable Trust Boundaries
- **Account-free and free for renters:** Prospective tenants never need an account or paid subscription to verify a listing reference.
- **Integrity ≠ legal title:** A valid issuer record confirms what the issuer stated; it does not verify Malaysian land-title ownership by itself.
- **Matching claims ≠ safe payment:** Even when rent and contact match, a bank-transfer recipient remains `NOT VERIFIED` without an independent payee verification step.
- **Untrusted input isolation:** External ad text is parsed strictly as untrusted data; deterministic code performs the comparison.

---

## 02. Problem & Market Evidence

Prospective renters—especially university students relocating to off-campus accommodation—commonly encounter listings on social media and messaging apps where photos or genuine listing references are copied while rent, contact numbers, and deposit instructions are altered.

### Documented Malaysian Evidence
- **Rental fraud cases:** In a 12 January 2026 interview reported by *The Star*, Bukit Aman's Commercial Crime Investigation Department (CCID) director cited police figures of **184 rental fraud cases in 2023**, **307 in 2024**, and **922 in 2025**, with reported losses rising from **RM396,246.55 (2023)** to **RM835,367.71 (2024)** and approximately **RM2.5 million (2025)** [S1]. Common tactics included identity impersonation, suspiciously cheap rent, messaging-app contact, and urgency to pay advance deposits before viewing.
- **Property-agent impersonation (separate category):** A 19 January 2026 Royal Malaysia Police (PDRM) scam alert reported **10 cases (RM240,287) in 2023**, **18 cases (RM1.14 million) in 2024**, and **24 cases (RM5.1 million) in 2025**, noting Facebook Marketplace as a frequent channel [S2]. (These two reported categories should not be summed together.)
- **Scale of renting in Malaysia:** The Department of Statistics Malaysia (DOSM, *Basic Amenities Survey Report Malaysia, 2024*) reported that **19.7% of Malaysian citizen households** occupied rented living quarters nationally in 2024, rising to **23.1% in urban areas** [S3].
- **Limits of agent-only checks:** Guidance from PropertyGuru Malaysia recommends verifying estate agents via LPPEH [S4]. While essential, knowing a real estate negotiator is licensed does **not** prove they hold current owner authorisation for a specific unit at an exact advertised monthly rent.

### Sources
- **[S1]** *The Star*, 12 Jan 2026, "Rental fraud spikes 400% amid rise in identity theft." <https://www.thestar.com.my/news/nation/2026/01/12/rental-fraud-spikes-400-amid-rise-in-identity-theft>
- **[S2]** Royal Malaysia Police (PDRM), 19 Jan 2026, "Scam alert: A market for property scams." <https://www.rmp.gov.my/news-detail/2026/01/19/besmartstayalert-letsfightscammertogether-keratan-akhbar-pilihan-scam-alert-a-market-for-property-scams>
- **[S3]** Department of Statistics Malaysia, *Basic Amenities Survey Report Malaysia, 2024*. <https://www.dosm.gov.my/portal-main/release-content/basic-amenities-survey-report-malaysia-2024>
- **[S4]** PropertyGuru Malaysia, "Advisory: Precautionary Tips for Renting or Buying Property." <https://www.propertyguru.com.my/property-guides/advisory-precautionary-tips-for-renting-or-buying-property-75964>

---

## 03. Existing Solutions, Competitive Landscape & Differentiation

SafeListing complements existing Malaysian property ecosystems rather than replacing marketplaces:

| Capability | PropertyGuru Malaysia | SPEEDHOME Malaysia | Digital Property Passports (e.g., HomeLynx) | SafeListing |
| --- | --- | --- | --- | --- |
| **Verified agent identity** | Published (`Verified Agent` eKYC + LPPEH) [C1] | Not central in reviewed pages | Not central | Complementary to LPPEH checks |
| **Developer-confirmed listings** | Published (`Official Listings Badge`) [C2] | Verified landlord/listing records [C3] | Not central | Unit-specific issuer authorisation |
| **In-platform vs. cross-channel verification** | In-portal check [C1][C2] | Controlled in-app tenancy flow [C3][C4] | Owner-controlled document sharing [C5][C6] | Portable verification for ads found anywhere (WhatsApp, Facebook, portals) |
| **Ad claim extraction & deterministic diff** | Not established in reviewed public pages | Not established in reviewed public pages | Not central | **Core TermsGuard workflow** |
| **Explicit unverified payee warning** | Payment safety tips [S4] | Platform-managed escrow/flow [C3][C4] | N/A | **Mandatory `NOT VERIFIED` boundary** |

### References
- **[C1]** PropertyGuru Verified Agents: <https://www.propertyguru.com.my/property-guides/introducing-verified-agents-76540>
- **[C2]** PropertyGuru Official Listings Badge: <https://www.propertyguru.com.my/property-guides/introducing-official-listing-badge-77465>
- **[C3]** SPEEDHOME Tenant Product Page: <https://speedhome.com/more/tenant>
- **[C4]** SPEEDHOME Legitimacy & Security Guidance: <https://speedhome.com/blog/is-speedhome-legit/>
- **[C5]** Tradelynx HomeLynx Passport: <https://www.tradelynx.co.uk/homelynx-passport>
- **[C6]** Property Passport UK: <https://www.propertypassport.uk/for-owners>
- **[C7]** W3C Verifiable Credentials Data Model v2.0: <https://www.w3.org/TR/vc-data-model-2.0/>

---

## 04. Solution & User Journeys

1. **Tenant Reference Check (`/` -> `/verify/:reference`):** A student or renter navigates directly to SafeListing (without needing an account), enters a listing reference (e.g., `SL-2026-PJ-1208`), and views the authorised unit, approved monthly rent, approved contact, validity window, and status (`CURRENT` or `EXPIRED`).
2. **TermsGuard Claim Comparison:** The renter pastes the WhatsApp or social media ad message (or loads the sample ad). Rules-based extraction parses candidate `Monthly rent`, `Contact`, and `Payment recipient` into editable fields. Clicking `Compare with record` runs deterministic comparison and outputs per-field verdicts (`MATCH`, `CONTRADICTION`, `NOT VERIFIED`) plus copyable clarification questions.
3. **Issuer Authority Workspace (`/issuer`):** Property managers inspect the authorisation ledger (`CURRENT`, `EXPIRED`, `PENDING REVIEW`), examine record lifecycle events, draft replacement terms in-session, and inspect strict role/authority boundaries.

---

## 05. Technology & Architecture

- **Root Shell:** React 19, TypeScript (`strict`), Vite 6, Lucide React icons, Vitest unit tests, ESLint 9.
- **Flagship V3 Application (`SafeListing-Flagship-V3/` -> `public/prototype/`):** Static connected multi-view bundle with clean client-side history/hash router (`router.js`), WebGL2 Grainient background shader (`grainient.js`), GSAP scroll-driven walkthrough timeline, and self-hosted Plus Jakarta Sans (`OFL.txt`).
- **Legacy Reference (`src/legacy/MobilityDemo.tsx` & `src/lib/routing.ts`):** Isolated deterministic graph-routing demo retained solely as an engineering reference.
- **Production Crypto Standards (Roadmap):** Designed around IETF JWS (RFC 7515) and EdDSA / Ed25519 (RFC 8037) with durable multi-instance status/revocation lookup.

---

## 06. Security, Trust & Privacy

- **Fail-Closed Verification:** Unknown references or unavailable status checks never display a reassuring green state.
- **Prompt-Injection Defence:** Pasted advertisements are treated purely as untrusted text strings; no pasted instruction can alter issuer authority or comparison rules.
- **Data Minimisation:** Public verification surfaces only authorised listing scope (unit descriptor, approved representative/contact, rent, validity)—never owner NRIC, land title deeds, or private tenant data.
- **Accessibility & Responsive Design:** Verified across 320px, 390px, 768px, 1024px, 1280px, and 1440px viewports with keyboard navigation, visible focus states, and `prefers-reduced-motion` support.

---

## 07. Ecosystem Integration & Strategic Fit

Rather than competing as another rental listing portal, SafeListing is designed as an **independent cross-channel verification layer** that fits naturally alongside:
- **University Student Housing Offices & Campus Accommodation Groups:** Helping students verify off-campus condo/room ads shared in Telegram, WhatsApp, and Facebook groups before paying booking deposits.
- **Property Managers & JMB/MC Operators:** Issuing scoped, time-bounded letting authorisations for units under management and revoking stale mandates promptly.
- **Property Marketplaces & Portals:** Complementing existing agent-licensing checks (LPPEH) with portable, listing-specific term verification when ads are forwarded off-platform.

---

## 08. Impact & Evaluation Criteria

Intended evaluation proxies for real-world testing with student renters and property operators:
- **User comprehension:** Whether testers accurately distinguish between matched listing terms (`MATCH`), changed terms (`CONTRADICTION`), and unchecked bank accounts (`NOT VERIFIED`).
- **Time-to-verify:** Median time for a renter to check a reference and compare an external message (target under 60 seconds, account-free).
- **Adversarial resilience:** Zero false-positive `CURRENT` states on expired, revoked, or unknown references.

---

## 09. Sustainability & Operating Model

- **Always-Free Renter Verification:** Basic public listing checks and TermsGuard comparisons remain 100% free and account-free so cost never blocks tenant safety.
- **Future B2B / Portfolio Tooling (Hypothesis):** Property management firms and agencies managing larger portfolios could pay for multi-user issuer administration and API integrations, strictly separated from verification outcomes (no paid green badges or pay-to-pass overrides).

---

## 10. Delivery Plan & ILMUcode: Jom Bina Submission

**Challenge Timeline (2026–2027):**
- **1–7 Dec 2026:** Build week — shipping the updated, clean SafeListing experience with active commits.
- **8 Dec 2026, 12:00 PM MYT:** Submissions due (live product link, GitHub repo, 2-minute demo video, one-line target user summary + real-user proof).
- **9–14 Dec 2026:** Judging; **15 Dec:** Top 10 announced; **Jan 2027:** Finals day.

### Verification Status
- `npm run check` verifies TypeScript compilation, ESLint rules, Vitest unit tests (`src/App.test.ts`, `src/lib/routing.test.ts`), and Vite production build.
- Flagship V3 bundle compiles cleanly via `SafeListing-Flagship-V3/build.mjs` and is mirrored to `public/prototype/`.
