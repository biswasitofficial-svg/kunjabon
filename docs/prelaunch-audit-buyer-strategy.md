# কুঞ্জবন — Prelaunch website audit ও buyer strategy (25 Dec 2026)

## Status
Reviewed source revision `b4adce2a7e90f07b761dfbc41541ae2694de9251` and the subsequent fixes in this review branch. **Frontend prelaunch review complete; not a production commerce or security certification.** No change to main or deployment. Checkout remains a preview. The existing brand mark, natural palette, pack prices and centered 1 kg mobile carousel are retained.

## Verified technical evidence
- Chromium browser: five routes (home, products, story, recipes, checkout) at 360, 390, 768 and 1440 CSS pixels (20 combinations). No document-wide horizontal overflow or uncaught JavaScript errors. All five pages have one H1, no duplicate IDs, no missing local HTML links or images without alt attributes; story illustrations load on scrolling.
- Existing Node cart regression test passed. Real-browser checkout at 390 and 1440: family offer preselects 2kg, initial estimated total correct; 500g add-on and one delivery charge correct; cart persists on refresh; payment chooser opens and closes by Escape; COD and bKash final actions disabled; all five personal-data form inputs disabled. Mobile carousel starts centered on 1kg; 2kg dot selects correctly.
- axe-core 4.14.1, WCAG 2 A/AA and 2.1 A/AA automated rule subset: initial serious contrast and visible-label/accessibility-name mismatch findings on all five pages. After fixes **zero automated violations** across five pages at 390 and 1440, including the home cart after adding a pack. Not proof of full WCAG compliance; manual screen-reader and keyboard testing on actual devices still recommended.
- Lighthouse 13.9.1, local HTTP lab home page (100-point scale):

| Run | Performance | Accessibility | Best practices | SEO |
|---|---:|---:|---:|---:|
| Baseline mobile | 83 | 97 | 96 | 100 |
| Baseline desktop | 100 | 97 | 96 | 100 |
| After fixes mobile (concurrent browser load) | 72 | 100 | 96 | 100 |
| After fixes desktop | 100 | 100 | 96 | 100 |
| After fixes mobile, isolated retest | 99 | 100 | 96 | 100 |

Isolated mobile lab metrics: FCP 1.7s, LCP 2.0s, TBT 0ms, CLS 0. Desktop after fixes: FCP/LCP 0.4s, TBT 60ms, CLS 0. The substantial mobile variation reflects test-environment variability; do not claim a guaranteed performance gain. Google Fonts requests failed in this environment, so screenshots used fallback fonts and best-practices had console errors. Local timings are not real Bangladeshi network/RUM or deployed scores. CSS is large and partly redundant. Test optimized licensed self-hosted fonts, remove unused CSS and repeat cold load on actual devices before launch. Review SEO crawl/metadata, social previews, sitemap and canonical host once a production domain is established.

## Visual hierarchy and avoiding generic AI styling
Observed mobile/desktop screenshots: the hero had an extra English overlay, illustrated packs rather than genuine photography, a small mockup label and floating purchase bar overlapping first viewport. The revised screen removes the redundant overlay, prominently labels the illustration in Bengali, shortens the hero copy, improves contrast, and hides the floating cart until the hero has scrolled out of view. Verified initial hidden, visible at products, hidden again on return; accessible names include visible cart-button text.

Recommended hierarchy:
1. Header: distinctive existing emblem, clear navigation; no unverified trust badges.
2. Hero: one authentic close-up of the actual gur and packaging, one concise Bangla benefit/headline, one primary pack-selection CTA; honest secondary story link. Until genuine images arrive, keep visibly labelled packaging concept.
3. Proof: identifiable source, product/batch details, net weight, care/storage instructions and delivery scope only when verified.
4. Family offer: meaningful use case, transparent total and real savings relative to two separately priced 1kg packs; no invented discounts or countdown. 
5. Pack selector: exact weights, price, delivery and availability. Keep 1kg centered for new buyers, provide family option and a clear optional add-on.
6. Objection resolution: actual delivery/remedy process, real reviews after fulfilled orders, verified business contact, short FAQ and recipe content.
7. Checkout: clear totals, no preselected upsells, COD/payment verification on backend when launched.

Art direction: grounded Bengali editorial, asymmetric white/cream spacing, strong typographic scale, real gur texture and locally photographed cooking/harvesting. Use forest green for actions, moss for secondary detail, warm cream for quiet space. Avoid repeating identical glassy cards, unnecessary English eyebrows, AI-style generic lifestyle imagery presented as product evidence, overly rounded pills and exaggerated adjectives. Use representative true images only; do not fabricate genuine-looking product shots or claim detection of AI authorship. Current prelaunch UX is visibly improved, but authentic product evidence is still the major design differentiator.

## Buyer psychology & audience hypotheses
Existing market research (24 Dec 2026 snapshot) shows a broad branded gur price range, with Kunjabon positioned accessible-premium rather than cheapest. Listed competitor prices are not proof of buyer income or willingness to pay. No customer/order data yet; the following segments are hypotheses.

| Priority | Buyer / job | Relative potential hypothesis | Objections | Message & offer to validate |
|---|---|---|---|---|
| 1 | Cumilla city regular household grocery decision-makers, middle to upper-middle budget, quality-conscious | High potential for repeat demand and family-pack value | Source authenticity, adulteration, freshness, delivery | True batch/source details, actual label, transparent total, COD when live; 1kg or 2kg |
| 2 | Larger households, winter pitha/payesh hosts, frequent home cooks | High basket potential; seasonal urgency comes naturally | Quantity, storage, taste, price per kg | Two-kilo family pack, recipe guidance, verified shelf life, optional pack for sharing |
| 3 | First-time cautious online grocery buyers and smaller households | Entry conversion; lower initial spend | Trying an unfamiliar brand, upfront delivery charge | 500g existing choice; proposed 250g tester only after approval/stock/pack validation; clearly disclose delivery |
| 4 | Gift shoppers and people away from their hometown who value familiar Bangladeshi foods | Potential premium willingness to pay but fulfilment dependent | Presentation, reliability, regional delivery | Verified gifting quality and service, no new gift SKU without evidence |
| 5 | Small cafes, pitha sellers, food-service buyers | Potential volume but lower per-unit margins; later B2B experiment | Consistent supply, wholesale price and batch quality | Confirm reliability then quote separately; no unverified discounts |

Start with Cumilla pilot, target actual shopping intent and use cases rather than inferred gender, age or wealth alone. Product quality and real fulfilment reduce perceived risk; an honest first-taste option reduces commitment; family quantity creates useful value instead of pressure. Measure completed/delivered orders, basket size, repeat sales, contribution after returns/ads, and customer-reported reason for buying. Test family vs single pack offer, authentic photo vs editorial recipe-led hero, and optional add-on; avoid manipulative tactics. Do not interpret clicks as purchases.

## Launch gate
**Ready for review: corrected static site. Not ready to accept money/orders.** Before public commerce: genuine product photography; verified supplier, ingredients, labels, batch, weight/shelf life; applicable food and business requirements; working phone/WhatsApp; confirmed delivery coverage/time/price and replacement policy; server-side inventory/order/payment system, access control, tested COD, payment validation, privacy policy, and no public personal data; production deployment and security/performance checks. Real orders and verified customer reviews are necessary for a credible 10/10 brand rating. Re-run browser and Lighthouse against the deployed host, verify security headers, and confirm live checkout after backend activation. No external links are needed for reviewing this report.
