# Kunjabon — heritage ecommerce benchmark and production-style frontend review
Date: 2026-12-26. Review branch only; no production release. The owner specifically asked for more heritage brands from Bangladesh, South Asia and outside South Asia, for an app-like mobile storefront, for a compact brand homepage with product listings/offers, and for a question-to-answer FAQ.

## Benchmark scope, evidence and limitations
Reviewed the following public official storefront and content pages. This is a comparative audit of visible page structure, commerce cues and information architecture, not verified revenue/conversion data or a numerical ranking of mobile speeds. The user's own mobile observation was that Gaatha provided a better mobile experience than the other three initial references. Direct 390px browser requests to Gaatha, Diaspora, Okhai and Nicobar failed from the available network; no mobile-render or Lighthouse scores are claimed for these brands. Kunjabon's own mobile viewport and interactions were tested locally. No third-party text, pictures, code, brand marks or unsupported claims were copied.

| Benchmark | Evidence and valuable pattern | Application to Kunjabon |
|---|---|---|
| [Aarong](https://www.aarong.com/bgd/home), Bangladesh | Different apparel, crafts, home and gifting entrances | Four compact categories before the featured product shelf |
| [Jatra](https://www.jatrabangladesh.com/public/vendor-store/jatra?page=1), Bangladesh | Folk-art identity joining handmade clothing, lifestyle and gifts | Original Bengali palette, compact collection descriptions, heritage context |
| [Khaas Food](https://www.khaasfood.com/products), Bangladesh | Product-focused listing, pack sizes and suitable everyday shopping pathways | Show the existing pack prices visibly, keep clear pack navigation; no fake popular labels |
| [Gaatha](https://shop.gaatha.com/indian-handicrafts-online), India | Discover and shop, explanation of crafts and techniques | Keep each product's own story and credited craft images, no need to read the whole story to reach the product |
| [Diaspora Co.](https://www.diasporaco.com/shop), US/South Asian sourcing | Origin-led product description, curated bundles paired with recipes | Family offer and free recipe link; transparent source status |
| [Okhai](https://okhai.org/), India | Seasonal sale groupings, artisan content, selected products | Dedicated compact seasonal offer and featured products rather than duplicate long promotional sections |
| [Nicobar](https://www.nicobar.com/collections/best-of-gifts), India | Curated use-case gifts and collection navigation | Gift use-case links and compact category headings |
| [The Whole Truth](https://thewholetruthfoods.com/products/double-cocoa-25g-plant-protein), India | Pack-level pricing, per-weight comparison, ingredients and transparent product FAQ | Unit price on gur packs, short facts before product history, FAQ answer about source and ingredients only where actually known |
| [Fabindia](https://www.fabindia.com/pages/gifting), India | Shop gifts by recipient and budget | Family vs home-memory gift entry points; no price tiers invented before inventory exists |
| [Dandelion Chocolate](https://www.dandelionchocolate.com/pages/bars), US | Taste/use-led product explanations, curated sets | Product pack uses and a family bundle with real recipe value |
| [Fortnum & Mason](https://www.fortnumandmason.com/hampers-category), UK | Heritage and gifting for occasions, not only SKU lists | Gift buyer short paths and "winter family offer" rather than generic promotion |
| [The Citizenry](https://www.the-citizenry.com/products/flores-ceramic-mug), US | Clear maker/place and product-care blocks | Product quick facts and authentic source captions; defer maker claims until verified |
| [TOAST](https://www.toa.st/pages/about-us), UK | Nature-derived palette, enduring craft and maker stories | Keep authentic rural cream/forest/earth palette, tighter editing and links to craft pages |
| [OCTAEVO](https://www.octaevo.com/collections/curated-by-octaevo), Spain | Curated objects with distinct cultural history and meaningful design | Limited meaningful collections, simple brand-focused categories |
| [Ten Thousand Villages](https://www.tenthousandvillages.com/blogs/artisan-stories/celebrate-mothers-day-with-silk-paper-flowers-from-prokritee), US | Bangladeshi maker story tied to purpose and gifting | Respectfully credit documentary images and later use actual consenting Kunjabon artisans rather than generic testimonials |

## Homepage architecture implemented
1. Short brand hero (what Kunjabon stands for; no repetitive "demo"/"preview" copy).
2. Four direct category tiles (Food, Clothing, Heritage Crafts, Gifts).
3. Search and swipeable featured product shelf. Price on the actual proposed gur packs; coming collection labels for unpriced concepts.
4. Dedicated winter family offer, correct comparison basis and direct recipe benefit.
5. Brand journey (beginning, next collections, trust) without made-up milestones.
6. Heritage proof and concise transparency commitments, featuring the credited real craft documentary photograph.
7. Compact FAQ plus **Ask Your Question**. Home and gur page support Bengali/English questions, including prices, offers, delivery, product concepts, source, storage, order, payment, returns, recipes and wholesale. The answer is deterministic from a small maintained fact set; it is not an arbitrary generative model, stores no question, sends no question over the network, and gives an honest fallback if unknown.

## Production-style storefront improvements
- Search across catalog cards with Bengali/English aliases, filter combination, result count, empty state and clear control.
- Gifting by purpose (family winter gathering or home memories). Existing product pages remain linked.
- Product quick facts and comparable per-kg prices; concise real heritage story with real images and cultural attribution.
- Removed repetitive demo language and unused speculative distribution illustrations; preserved precise status only where necessary. No fabricated sales history, customer reviews, maker affiliation, prices or live stock.
- Cart retains pack selection, quantity, persistence and calculation; removed non-operational payment-method dialog and inactive personal-data forms. Customer-facing cart has a single clear note that order acceptance is not yet open. Payments, backend and fulfilment must be integrated and tested before it is a transaction-ready production site.
- Deferred script loading; dropped unused illustration assets from public build, while preserving source files in GitHub. Home HTML and cart UI reduced in size, cart runtime no longer includes an inactive payment simulation. Retain existing images, font licenses and responsive swipe controls.
- Deployment isolation: Vercel's documented branch-specific `git.deploymentEnabled` setting disables automatic deployment for this exact review branch only. No change to production branch or global Vercel settings. [Official Vercel Git configuration](https://vercel.com/docs/project-configuration/git-configuration).

## Next steps after owner validation
Actual supplier verification, real package and product photography, final product sizing/ingredients/labels, stock and prices, contact, delivery zones/fees, return policy, secure server-side order creation, payment verification, privacy documentation and live operational tests. Once real orders exist, surface verified bestsellers, feedback and search demand; don't label products popular without that data.

## Verification
- 13 passing Node tests (12 FAQ behavior cases, one cart suite); unknown question yields no fabricated match.
- All 13 pages at 360, 390, 768 and 1440 CSS pixels (52 views): no page-width horizontal overflow, JS exceptions, missing local assets, duplicate IDs or invalid H1 count; mobile bottom navigation fixed to screen edge.
- Automated axe-core WCAG 2 A/AA and WCAG 2.1 AA checks at 390 and 1440 (26 page checks): zero violations reported. Not a compliance certification.
- Browser interaction checks: homepage-to-catalog search, Bengali search, no-result/clear behavior, category filtering, bilingual FAQ, suggestion chips, cart add/remove and totals. All passed.
- Internal destinations and local asset references validated across all HTML pages. Static build now publishes 46 allowlisted files rather than 55. Homepage HTML 22,797→19,778 bytes; checkout HTML 8,692→5,015 bytes; cart script 8,510→5,316 bytes. This measures source-size savings, not actual network speed or Lighthouse score.
