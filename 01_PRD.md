# 01 — SafeListing Product Requirements Document (PRD)

**Version:** 1.2 (functional-only) | **Date:** December 2026 (MYT) | **Status:** Functional requirements baseline  
**Project:** SafeListing — AI-Powered Rental Listing Trust  
**Competition:** ILMUcode: Jom Bina (One-Week Student Build Challenge · Malaysia)  
**Repository:** https://github.com/TanjimArup/SafeListing-for-ILMUcode-Jom-Bina  
**Deadline:** 8 December 2026, 12:00 PM MYT

> **Functional requirements only.** This document governs the SafeListing prototype features and boundaries. `02_USER_FLOWS.md` specifies user journeys; `04_SCREENS_INTERACTIONS.md` specifies screen functionality, content and state handling. **Colours, fonts, visual style, layout patterns, motion, component appearance and responsive composition are deliberately not prescribed.** For detailed research and assurance boundaries see `SafeListing_Complete_Documentation.md`, especially Sections 04–06 and 10.

## 1. Problem and opportunity

A bad actor can copy an authentic rental reference or listing and change its associated WhatsApp contact, asking rent, or payment request. A renter checking only the reference may incorrectly trust the modified message. A registered agent's identity alone is not equivalent to the current property-specific permission to advertise a particular unit on particular terms.

SafeListing proposes a **free, independent, account-free rental listing verifier**. A renter enters a reference on a known authentic demo website, views the signed scope and **fresh record status**, then compares claims from an outside message/ad against the issuer's record. **It reports differences and unknowns; it does not declare a transaction safe or accuse a person of fraud.**

## 2. Core users and jobs

| User | Job to be done | Required access |
| --- | --- | --- |
| Prospective renter / public guest | Verify a particular reference; check approved rent/contact against an external ad; understand what's **not** verified | No login, free |
| Demo issuer/operator | Show fictional approval status, issue signed authorisation for fixed sample, revoke it | Server-guarded demo controls, **not** open to guest |
| Fictional authorised lessor / agent | Appear as correctly scoped parties in a sample mandate | Fixture identities, no real accounts |
| Future qualified issuer | Provide lawful authority checks and a trusted property relationship if separately approved | **Not connected** in current prototype |

## 3. Product thesis and demo scenario

**Promise:** *“Check what was actually authorised, not what a copied advertisement claims.”*

One continuous demonstration must work:

1. A fictional, server-approved **demo authority fixture** permits issuance for a clearly synthetic unit.
2. A real Ed25519/EdDSA-style JWS is issued with approved **RM1,850/month**, **Agent A**, **Contact A**, limited property identity, expiry, issuer and version.
3. A signed-out renter enters the reference and sees a current, signed **demo issuer statement**, with assurance limitations.
4. An external copied advert claims **RM1,700/month**, **Contact B** and payment to an unrelated account.
5. Deterministic comparisons display **CONTRADICTION** for rent and contact, **NOT VERIFIED** for the bank recipient.
6. The issuer revokes the record; the same renter's next **fresh** lookup reports **REVOKED**, never CURRENT.

All landlord/property facts and issuer authority are fictional. Cryptography, current-status checks and comparison can be real functionality if integration tests demonstrate that fact.

## 4. MVP goals and measurable acceptance

| ID | Goal | Acceptance evidence |
| --- | --- | --- |
| PR-01 | Guest verifies without account | Fresh private/incognito session can perform lookup |
| PR-02 | Genuine signed credential integrity | Modification of signed rent/contact fails signature check |
| PR-03 | Issuance cannot be self-approved by a guest | Protected server action denies unauthorised issue/revoke |
| PR-04 | Live expiry/revocation | Subsequent guest lookup reports non-current; persistent in actual running environment |
| PR-05 | No false positive on outage | Missing status source returns UNAVAILABLE/INCONCLUSIVE |
| PR-06 | Copied-ad contradictions exposed | RM1,700 vs RM1,850 and Contact B vs Contact A reported separately |
| PR-07 | Unsupported payment claims handled safely | Unchecked bank payee remains NOT VERIFIED even if record is current |
| PR-08 | Clear fiction/scope boundaries | Persistent prototype/synthetic banner and narrow status labels |
| PR-09 | Accessible responsive functionality | Public and issuer workflows usable on narrow and wide viewports; readable warnings; keyboard access; no blocking horizontal overflow |
| PR-10 | Reproducible evidence | Actual test log + actual footage linked to verified build/commit |

