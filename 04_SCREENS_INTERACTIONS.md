# 04 — SafeListing Functional Screens & Interaction Contract

**Version:** 1.2 (functional-only) | **Date:** December 2026 (MYT)  
**Purpose:** Lock the **required data, actions, status logic, errors, wording constraints and access rules**; deliberately leave **visual design, layout, navigation styling, typography, colours, iconography and component appearance** to a separate design workstream.  
**Authority:** `SafeListing_Complete_Documentation.md` (especially Sections 04–06 and 10), `01_PRD.md`, and `02_USER_FLOWS.md`.  
**Implementation caveat:** An independently tested local P0 patch exists; integration, deployment and browser/CI checks are not yet established by this documentation.

## A. Non-negotiable interaction and trust rules

1. **Separate two kinds of results:** a signed issuer record's CURRENT/REVOKED/EXPIRED/etc. status and individual ad-claim MATCH/CONTRADICTION/NOT VERIFIED findings. A record status is not a fraud or payment-safety verdict.
2. **Guest checking is free and requires no account.** The renter must be able to enter a reference independently of the listing's original platform or QR link.
3. **Demo authority is synthetic.** All property, issuer, lessor and contact data are fictional and must be disclosed as such. The demo does not check Malaysian legal ownership or real letting authority.
4. **All positive statuses come from real server results**, not client-side simulated colours. A valid signature by itself does not confer real-world owner assurance.
5. **Issuer mutations require server-side privilege checks.** A UI tab, public button or browser-supplied flag is never authorisation. Keys and secrets must not be in the client.
6. **Fresh status is mandatory.** Signature integrity, trusted issuer, validity period, scope, authority fixture and current revocation state must all be checked before returning CURRENT. If a required check is unavailable, fail closed.
7. **The AI/parser is untrusted.** Extraction supplies editable candidate facts with source excerpts when reliably available. Deterministic code compares candidate facts to a current authenticated record. A rules-only parser must not be called AI.
8. **Unverified payment information stays unverified.** A phone or payee suffix match does not establish control of the sender or bank beneficiary. No 'safe to pay', 'scam-free', 'official certified', 'verified legal owner', or proven fraud-reduction claims.
9. **Status changes invalidate apparent reassurance.** Revoked, expired, superseded, suspended, invalid, unknown or unavailable states must not retain or imply a positive CURRENT verification; previous comparison results may be shown only clearly as historical/inconclusive.
10. **Accessibility is functional:** labels, keyboard-operated controls, perceivable focus, programmatic error/status announcements, and readable textual explanations independent of colour.

## B. Minimum functional workspaces

The MVP requires only **two functional workspaces**. They can be rendered as routes, tabs, panels, or equivalent navigation; this document mandates *behaviour*, not a page-layout choice.

| Workspace | Audience | Required capability |
| --- | --- | --- |
| Public tenant verification & comparison | Unauthenticated guest | Enter reference → check current signed record → read issuer scope → provide outside ad text → inspect editable candidate fields → compare individual claims → see unknown-payment warning |
| Protected demo issuer | Server-authorised operator | Inspect synthetic approval fixture → issue a real signed scoped reference → copy public reference → revoke it → receive actual operation statuses |
| HomeLedger Lite | Guest, optional and embedded | Up to three selected fictional facts with provenance, dates, disclosure limits and incompleteness warning; no full upload/document product |

**Out of scope:** mandatory sign-up, rental marketplace, real billing/deposit handling, legal-owner approval automation, live land-registry systems, public deed storage, document-upload management, guardhouse viewing passes.

## S-01 — Guest reference entry

**Entry:** unauthenticated guest arrives on the independently reached SafeListing demo service.

**Required information:** SafeListing identity; visible synthetic/demo disclosure; plain-language description of checking a reference; input labelled `Listing reference`; authentic-domain/QR warning; explicit statement that current legal authority and bank payment are not checked by the prototype.

**Required actions:**
- Input, edit, clear and submit one reference. Blank, malformed or excessive input is rejected or safely handled before costly lookup.
- Optional `Load fictional sample` only if an actual fixture exists. It must be visibly identified as synthetic.
- Submit an API-backed verification request; show pending status; prevent unintended duplicate submit while in progress.
- Show the returned result, or a non-positive unknown/error message. Provide a retry/new lookup path.

