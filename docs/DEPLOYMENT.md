# SafeListing Deployment Architecture

**Production URL:** [https://safelisting.vercel.app](https://safelisting.vercel.app)  
**Fallback / Staging Alias:** [https://safelisting-flagship-v3.vercel.app](https://safelisting-flagship-v3.vercel.app)  
**Project:** `safelisting-flagship-v3` (`prj_vDfxs97KPdn72RHoXhUtXaddwqVa`)

---

## 1. Architecture Overview

SafeListing is deployed as a high-performance, zero-latency static web application on Vercel's global edge network.

* **Connected Flagship App:** Single-bundle integrated application (`safelisting-application.html`) with embedded viewports for:
  * `/` (Home, Have a listing reference lookup, TermsGuard walkthrough)
  * `/verify/:reference` (Tenant Verification portal, deterministic claim comparison)
  * `/issuer` (Authorized Issuer Workspace with sample mode)
* **Shader Acceleration:** Native WebGL2 Grainient engine for fluid background visuals.
* **Routing:** Hash and clean URL routing handled transparently by `router.js` with client-side history navigation.
* **Asset Optimization:** Self-contained Plus Jakarta Sans typography with local WOFF2 font caching.

---

## 2. Verified Viewport Profiles

Automated end-to-end and layout regression checks confirm pixel-perfect responsive behavior across 6 industry-standard breakpoints:
* **Mobile Compact:** 320px
* **Mobile Standard:** 390px
* **Tablet Portrait:** 768px
* **Tablet Landscape / Small Desktop:** 1024px
* **Standard Desktop:** 1280px
* **Wide Desktop:** 1440px

---

## 3. Deployment Procedure

To deploy updates to Vercel:
```bash
# 1. Build the Flagship static package
cd SafeListing-Flagship-V3
npm run build

# 2. Deploy via Vercel CLI
vercel --prod
```
