# KUNJABON — Brand & Commerce Project

**বাংলা নাম:** কুঞ্জবন  
**Tagline:** Rooted in Nature. Made with Care.  
**Initial product:** Rajshahi-origin date palm patali gur  
**Initial service area:** Cumilla, Bangladesh  
**Positioning:** Accessible-premium Bengali consumer brand

## Brand direction
- Forest Green: `#183D2B`
- Moss Green: `#647B45`
- Chocolate Brown: `#493020`
- Natural Cream: `#F2E9D8`
- Main logo icon uses only Forest Green and Moss Green.
- English website UI and navigation; Bengali customer-facing marketing copy.

## Project principles
- Build the website directly with code; no third-party website builder.
- Use authentic product photographs for product claims; supporting lifestyle imagery may be generated.
- Do not invent reviews, food-safety claims, supplier credentials, prices, payment details or delivery promises.
- Keep customer-paid delivery/COD charges explicit at checkout.
- Verify returned food product packaging, handling and storage before resale.
- Manual payment methods require configured account details and administrator verification.

## Documents
- [Market and competitor research](docs/market-competitor-research.md)
- [Pricing and unit economics](docs/pricing-unit-economics.md)
- [Brand strategy](docs/brand-strategy.md)
- [Final visual identity system](docs/visual-identity-design-system.md)
- [Landing page wireframe and Bengali copy](docs/landing-page-wireframe-copy.md)
- [Interactive storytelling and asset provenance](docs/interactive-storytelling.md)
- [Task 06 front-end implementation status](docs/task-06-implementation-status.md)

## Task roadmap
1. Supplier and cost assumptions
2. Market and competitor research
3. Pricing and bundle model
4. Brand identity — approved logo direction
5. Single-page landing-page blueprint — completed
6. Responsive landing-page development — front-end scaffold committed
7. Order, payment and WhatsApp integration
8. Functional, mobile and security testing
9. Facebook/social launch materials
10. Advertising launch plan
11. Sales and profit monitoring
12. GitHub release and handover


## Deploy on Vercel

This repository is a static HTML/CSS/JavaScript site and is prepared for Vercel:
- Framework Preset: Other
- Root Directory: `./`
- Build Command: `node scripts/build-static.cjs` (set in vercel.json)
- Output Directory: `dist` (customer-facing allowlist only)
- Install Command: leave empty
- Configuration: `vercel.json`

Import `biswasitofficial-svg/kunjabon` at https://vercel.com/new and deploy the `main` branch. Vercel will provide a live `.vercel.app` URL and automatic deployments for later commits. The project is not live until the repository is connected to a Vercel account and the first deployment succeeds.