**Functional states:**

| State | Expected content/behaviour |
| --- | --- |
| Empty | Ask for reference; no status or 'all clear' result |
| Invalid input | `Enter a valid listing reference.`; keep field editable |
| Loading | `Checking issuer signature and current record status…`; no prior CURRENT implied |
| Unknown | `We couldn't establish this reference. That alone does not prove the listing is fraudulent.` |
| Unavailable | `Current status is unavailable. Do not rely on a previous positive result.` |

No public lookup by owner name, phone directory, or property list is required. Do not expose sensitive property, issuer or identity records through a public result.

## S-02 — Current issuer record and claim scope

**Entry condition:** the server has freshly authenticated a known issuer and JWS, checked the exact scoped version, unexpired status and durable revocation/authority state, and returned a **CURRENT** result.

**Minimum factual fields to expose (fictional, publicly approved data only):**

| Field | Display requirement |
| --- | --- |
| Record status | `CURRENT — demo issuer record` or equally bounded wording |
| Source/assurance | `Issuer authority decision: SIMULATED · fictional test property` |
| Freshness | Actual server checked-at timestamp (not browser-generated freshness claim) |
| Property match | Fictional, intentionally public and sufficiently specific unit descriptor, with exact-unit limitations if withheld |
| Approved representative | `Agent A (fictional)` or current signed value |
| Approved contact | `Contact A (fictional approved listing contact)` or current signed value; not proof of message sender control |
| Monthly rent | Current signed authorised example `RM1,850/month` |
| Scope and expiry | Appropriate approved terms, version, and actual end of validity |
| Payee | `Payment recipient: NOT VERIFIED` unless a separate qualified process actually exists (not in MVP) |
| Limitation | `The signature confirms integrity of the demo issuer statement, not real property title or payment safety.` |

**Required actions:** compare an outside advertisement; start a different reference lookup; optionally copy the public reference. No positive payment authorisation action.

**Safety condition:** before any new comparison, a record's current status must remain authoritative or be rechecked. A stale client cache may not transform a revoked reference into a current one.

## S-03 — Compare outside advertisement (TermsGuard)

**Entry condition:** a freshly CURRENT record from S-02. **Primary fixture:** an external fictional rental message copies the genuine reference but changes rent and contact.

**Required inputs/actions:**
- Accept pasted/typed fictional advertisement or message text. Supply `Load copied-ad example`; a matching example is optional.
- Extract only candidate values for covered fields (at minimum rent and contact), by honest implemented mechanism: rules-only or real model. A real model/OCR integration is optional, not presumed.
- Let the user inspect and correct candidate values; source excerpt or text evidence must be shown when actually available. Ambiguous/absent candidate values must remain NOT VERIFIED.
- Compare candidate values against **explicitly present, currently valid signed fields**, through deterministic code. Display each field's outside value, issuer value (or absence), verdict and explanation.
- Allow user to correct an input and compare again without creating a new issuer record.

**Minimum flagship comparison fixture:**

| Field | Advert claim | Issuer-authorised scope | Required verdict |
| --- | --- | --- | --- |
| Monthly rent | `RM1,700/month` | `RM1,850/month` | **CONTRADICTION** |
| Contact | `Contact B (fictional)` | `Contact A (fictional)` | **CONTRADICTION** |
| Payment recipient | `Account X (fictional/unverified)` | No independently verified beneficiary | **NOT VERIFIED** |

**Per-claim verdict semantics:**
- `MATCH`: a candidate agrees with an explicitly covered signed field after valid documented normalisation; not an overall transaction safety endorsement.
- `CONTRADICTION`: a candidate conflicts with an explicitly covered signed field, showing both values; not proof of criminal intent.
- `NOT VERIFIED` / `NOT COVERED`: no signed value, ambiguous source, insufficient evidence, or reliable comparison impossible. Not equal to zero or approved.

**Mandatory failure cases:**

