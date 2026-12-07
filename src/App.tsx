import { useState } from 'react'
import { ArrowLeft, ArrowRight, ExternalLink, FileCheck2, Play, ScanText, ShieldCheck } from 'lucide-react'
import MobilityDemo from './legacy/MobilityDemo'
import './safelisting.css'

const pillars = [
  { name: 'ListingAuth', icon: ShieldCheck, status: 'Interactive demo · synthetic records', description: 'Issuer-reviewed, property-specific rental authorisations with expiry, version history and revocation states.' },
  { name: 'AI TermsGuard', icon: ScanText, status: 'Working comparison · deterministic logic', description: 'Extract candidate claims from advertisements, screenshots and messages. Compare them against authorised terms deterministically.' },
  { name: 'HomeLedger Lite', icon: FileCheck2, status: 'Planned · property passport', description: 'Selected property facts with provenance labels and controlled disclosure. A focused property passport, not a complete condition certification.' },
]

export default function App() {
  const [legacy, setLegacy] = useState(false)

  function changeView(showLegacy: boolean) {
    setLegacy(showLegacy)
    window.scrollTo(0, 0)
    requestAnimationFrame(() => document.getElementById(showLegacy ? 'legacy-heading' : 'product-heading')?.focus())
  }

  if (legacy) return <>
    <div className="sl-legacy-banner">
      <div><strong id="legacy-heading" tabIndex={-1}>Legacy mobility example · SIMULATED</strong><span>This reference demo does not implement SafeListing rental verification.</span></div>
      <button onClick={() => changeView(false)}><ArrowLeft size={16} aria-hidden="true" /> Back to SafeListing</button>
    </div>
    <MobilityDemo />
  </>

  return <div className="sl-shell">
    <a className="sl-skip" href="#main">Skip to content</a>
    <header className="sl-header">
      <a className="sl-brand" href="#main" aria-label="SafeListing home"><ShieldCheck size={25} aria-hidden="true" /> SafeListing</a>
      <div className="sl-header-actions">
        <a className="sl-prototype-btn" href="https://safelisting-flagship-v3-alpha.vercel.app/" target="_blank" rel="noreferrer">
          <Play size={14} aria-hidden="true" /> Launch Prototype <ExternalLink size={12} aria-hidden="true" />
        </a>
        <span className="sl-status">ILMUcode: Jom Bina</span>
      </div>
    </header>
    <main id="main" className="sl-main">
      <div className="sl-eyebrow">ILMUcode: JOM BINA · ONE-WEEK STUDENT BUILD CHALLENGE · MALAYSIA</div>
      
      <section className="sl-intro" aria-labelledby="product-heading">
        <div className="sl-intro-copy">
          <p className="sl-overline">SafeListing</p>
          <h1 id="product-heading" tabIndex={-1}>AI-Powered Rental Trust &amp; Property Passport</h1>
          <p className="sl-summary">An independent, free, account-free rental listing verifier built for Malaysian university students and renters checking listings before paying a deposit.</p>
          <p className="sl-context">Not a rental marketplace. Built as a practical verification tool during ILMUcode: Jom Bina.</p>

          <div className="sl-hero-actions">
            <a className="sl-hero-btn-primary" href="https://safelisting-flagship-v3-alpha.vercel.app/" target="_blank" rel="noreferrer">
              <Play size={18} aria-hidden="true" /> Open Live Prototype (Vercel) <ExternalLink size={14} aria-hidden="true" />
            </a>
            <a className="sl-hero-btn-secondary" href="/prototype/#/" target="_blank" rel="noreferrer">
              Open Local Prototype (Flagship V3)
            </a>
          </div>
        </div>

        <aside className="sl-note" aria-label="Implementation status">
          <span className="sl-note-label">WORKING PROTOTYPE DEPLOYED</span>
          <h2>Interactive Prototype Live<br />at safelisting-flagship-v3-alpha.vercel.app</h2>
          <p>Experience the full rental trust workflow: verify sample listing credentials, compare advertisement terms with TermsGuard, and explore the Issuer Workspace.</p>
          <div className="sl-note-links">
            <a href="/prototype/#/verify/SL-2026-PJ-1208" target="_blank" rel="noreferrer">→ Verify Sample Listing (SL-2026-PJ-1208)</a>
            <a href="/prototype/#/issuer?mode=sample" target="_blank" rel="noreferrer">→ Issuer Authority Workspace</a>
          </div>
          <span className="sl-note-foot">BUILT FOR ILMUcode: JOM BINA · DEC 2026</span>
        </aside>
      </section>

      <section className="sl-pillars" aria-labelledby="pillars-heading">
        <div className="sl-section-heading"><h2 id="pillars-heading">Three pillars. One trust record.</h2><span>CORE CAPABILITIES</span></div>
        <div className="sl-pillar-grid">{pillars.map(({ name, icon: Icon, status, description }, index) => <article className="sl-pillar" key={name}>
          <div className="sl-pillar-top"><Icon size={24} aria-hidden="true" /><span>0{index + 1}</span></div>
          <h3>{name}</h3><p>{description}</p><span className="sl-planned">{status}</span>
        </article>)}</div>
      </section>

      <section className="sl-boundaries" aria-labelledby="boundaries-heading">
        <div><span className="sl-overline">TRUST HAS LIMITS</span><h2 id="boundaries-heading">What verification must never imply.</h2></div>
        <ul>
          <li>Properties, identities and issuer decisions in the sample catalogue are synthetic. Legal letting authority is not verified against a land registry.</li>
          <li>A signature proves the integrity of an issuer’s statement, not legal ownership. A valid listing record does not prove that a transaction or bank payee is safe.</li>
          <li>Rule-based extraction and AI assistance parse untrusted claims; deterministic logic evaluates them against authorised records.</li>
          <li>HomeLedger Lite is not a complete property-condition certification. No live land-registry or bank-payee verification API is connected.</li>
          <li>Basic tenant verification remains independently accessible, free and account-free for students and everyday renters.</li>
        </ul>
      </section>

      <section className="sl-reference" aria-labelledby="reference-heading">
        <div><span className="sl-overline">ENGINEERING REFERENCE</span><h2 id="reference-heading">The original mobility demo</h2><p>The fictional routing and operator simulator is preserved as a legacy example. It is separate from SafeListing’s rental verification workflow.</p></div>
        <button onClick={() => changeView(true)}>Open legacy mobility example <ArrowRight size={17} aria-hidden="true" /></button>
      </section>
    </main>
    <footer className="sl-footer"><span>SafeListing · Built for ILMUcode: Jom Bina</span><span>Independent rental-trust tool · no developer or portal affiliation</span></footer>
  </div>
}
