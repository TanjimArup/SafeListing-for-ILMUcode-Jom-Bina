# SafeListing — Prototype Screen & State Inventory

> Authoritative screen tracking matrix derived directly from `01_PRD.md`, `02_USER_FLOWS.md`, and `04_SCREENS_INTERACTIONS.md`.
> **Scope:** Interactive prototype presentation only. Every unimplemented trust-sensitive behaviour is simulated with clearly labelled synthetic data.

---

## Checkpoint 01 — actual coverage, December 2026

**DRAFT / awaiting visual review.** The following table records rendered design simulations only. The detailed inventory below remains the eventual target, not an implementation claim.

| State / capability | Actual checkpoint status |
| --- | --- |
| S-01 empty, invalid input, simulated loading | Built and browser exercised |
| S-01 unknown fixture and sample recovery | Built and browser exercised |
| S-01 unavailable | Not built |
| S-02 synthetic CURRENT, public fields, simulated timestamp, limits | Built and inspected |
| S-03 text rules, editable candidates, contradictory/matching/unknown claims | Built and browser exercised; no AI |
| S-03 message/candidate/reference edit invalidation | Built; stale findings and pending lookup cancellation exercised |
| S-03 server comparison outage / lifecycle change | Not built; no server exists in this artifact |
| S-04 revoked, expired, suspended, superseded, invalid, unavailable | Not built |
| S-05 issuer, access control, issue/copy/revoke | Not built |
| S-06 HomeLedger | Not built |
| S-07 synthetic, signature/ownership, independent navigation, payment disclosures | Built and inspected |

T-01, T-02 and T-03 are represented as design fixtures. T-04–T-06 remain unbuilt. Unit name is deliberately **Sample Residences**, a synthetic property, rather than implying a real property development. Fixed simulated check time: December 2026 MYT; fictional validity: 01–31 December 2026. No actual signature, authority, freshness, revocation or payment verification occurs.

## 1. Workspaces Overview

| Workspace | Purpose | Primary Actor | URL / Route Concept |
| :--- | :--- | :--- | :--- |
| **Workspace 1: Public Tenant Verification & Compare** | Public guest checks reference, reviews issuer scope, pastes outside ad text, and evaluates claims. | Prospective Renter (Logged out, free) | Public root / `/verify` (in-page or routed) |
| **Workspace 2: Protected Demo Issuer Console** | Simulates fictional authority fixture review, issuance of signed Ed25519 JWS, reference copy, and revocation. | Demo Operator (Protected/Guarded) | `/issuer` or guarded console tab |

---

## 2. Screen & State Detailed Inventory

### Workspace 1: Tenant Verification & Compare

#### S-01: Guest Reference Entry
- **Purpose:** Public starting point for checking a listing reference independently.
- **Required Content:** SafeListing branding, prominent synthetic/demo notice, reference input, authentic domain/QR caveat, clear statement that Malaysian legal title and bank recipient are not verified.
- **Required Actions:** Input/edit reference, `Load fictional sample`, submit verification.
- **States to Design & Prototype:**
  - `S-01.EMPTY`: Initial state, prompt for reference, no premature positive indicator.
  - `S-01.INVALID_INPUT`: Format error ("Enter a valid listing reference.").
  - `S-01.LOADING`: Active check ("Checking issuer signature and current record status...").
  - `S-01.UNKNOWN`: Reference not found ("We couldn't establish this reference. That alone does not prove the listing is fraudulent.").
  - `S-01.UNAVAILABLE`: Verification service unreachable ("Current status is unavailable. Do not rely on a previous positive result.").

#### S-02: Current Issuer Record & Claim Scope
- **Purpose:** Renders authenticated, currently valid signed mandate with publicly approved fields.
- **Entry Condition:** Server/simulation confirms freshly `CURRENT` status.
- **Required Fields:**
  - Record Status: `CURRENT — demo issuer record`
  - Assurance Scope: `Issuer authority decision: SIMULATED · fictional test property`
  - Freshness: Timestamp of check
  - Unit Descriptor: Fictional synthetic unit (e.g., Unit 12-08, Bayu Meranti Residences)
  - Approved Representative: `Agent A (fictional)`
  - Approved Contact: `Contact A (fictional approved listing contact)`
  - Monthly Rent: `RM1,850/month`
  - Scope & Expiry: Validity date window and version
  - Payee Notice: `Payment recipient: NOT VERIFIED`
  - Limitation Banner: "The signature confirms integrity of the demo issuer statement, not real property title or payment safety."
- **Required Actions:** Proceed to ad comparison (`Compare outside advertisement`), start new lookup, copy public reference.

