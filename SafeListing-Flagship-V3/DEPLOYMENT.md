# SafeListing flagship deployment

Production: https://safelisting-flagship-v3-alpha.vercel.app  
Repository: https://github.com/TanjimArup/SafeListing-for-ILMUcode-Jom-Bina.git

## Architecture and source selection

The connected journey is `safelisting-application.html`, which preserves the walkthrough and includes all three connected views (`/`, `/verify/:reference`, `/issuer`).

`build.mjs` replaces the outer hash router with `router.js`, adds a root base URL to each embedded document, emits the preloaded font (`plus-jakarta-sans-latin-variable.woff2`) from the embedded bytes, and bundles GSAP timeline assets into `dist/timeline-vendor/`. `OFL.txt` is copied from the supplied font licence.

Vercel builds using `Other` (`framework: null`), Node `22.x`, `npm run build`, output `dist` (and root `vercel.json` also forwards to `SafeListing-Flagship-V3/dist`). Explicit rewrites cover `/verify`, `/verify/:reference` and `/issuer`. No environment variables or live integrations are needed.

## Routes and functionality

- `/`: flagship homepage, reference entry, sample shortcut, navigation, comparison walkthrough.
- `/verify/SL-2026-PJ-1208`: illustrative sample record, blank advertisement initially, local text-rule extraction, editable candidates and deterministic field comparisons.
- `/verify/SL-2026-PJ-1208-SEP`: expired sample; no current result.
- Other references: sample-catalogue miss and unavailable live verification; never fabricated CURRENT.
- `/issuer`: issuer entry; real organisation sign-in reports unavailable.
- `/issuer?mode=sample`: five sample task views, search/filter, local draft, exact-version confirmation and honest unavailable signing/revocation responses. Not authenticated production access.

Live lookup, legal letting authority review, cryptographic signature validation, server-enforced issuer identity/roles, signing, persistent issuance/amendment/revocation, bank/payee checks and model-based extraction remain unimplemented. Sample names/property/authority are illustrative. Matching claims do not establish payment safety. Draft storage is browser-session-only.
