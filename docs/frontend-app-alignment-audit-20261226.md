# Kunjabon frontend alignment and information architecture — 26 December 2026

## Scope and release authorization
The owner approved the completed frontend changes for production, with minimal Vercel deployments. No backend, supplier claims, new prices, stock, order acceptance, payment collection or personal-data capture have been added.

## Page-by-page audit
| Page | Placement and change |
|---|---|
| Home | Brand-wide hero; four product/collection cards, four category entrances, compact Family Pack, actual brand progress/planned milestones, brand-wide trust, ordering preview and FAQs. Product-specific FAQs moved to the gur page. |
| Products | Category chooser first, clear centered collection introductions, centered compact single-item shelves and horizontal mobile swipe. |
| Food | Pack preview clearly marked; distinct family pack description and illustrative packaging/food image labels. |
| Clothing | Hoodie concept clearly identified, with source/category navigation. |
| Heritage Crafts | Kantha archival image and documented cultural context, not a claim of actual inventory. |
| Gifts | Existing family pack and kantha concepts, differentiated positioning. |
| Patali Gur | Existing pack prices/cart and full manufacturing story kept; product-specific FAQs retained here; related collections available. |
| Hoodie | Concept details, no speculative stock/price, related shelf. |
| Nakshi Kantha | Documentary craft images before detailed sourcing criteria, with original attribution and disclaimers. |
| About | Brand story and categories; consistent navigation and centered intro. |
| Story | Legacy gur-specific story retained; links now direct to the gur product and overall About route. |
| Recipes | Shared brand navigation and footer added; recipe print view excludes navigation, unchanged ingredients/instructions. |
| Checkout | Correct dark heading/description against sage background, clearer preview wording and back link to actual packs; no active payment/PII collection. |

## Responsive design and usability
- Forest green, cream and earth colors; natural photography with original credits and truthful captions.
- Consistent mobile bottom navigation (Home, Products, Trust, Story, Cart), active category and pack count; checkout retains its own dedicated action bar. No redundant floating purchase bar on mobile.
- Mobile category filters and product shelves retain touch input, keyboard focus, scroll snapping and visible card peek while hiding scrollbar chrome.
- Consistent centered page/section titles, aligned card grids, tighter whitespace, legible text and contextual links. Body text and specifications remain readable.
- All 13 pages checked in Chromium at 360, 390, 768 and 1440 CSS pixels: no page-width horizontal overflow, no JavaScript exceptions, no failing local asset requests, a single H1, no duplicated IDs or broken same-page anchors. All internal HTML links and fragments validated separately.
- axe-core WCAG 2 A/AA and WCAG 2.1 AA automated checks across every page at 390 and 1440: zero reported violations. This is automated evidence, not certification.
- Cart unit test passed. Verified mobile cart badge, 2 kg pack checkout estimate, category filter, real touch gestures on the category filter, Gifts shelf and home shelf, and documentary image loading. Scrollbars remained hidden. Local build publishes only allowlisted public files; internal documentation is excluded.

## Remaining business gates
Real product packaging/photos and vendor verification, confirmed supplier details, stock, costs and delivery/return policy; backend/Supabase and secure order/payment setup remain separate future work.
