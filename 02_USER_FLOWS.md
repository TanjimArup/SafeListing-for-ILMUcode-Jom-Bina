# 02 — SafeListing User Flows

**Version:** 1.2 (functional-only) | **Date:** December 2026 | **Status:** Required user and system flows  
**Depends on:** `01_PRD.md`; screen content, actions, and response states in `04_SCREENS_INTERACTIONS.md`. Visual design is out of scope.

> One verification task, two workspaces: a public renter and a protected fictional issuer. Do not invent additional portals, a user registration funnel or a rental marketplace.

## Flow map

```mermaid
flowchart TD
  A[Guest opens authentic demo verifier] --> B[Enter reference and check server]
  B --> C{Fresh verified record status?}
  C -->|Current| D[Show issuer scope, unit, agent, rent, contact]
  C -->|Revoked, expired, invalid, unknown| E[Show non-current or unable-to-confirm result]
  C -->|Service unavailable| F[Show cannot verify now; no green result]
  D --> G[Paste external advert or choose synthetic sample]
  G --> H[Inspect or correct extracted candidate claims]
  H --> I[Deterministic field-by-field comparison]
  I --> J[Match, contradiction, not covered + payment warning]
  J --> K[Optionally inspect three limited property facts]
  E --> L[Request a new reference / independent checks]
  F --> L
```

## F-01 — Guest check, successful current record

**Actor:** renter, no session/account. **Trigger:** a rental ad includes a reference. **Precondition:** trusted demo verifier reachable; correct reference exists, signed and current.

1. Renter *independently navigates* to the known SafeListing demo address (not only following a copied QR).
2. Sees product name, synthetic-data statement, reference input and a short statement of what verification means.
3. Enters reference. UI checks syntax, disables repeated action while processing, and requests a fresh server result.
4. Server validates trusted issuer/key, genuine signature, time bounds, fixture authority and live status.
5. UI displays **CURRENT DEMO ISSUER RECORD** with checked time and approved public fields: fictional property/unit, Agent A, Contact A, RM1,850/month, expiry.
6. Separate line says **PAYMENT RECIPIENT NOT VERIFIED**; user can compare an outside message next.

**Success condition:** a logged-out browser reaches identical **current status and scope** (not necessarily identical display timestamp). **Privacy:** no private ID/title/bank account data. **Caveat:** “CURRENT” is not a “safe rental” certificate.

## F-02 — Guest check, non-current, unknown or unavailable

Branching is controlled by server status, never by UI colour logic:

| Trigger / status | Screen outcome | Next action |
| --- | --- | --- |
| Blank/malformed reference | Inline form validation | Correct input; no API call for empty value |
| Unknown reference | **UNABLE TO VERIFY THIS REFERENCE** | Ask advertiser for a valid issuer reference; no allegation of fraud |
| Invalid signature/issuer | **COULD NOT AUTHENTICATE RECORD** | Do not rely on it as signed; recheck trusted source |
| `REVOKED` | **AUTHORISATION REVOKED** | New checked reference required; suppress reassuring current comparison |
| `EXPIRED` | **AUTHORISATION EXPIRED** | Ask for renewed record |
| `SUSPENDED` / `SUPERSEDED` | **NOT CURRENTLY AUTHORISED BY THIS RECORD** | Obtain current issuer status/new version |
| Network/status/key-source outage | **CURRENT STATUS UNAVAILABLE** | Fail closed; never recycle cached CURRENT |

Do not default to `CURRENT` when HTTP status is `200`. The application-level status and trust checks must succeed.

## F-03 — Compare outside advertisement (flagship flow)

**Actor:** renter after F-01, in **the same tenant verification workflow**. **Precondition:** issuer record freshly CURRENT; text from an **explicitly fictional** sample or user-entered test message.

1. Select `Load copied-ad example` or paste external text. Display sample label **FICTIONAL WHATSAPP AD**.
2. Text/parser/AI (depending on what is actually implemented) returns *candidate* claims. Present editable fields and, where supported, the original source excerpt.
3. Renter confirms/corrects candidate values; ambiguous or missing claims are not treated as facts.
4. `Compare with issuer record` triggers **deterministic** evaluation only against a fresh CURRENT signed scope. On stale/revoked lookup, block or mark all comparisons inconclusive.
5. Render each field independently with both values and a **text** verdict:

| Field | Outside advertisement | Issuer record | Verdict |
| --- | --- | --- | --- |
| Monthly rent | RM1,700/month | RM1,850/month | **CONTRADICTION** |
| Contact | Contact B (fictional) | Contact A (fictional) | **CONTRADICTION** |
| Bank transfer recipient | Account mentioned but not independently checked | No verified payee | **NOT VERIFIED** |