#### S-03: Compare Outside Advertisement (AI TermsGuard)
- **Purpose:** Compares external advertisement or message claims against the current signed issuer terms.
- **Primary Fixture (T-02):** Fictional WhatsApp ad claiming RM1,700/mo, Contact B, and payee Account X.
- **Required Actions & Elements:**
  - Pasted/typed text input area + `Load copied-ad example` button.
  - Extracted candidate claims display (rent, contact, payee) with honesty label ("Extracted using demo text rules" or model).
  - Inline editing of candidate claims so user can correct extraction mistakes.
  - Deterministic field-by-field verdict table/cards:
    - Monthly Rent: `RM1,700` vs `RM1,850` ➔ **CONTRADICTION**
    - Contact: `Contact B` vs `Contact A` ➔ **CONTRADICTION**
    - Payment Beneficiary: `Account X` vs `No verified payee` ➔ **NOT VERIFIED**
  - Guidance Notice: "Do not rely on these changed details without independent confirmation."
  - Matching sample test (T-03): Shows **MATCH** for rent/contact, but payment recipient remains **NOT VERIFIED**.

#### S-04: Non-Current Status Variants
- **Purpose:** Explicit, non-affirmative handling when a reference is not currently valid.
- **Variants to Prototype:**
  - `S-04.REVOKED`: "Authorisation revoked. This reference is no longer current." (Blocks positive comparison).
  - `S-04.EXPIRED`: "Authorisation expired. Request an updated record."
  - `S-04.SUSPENDED`: "Authorisation under review. Not currently confirmed."
  - `S-04.SUPERSEDED`: "A new version replaced this record. Do not rely on the older reference."
  - `S-04.INVALID`: "Record could not be authenticated." (Signature mismatch simulation).
  - Retry / new reference lookup actions on all non-current states.

#### S-06: Optional HomeLedger Lite Section
- **Purpose:** Expandable section inside the tenant workspace revealing selected property facts with explicit provenance.
- **Required Three Rows:**
  1. *Demo-issuer-checked fact*: e.g., "Demo fixture document checked on [date] for [fact]" (Disclose: Not official property record).
  2. *Owner-declared fact*: e.g., "Fictional owner reports air-conditioner servicing on [date]" (Disclose: Not certified).
  3. *Unknown / not disclosed fact*: e.g., "Roof/plumbing history not provided" (No false all-clear).
- **Mandatory Caveat:** "Selected facts only — not a complete property history or condition certification."

#### S-07: Contextual Explanations & Trust Disclosures
- **Purpose:** Visible assurance boundaries woven into the workflow (not hidden in a generic footer or buried about page).
- **Content:** What was checked (signature integrity, current status), what was NOT checked (legal title, bank account control, scam-free guarantee), and authentic-domain verification guidance.

---

### Workspace 2: Protected Demo Issuer Console

#### S-05: Demo Issuer Console
- **Purpose:** Simulates the operator's workflow to issue and revoke synthetic listing authorisations.
- **Required Elements:**
  - Operator access control simulation (shows `ACCESS DENIED` if unauthorized).
  - Synthetic approval fixture status (approved fictional mandate vs pending fixture).
  - Approved scope summary: Unit descriptor, Agent A, Contact A, RM1,850/mo, expiry.
  - Primary Action: `Issue signed reference` (displays pending state, then reveals opaque reference).
  - `Copy reference` action (copies only public reference string, surfaces copy feedback).
  - Primary Action: `Revoke authorisation` (prompts for confirmation, sets durable revocation timestamp).
  - State feedback: Confirmed `REVOKED` state; guest lookup in Workspace 1 immediately reflects revocation.

---

## 3. Scenario Fixtures Matrix

| Fixture ID | Reference String | Scenario Description | Expected Outcome |
| :--- | :--- | :--- | :--- |
| **T-01** | `SL-2026-DEMO-01` | Authentic current listing | `CURRENT` status; approved RM1,850 / Contact A; Payee unverified. |
| **T-02** | `SL-2026-DEMO-01` + Ad | Copied ad with altered rent/phone | Rent `CONTRADICTION`, Contact `CONTRADICTION`, Payee `NOT VERIFIED`. |
| **T-03** | `SL-2026-DEMO-01` + Match | Faithful ad matching terms | Rent `MATCH`, Contact `MATCH`, Payee `NOT VERIFIED`. |
| **T-04** | `SL-2026-DEMO-01` (Revoked) | Same reference after revocation | `REVOKED` status; comparison blocked/inconclusive. |
| **T-05** | `SL-2026-EXPIRED-99` | Expired reference | `EXPIRED` status; asks for renewed mandate. |
| **T-06** | `SL-UNAPPROVED` | Pending/unapproved fixture in Issuer | Operator issuance denied ("Issuance not permitted"). |

---

## 4. Design-Only Boundary Checklist

- [x] No backend API routes created.
- [x] No live PostgreSQL/SQLite database migration.
- [x] No live Ed25519 signing keys stored in repository or frontend bundle.
- [x] No real personal identification numbers (NRIC), phone numbers, or bank account details.
- [x] All data explicitly disclosed as `DEMO / SIMULATED`.
- [x] Existing application code (`src/*`) completely isolated and untouched.
