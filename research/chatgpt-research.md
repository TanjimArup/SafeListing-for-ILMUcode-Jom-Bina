# Problem Discovery & Legacy Reference Research

**Project:** SafeListing — AI-Powered Rental Trust & Property Passport  
**Challenge Context:** ILMUcode: Jom Bina (December 2026)

## 1. Rental Fraud Context in Malaysia

Online rental scams frequently target university students, young professionals, and outstation renters searching on social media, messaging apps, and classifieds. Common patterns reported by Malaysian authorities include:

- **Copied or hijacked listings:** Scammers reuse genuine property photos, unit details, or listing references while replacing the contact person, lowering the monthly rent to create urgency, and requesting an advance booking deposit to a personal bank account.
- **Impersonated agents or owners:** Even when an advertiser quotes a real agent registration or building name, prospective tenants lack a fast, free, account-free way to confirm whether that specific person is currently authorised to let that specific unit at those terms.

### Documented Public Figures
- *The Star* (12 Jan 2026), citing Bukit Aman Commercial Crime Investigation Department (CCID): 184 rental fraud cases in 2023, 307 in 2024, and 922 in 2025 (~RM2.5 million reported losses in 2025).
- Royal Malaysia Police (PDRM, 19 Jan 2026): separate category of property-agent impersonation scams (24 cases, RM5.1 million reported losses in 2025), highlighting Facebook Marketplace and messaging apps as common channels.
- Department of Statistics Malaysia (DOSM, *Basic Amenities Survey Report Malaysia, 2024*): 19.7% of Malaysian citizen households occupy rented quarters nationally (23.1% in urban areas).

## 2. Why SafeListing Fits a 1-Week Build Challenge

University students looking for off-campus housing near campus regularly encounter forwarded WhatsApp listings and social media posts. SafeListing focuses on a single, immediate task:
1. Check a listing reference independently without creating an account.
2. Paste an advertisement or message to extract candidate rent, contact, and payment terms.
3. Compare them deterministically against the authorised issuer record and clearly flag contradictions and unverified bank-transfer recipients.

## 3. Legacy Engineering Reference (`src/legacy/MobilityDemo.tsx`)

The repository retains an isolated legacy pedestrian routing graph (`src/lib/routing.ts` and `src/legacy/MobilityDemo.tsx`) as an engineering continuity reference demonstrating shortest, accessible (barrier-avoiding), and shaded-comfort graph routing over synthetic nodes. It is separate from SafeListing's rental-trust workflow.