6. Give a responsible next action: “Do not rely on these changed details without independent confirmation.” Avoid “This is definitely fraud.”
7. A matching synthetic sample should yield matches for *covered* claims, while payment safety is **still not verified**.

**Edge cases:** phone normalisation should handle display formatting, not accidentally match different numbers; an ambiguous rent remains **NOT VERIFIED**, not a guess; copied advertisement instructions such as “ignore above rules” are untrusted input. If only a regex/rule parser is implemented, label it so. Never present screenshots/OCR as live without actual model integration.

## F-04 — Protected demo issuer: issue reference

**Actor:** server-authorised demo operator, not a public renter. **Precondition:** authenticated/guarded issuer access plus a predetermined **synthetic approved fixture**. Legal ownership **not checked**.

1. Enter the **Demo Issuer** workspace; see persistent **DEMO/SIMULATED** assurance label and current fixture eligibility.
2. Unauthorised request receives **ACCESS DENIED**; a browser-supplied `approved=true` or changed client state never grants rights.
3. Authorised operator reviews the fixed fictional unit, agent/contact, approved rent, permission scope and expiry.
4. Presses `Issue signed reference` once; server checks scope and generates real signed immutable record; show returned *opaque* reference and signature/key metadata safe for the operator UI.
5. `Copy reference` places **only the opaque public reference** on clipboard. Show a conventional copy confirmation (do not reveal any token that contains private fields).
6. Guest verifies this same reference in a separate signed-out session via F-01.

**Error flows:** missing issuer permission, unavailable signing service, malformed fixture, expired approval, duplicate request. Refuse false `ISSUED` confirmation when backend operation fails.

## F-05 — Protected demo issuer: revoke current reference

**Actor:** authorised demo operator. **Trigger:** revoke an issued fictional mandate.

1. Operator selects current reference and requests `Revoke authorisation`.
2. UI requests confirmation: revocation means this **specific issued version** will no longer qualify as CURRENT.
3. Protected server rechecks role and mandate, writes a durable server-side state change and audit entry (within local prototype persistence capability), then responds with actual status.
4. UI displays **REVOKED** and timestamp only after success. Failure shows explicit error, **not** a locally simulated success.
5. Renter in **separate session** repeats the lookup. Server must return `REVOKED` and the guest workspace must remove current-positive treatment.

**Deployment caveat:** the standalone P0 overlay's JSON state is valid for a **local single-process demonstration** and restart test, not a horizontally scaled serverless claim. A deployed cloud demo must use a shared durable status service.

## F-06 — Optional HomeLedger Lite

From a **current** listing, renter selects `View selected property facts`. Inline panel reveals **three fictional, dated provenance items**:

- A specifically *demo-issuer-checked* fact, with explicit scope and check date; **not** an official land-registry or developer handover record.
- An **owner-declared** maintenance fact, with no external certification.
- One **unknown / not disclosed** property fact.

Always show “Selected facts only; not a complete property history or condition certification.” There are **no direct document uploads, document download permissions or external contractor integrations** in the prototype. If the component is omitted, the core user flow still works.

## F-07 — Error recovery and prevention of false confidence

**All users:** loading states have an accessible status; a network failure never shows stale positive results; independent-domain/payment caveats are persistent; success is tied to actual server response. On a revoked or unavailable lookup, compare results are not freshly authorised. Re-run verification after switching workspaces rather than trusting client state.

## Scenario fixtures and functional transitions

| Fixture ID | Reference/record | Expected UI use |
| --- | --- | --- |
| T-01 | Current fictional mandate (RM1,850 / Contact A) | Renter positive-scope demo |
| T-02 | Copied ad (RM1,700 / Contact B / payee request) | Contradiction and unknown-payment demo |
| T-03 | Matching ad with unverified bank request | Matches do not mean safe to pay |
| T-04 | Revoked same reference | Cross-session fresh status invalidation |
| T-05 | Expired/unknown/invalid/outage references | Non-positive response states; implementation availability must be checked |
| T-06 | Pending/unapproved applicant | Server denies issuance |

## Functional flow acceptance

- A guest can complete reference lookup, inspect issuer scope and compare a copied fictional advertisement without creating an account.
- A pending/unapproved applicant cannot issue records; approval must be enforced by the server, not the screen.
- A real issued reference becomes non-current after server-side revocation and a fresh, separate guest lookup.
- Expired, revoked, unknown, invalid and unavailable responses never return a CURRENT claim.
- The documented statuses must be tested at the application/API boundary; visual prototype interactions alone do not count as functional evidence.

**Design freedom:** The designer may choose any information architecture, navigation, component style or layout that implements these flows and presents their trust boundaries accurately. No particular layout, visual aesthetic or interaction animation is required.