| Situation | Required behaviour |
| --- | --- |
| Empty text | No comparison result; offer sample or entry |
| Extraction pending | Indicate processing; don't imply model usage if only rules exist |
| Ambiguous rent/contact | Request manual confirmation; NOT VERIFIED, not invented guessed value |
| All explicitly covered fields match | State only that **those fields match**; sender identity/payee still unverified |
| Any contradiction | Show each differing pair and an independent-confirmation warning |
| Bank details present but not separately verified | Always NOT VERIFIED for payee |
| Revoked/expired record during flow | Suppress/mark any current-positive comparison; require fresh reference verification |
| Comparison API unavailable | No fabricated findings or 'all clear' label |

**Parser honesty:** If current implementation uses regular expressions, use wording such as `Extracted using demo text rules`, not `AI analysed your WhatsApp`. Do not follow links or execute instructions embedded in pasted text. Do not present guessed source coordinates or confidence as measured accuracy.

## S-04 — Non-current, invalid and unavailable reference variants

All cases are *non-positive*. They can share UI components, but their semantics must be distinguishable with text. The current-result content from S-02 must not remain as if valid.

| Status | Required message | Consequence |
| --- | --- | --- |
| `REVOKED` | `Authorisation revoked. This reference is no longer current.` | Do not offer newly authorised comparison |
| `EXPIRED` | `Authorisation expired. Request an updated record.` | No current-positive state |
| `SUSPENDED` | `Authorisation under review. Not currently confirmed.` | No current-positive state |
| `SUPERSEDED` | `A new version replaced this record. Do not rely on the older reference.` | No current-positive state |
| `INVALID` | `Record could not be authenticated.` | No current-positive state; no signature integrity assertion |
| `UNKNOWN` | `Reference not established. This alone does not prove fraud.` | No current-positive state |
| `UNAVAILABLE` | `Current verification unavailable. Do not use an earlier positive screenshot as proof.` | Fail closed, allow retry |

**Retry and recovery:** Provide a way to check another reference, retry on service recovery where appropriate, and understand why no affirmative conclusion is possible. Do not automatically claim the advertiser is fraudulent.

## S-05 — Protected demo issuer

**Audience:** server-authorised synthetic operator; no actual landlord or government identity integration.

**Information required:** `Demo Issuer Console`, explicit synthetic/legal-authority disclaimer, a fictional approved/pending fixture, approved scope (unit, Agent A, Contact A, RM1,850, expiry), current record reference if issued, and returned revocation/expiry/status values.

**Operations:**
1. Establish server-authorised operator access through the actual development backend. The design may choose the presentation, but no action may succeed from front-end-only role flags.
2. Show fixed synthetic approval status; an unapproved, pending or expired authority fixture cannot issue.
3. Request `Issue signed reference`; server checks permitted synthetic authority and signs an immutable Ed25519 JWS with the approved unit/agent/contact/rent/scope and time limits.
4. On **server-confirmed success**, present opaque public reference and permissible signed-token metadata (issuer, key ID, version, issued/expires). Never expose private signing key or server admin secret.
5. Allow copy of public reference (not an admin token); surface copy success/error appropriately.
6. Request `Revoke authorisation` with explicit confirmation of targeted version. Only after a confirmed protected server write show revoked state/timestamp.
7. A separate signed-out guest lookup of the same reference must return non-current after revocation.

**Mutation and access states:**

| State | Required response |
| --- | --- |
| No operator access | Deny issuing/revoking; `Access required` or `Access denied` |
| Pending/unapproved authority fixture | `Issuance not permitted` |
| Approved fictional fixture | Issuance available within pre-approved signed scope |
| Issuing | Indicate pending and prevent duplicate unintended writes |
| Issue succeeded | Show returned reference only after server confirmation |
| Issue failed | Report failure; do not fabricate reference |
| Confirmation/cancelled revocation | No state change until explicitly confirmed and server accepts |
| Revoking | Pending state; no optimistic CURRENT-to-REVOKED success claim |
| Revoke succeeded | Actual server-returned `REVOKED` and timestamp |
| Revoke failed/outage | Clear error; leave authoritative state unknown until refresh |

