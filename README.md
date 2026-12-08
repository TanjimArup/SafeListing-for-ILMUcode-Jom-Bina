# SafeListing — AI-Powered Rental Trust & Property Passport

> **Built for:** ILMUcode: Jom Bina (One-Week Student Build Challenge · Malaysia)  
> **Target Audience:** University students and everyday renters verifying listings before paying a deposit  
> **Live Prototype:** [https://safelisting-flagship-v3-alpha.vercel.app](https://safelisting-flagship-v3-alpha.vercel.app)

---

## Overview

**SafeListing** is an independent rental-listing trust verifier and property passport built so university students and everyday renters across Malaysia can check rental claims before paying a booking deposit. SafeListing helps protect prospective tenants from deposit fraud, hijacked listings, and contradictory terms while giving property managers and landlords a clear way to issue verifiable, time-bounded letting authorisations.

SafeListing provides an **account-free, 100% free verification portal** for renters, paired with an **Issuer Workspace** for property operators.

---

## Live Demos & Prototype Access

* **Production Deployment:** [https://safelisting-flagship-v3-alpha.vercel.app](https://safelisting-flagship-v3-alpha.vercel.app)
* **Presentation QR Code:** [`safelisting-presentation-qr.png`](safelisting-presentation-qr.png) (scans directly to [`https://safelisting-flagship-v3-alpha.vercel.app/`](https://safelisting-flagship-v3-alpha.vercel.app/))
* **Sample Verification Direct Links:**
  * **Verified Current Listing:** [https://safelisting-flagship-v3-alpha.vercel.app/verify/SL-2026-PJ-1208](https://safelisting-flagship-v3-alpha.vercel.app/verify/SL-2026-PJ-1208)
  * **Expired Listing Lifecycle:** [https://safelisting-flagship-v3-alpha.vercel.app/verify/SL-2026-PJ-1208-SEP](https://safelisting-flagship-v3-alpha.vercel.app/verify/SL-2026-PJ-1208-SEP)
  * **Issuer Authority Workspace:** [https://safelisting-flagship-v3-alpha.vercel.app/issuer?mode=sample](https://safelisting-flagship-v3-alpha.vercel.app/issuer?mode=sample)

---

## Core Pillars

```
┌────────────────────────────────────────────────────────────────────────┐
│                              SafeListing                               │
└──────┬───────────────────────────┬──────────────────────────────┬──────┘
       │                           │                              │
       ▼                           ▼                              ▼
┌──────────────┐            ┌──────────────┐              ┌──────────────┐
│ ListingAuth  │            │ AI TermsGuard│              │HomeLedger Lite│
├──────────────┤            ├──────────────┤              ├──────────────┤
│ Signed,      │            │ Untrusted    │              │ Controlled   │
│ verifiable   │            │ claims vs.   │              │ property fact│
│ authorisations│           │ authorised   │              │ passport with│
│ with expiry  │            │ terms        │              │ provenance   │
└──────────────┘            └──────────────┘              └──────────────┘
```

1. **ListingAuth**: Issuer-reviewed, property-specific rental authorisations with lifecycle states (`CURRENT`, `EXPIRED`, `REVOKED`), versioned records, and non-transferable listing IDs.
2. **AI TermsGuard**: Natural-language and ad claim extraction. It takes untrusted candidate listing text (from social media, property portals, or WhatsApp messages) and runs deterministic comparative analysis against the authoritative issuer record to detect:
   * **Rent Discrepancies** (e.g., ad claiming RM1,700 vs. authorised RM1,850)
   * **Unauthorized Agent Contacts** (flagging unverified contact names/numbers)
   * **Unverified Payment Recipients** (highlighting bank-transfer requests that have not been independently checked)
3. **HomeLedger Lite**: A focused digital property passport roadmap providing tenants with verified property facts, appliance provenance, and condition disclosures without unnecessary personal data exposure.

---

## Tech Stack & Architecture

* **Frontend / Architecture:** React 19, TypeScript (Strict Mode), Vite 6, Modern Semantic HTML5/CSS3.
* **Flagship V3 Prototype Engine:** Clean standalone router, WebGL2 Grainient dark ember hero renderer, accessible viewport responsive engine (tested from 320px mobile to 1440px desktop).
* **Testing & Quality Assurance:** Vitest, ESLint 9, TypeScript compiler (`tsc -b`).
* **Icons & Typography:** Lucide React, Plus Jakarta Sans (SIL Open Font License 1.1).

---

## Quick Start (Local Setup)

### Prerequisites
* **Node.js**: `v20.19.0` or higher (recommended: Node 22+)
* **npm**: `v10+`

### Installation & Development
```bash
# 1. Install dependencies
npm install

# 2. Start the local Vite development server
npm run dev

# 3. Open http://localhost:5173
```

### Full Quality Check
```bash
# Runs TypeScript check, ESLint, unit test suite, and production build
npm run check
```

### Run Flagship Prototype Standalone
You can also run or build the standalone Flagship application directly:
```bash
cd SafeListing-Flagship-V3
npm run build
```
The compiled output is located in `SafeListing-Flagship-V3/dist/` and is also mirrored under `public/prototype/` (built into `dist/prototype/`).

---

## Project Structure

```text
├── 01_PRD.md                             # Product Requirements Document
├── 02_USER_FLOWS.md                      # Comprehensive User Journey Flows
├── 04_SCREENS_INTERACTIONS.md            # Interaction & State Specifications
├── SafeListing_Complete_Documentation.md # Complete Technical & Product Documentation
├── DESIGN.md                             # Design Authority & Tokens Reference
├── safelisting-presentation-qr.png       # Live Prototype QR Code
├── index.html                            # Application Entry HTML
├── package.json                          # Root Dependencies and Build Scripts
├── src/                                  # Main Application Source
│   ├── App.tsx                           # SafeListing Launch Shell & Scope Overview
│   ├── App.test.ts                       # Scope & Interaction Test Suite
│   ├── safelisting.css                   # SafeListing Scoped Styling
│   ├── legacy/MobilityDemo.tsx           # Legacy Reference Engineering Module
│   └── lib/routing.ts                    # Routing Graph Primitives & Unit Tests
├── public/                               # Static Assets (Favicon, QR, Prototype Build)
│   ├── favicon.svg                       # SafeListing Brand Favicon
│   └── prototype/                        # Local Offline Flagship Prototype
├── SafeListing-Flagship-V3/              # Flagship Interactive Prototype Source
│   ├── build.mjs                         # Build Script for Connected Export
│   ├── router.js                         # Clean URL / Hash Router
│   ├── grainient.js / .css               # WebGL2 Responsive Shader Engine
│   ├── safelisting-application.html      # Connected Multi-View Application
│   └── vercel.json                       # Deployment Configuration
└── design/                               # Design Specifications & Tokens
    ├── MASTER_DESIGN.md                  # Comprehensive Visual Design System
    └── MASTER_DESIGN_VALIDATION.json     # 114 Accessible Contrast Validations
```

---

## Comprehensive Documentation

Detailed documentation covering the problem statement, feasibility, privacy, technical architecture, and implementation roadmap is available in:
* **[SafeListing Complete Documentation](SafeListing_Complete_Documentation.md)**
* **[01 PRD — Product Requirements](01_PRD.md)**
* **[02 User Flows & States](02_USER_FLOWS.md)**
* **[04 Screens & Interactions](04_SCREENS_INTERACTIONS.md)**
* **[Master Design System](design/MASTER_DESIGN.md)**

---

## Trust Boundaries & Ethical Principles

* **Synthetic Data by Design:** All properties, identities, and issuer decisions in the sample catalogue are synthetic for demonstration purposes. Legal letting authority is not verified against a land registry.
* **Integrity ≠ Ownership:** A cryptographic signature validates the integrity of the issuer's record; it does not replace official land title or title deed verification.
* **Deterministic Verification:** Rules-based extraction and AI assistance parse untrusted text from unstructured advertisements; all verification against authorised terms is performed using strict, deterministic comparison logic.
* **Account-Free Renter Access:** Free, open, account-less access for prospective renters is a foundational principle to ensure zero-friction tenant protection.

---

*Built for **ILMUcode: Jom Bina** (December 2026).*