**These are target criteria, not automatically completed or passed tests.**

## 5. Feature priorities

| Priority | Scope | Condition |
| --- | --- | --- |
| **P0 · Mandatory core** | Guest reference check; scope/assurance labels; signed issuer record; protected fictional issuance; fresh online status; expiry and revocation; tamper/outage/permission tests | Complete before spending time on visual extras |
| **P1 · Essential demonstration** | Unified tenant comparison; paste synthetic ad; editable candidate rent/contact; deterministic per-field result; payment-not-verified warning; responsive interface | Must be demonstrable to convey differentiation |
| **P2 · Optional** | **Actual** AI extraction (text then screenshot), if implemented with clear source evidence and correction; 3-row optional HomeLedger Lite with dated provenance | Cut if P0/P1 or footage at risk |
| **Future / excluded** | Live land/title registry API, legal authority automation, payment verification, real deposits, renter accounts, marketplace, agency billing, full property history/upload, live guardhouse passes | Neither design nor demo may imply these already exist |

**Honesty rule:** A rule-based parser must be labelled **rules-based extraction**, not live AI. Any visual-only simulation must say **design preview**, not running software.

## 6. Functional workspaces and scope

**Two core workspaces only** (more states do not mean more pages):

- **Tenant Check & Compare**: one public workspace with empty → checking → signed result → optional ad comparison → non-current/error variants. Reference entry and results may be one React view.
- **Protected Demo Issuer**: fixture/issuer scope, issue, copy reference, revoke, errors. Operator access is guarded on the server.
- **HomeLedger Lite**: optional expandable **section inside the tenant workspace**, never a separate required page.

Information such as authentic-domain guidance, legal-assurance limits and payment caveats appears contextually, not buried in a standalone About page. `src/legacy/MobilityDemo.tsx` must remain isolated and absent from primary judge navigation.

**Routes are optional implementation choices, not requirements:** guest lookup and issuer controls may use navigation or in-page workspaces. A direct link to a record may be added if safe. Do not claim a route exists before implementing it.

## 7. Constraints, risks and non-claims

- A valid signature means *the demo issuer signed these claims*; it does **not** establish Malaysian legal title or power to let.
- A property management profile, JMB/MC management roll, agent licence, unit hash or copied QR must never silently grant legal-issuer confidence.
- Current status must be obtained from **shared persistent state in a deployed multi-instance environment**. Local JSON persistence in a single-process demonstration is suitable for local demonstrations **only**; do not deploy unchanged on serverless and promise live revocation.
- If status cannot be freshly checked, return a **non-affirmative** result; do not show a cached positive result.
- Source claim extraction is untrusted; deterministic code (not AI) compares. Unclear inputs produce NOT VERIFIED.
- Do not verify bank recipient/payee or make “safe to pay”, “scam-free”, “official certified”, “first ever”, or measured fraud reduction claims.
- No live land-registry or developer data access; do not use real property, resident, title, repair or payment records in the prototype.
- No personal credentials, signing private keys or server-only secrets in React/Vite `VITE_*` variables or screenshots.

## 8. Engineering baseline

Repository implementation: React 19 + Vite + TypeScript overview shell (`src/App.tsx`) paired with the interactive Flagship V3 prototype (`SafeListing-Flagship-V3/` mirrored to `public/prototype/`), plus isolated legacy mobility reference (`src/legacy/MobilityDemo.tsx`).

## 9. Hackathon submission deliverables

For **ILMUcode: Jom Bina** (due **8 Dec 2026, 12:00 PM MYT**): **(1) live link to working product**, **(2) GitHub repository with commits made between 1 and 7 Dec**, **(3) 2-minute demo video**, and **(4) one line on who it's for plus proof they used it**.

## 10. Ownership and functional sign-off gates

**Engineer & Design:** implementation, tests, responsive verification, and documentation stay aligned around real executed behaviour. Requirements decisions are recorded in the PRD, screen contract and `docs/DECISIONS.md`.

### Source references

- `SafeListing_Complete_Documentation.md`: Sections 01, 04, 05, 06, 10.
- `02_USER_FLOWS.md` and `04_SCREENS_INTERACTIONS.md`: user flows and interaction matrix.
- `AGENTS.md`: repository engineering and trust-boundary standards.