**Privilege constraint:** A simple demo shared secret may be acceptable for a *local single-operator* demonstration, but it is **not production-grade identity and authentication**. Deploying publicly requires a separate safe threat review and appropriate protection against arbitrary issuance/revocation.

## S-06 — Optional HomeLedger Lite

**Priority:** P2, after signed issuance, verification, revocation and copied-ad comparison. Not a required standalone page.

**Function:** expose up to three synthetic public, approved property fact summaries tied to the currently checked fictional unit.

| Provenance type | Example only | Limitation |
| --- | --- | --- |
| Narrow fictional issuer-checked fact | `Demo fixture document checked on [date] for [named fact]` | Not official property documentation |
| Owner-declared | `Fictional owner reports air-conditioner servicing on [date]` | Not independent certification |
| Unknown | `Roof/plumbing history not provided` | No implication that there was no defect |

**Always disclose:** `Selected facts only — not a complete property history or condition certification.` Do not expose actual receipts, personal records, attachments, download links or uploads in the current build. If the property fact feature is omitted, the primary flow remains valid.

## S-07 — Verification explanations and disclosure

Required information must be accessible in the main workflows, not hidden behind a separate help page:

- What this demo has checked: signature and current issuer-record status, plus scope of signed fictional fields.
- What has not been checked: real legal ownership/current letting authority, sender or WhatsApp account control, bank/payee identity, whole-property condition and actual scam prevention outcomes.
- Why a copied correct reference can still accompany fraudulent external text.
- How to independently reach the genuine demo verifier and recheck reference current status.

A separate help view or explanatory disclosure can be provided later, but must not be a required prerequisite for understanding critical warnings.

## C. Developer/QA acceptance matrix

| ID | Test / interaction | Pass condition |
| --- | --- | --- |
| Q-01 | Guest lookup without login | Can check reference and see bounded result |
| Q-02 | Tamper with signed monthly rent | Signature fails, no CURRENT response |
| Q-03 | Unauthorised issuer POST | Server rejects action independently of UI controls |
| Q-04 | Pending issuer fixture tries to issue | Server denies issuance |
| Q-05 | Revoke issued record then guest refresh | Same reference returns non-current status |
| Q-06 | Expiry is reached | Guest result is non-current even without scheduled job |
| Q-07 | Status persistence in actual deployment | Owner and guest sessions see consistent revoked status; single-process-only claim disclosed if applicable |
| Q-08 | Status source outage | Fail closed; no stale CURRENT presentation |
| Q-09 | Synthetic copied advert | RM1,700 and Contact B contradict RM1,850 and Contact A |
| Q-10 | Claim not covered by signed record | NOT VERIFIED, not 'safe' |
| Q-11 | Edited extracted field | Deterministic comparison updates to reflect corrected candidate |
| Q-12 | Ambiguous extracted field | Mark unknown, do not force MATCH/CONTRADICTION |
| Q-13 | Record revoked while comparison pending | No current-positive comparison returned |
| Q-14 | Public result data minimisation | No secret/deed/private identity data |
| Q-15 | Payment warning | No bank recipient marked authenticated by matching rent/contact |
| Q-16 | Functional accessibility | Keyboard input and state announcements usable without colour cues |
| Q-17 | Optional HomeLedger provenance | Owner-declared and unknown facts labelled correctly; incomplete-history warning |
| Q-18 | Honest implementation disclosure | Design-only simulation not called deployed/working; rules-only extraction not claimed to be AI |

**No test should be marked passed until actually executed in the integrated build.** Capture results with the exact build/commit and a reproducible scenario; only actual verified output may be used in the hackathon deck/video.

## D. Explicit design freedom and handoff

**This document does not specify or constrain:** colour palette, typography, page composition, navigation placement, cards versus tables, component radii, grid spacing, icons, photography, animations, illustration approach, light/dark style, or the interaction's visual treatment.

The separate design team can choose any aesthetic and reusable component framework provided the required fields, actions, state distinctions, semantic labels, failure handling, responsive/keyboard usability and trust disclaimers are preserved. Implementation must remain compatible with the existing React/Vite codebase unless a stack migration is separately approved.
