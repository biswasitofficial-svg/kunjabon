# KUNJABON — Trust, website audit & initial launch offer

**Date:** 25 December 2026  
**Status:** Working proposal; no live offer, payment or order has been activated.  
**Review branch:** `improve/trust-ux-audit-20261225`

## 1. Brand direction
KUNJABON is an accessible-premium Bengali consumer brand built on nature, tradition, and care. Its first collection is Rajshahi-origin date-palm patali gur, with a proposed Cumilla pilot. Keep the approved emblem, bilingual identity, forest/moss green, cream and chocolate-brown palette. Do not constrain the long-term brand to gur alone.

## 2. Preliminary audit
**Original code-based maturity rating: 6.5/10** (editorial assessment, not a Lighthouse measurement or a formal AI-content classifier).

| Dimension | Assessment |
|---|---|
| Brand consistency | 8/10 — distinctive palette and Bengali provenance |
| Originality and copy | 6/10 — duplicated numbered trust claims, generic adjectives, excessive decorative treatments |
| Shopping experience | 7/10 — functioning local cart and clear packs; real orders not activated |
| Accessibility and mobile | 6/10 — responsive layout and native FAQ; small controls, missing main headings on subpages |
| Trust and conversion | 5/10 — conceptual product pictures, inactive contact and order workflow |
| SEO and technical readiness | 7/10 (static review only) — meta descriptions, static hosting, basic headers; live metrics unverified |

AI-like design signals do not prove AI authorship. The goal is to replace generic presentation with verifiable information and authentic brand detail rather than merely removing visual effects.

### Changes committed to the review branch
- More specific product and origin copy; retain the approved logo and brand colors.
- Transparent planned prices instead of retrospective discount framing.
- Clear pilot and prelaunch language; reviews remain honestly empty.
- Checkout preview does not solicit or transmit personal customer data; real payment remains disabled.
- Unique page descriptions, one primary heading on each page, skip navigation, visible focus, larger mobile carousel targets, more legible body copy, and restrained motion.
- Eight cart logic checks passed, including exact totals, quantity limit, removal and invalid keys. Static internal link and duplicate-ID checks passed. No complete live-browser, Lighthouse, device or production-order test was run. Main was not changed.

## 3. Proposed launch offer
Inspired by value-based offer design: increase credible value, reduce uncertainty, and make comparing the right pack easy.

**Hero offer (proposed public copy after launch approval):**
> পরিবারের পিঠা-পায়েসের জন্য কুঞ্জবনের ২ কেজি পাটালি গুড়। পণ্যের সম্ভাব্য মূল্য ৳৯৪৯; পরিকল্পিত ডেলিভারি/COD ৳৫০ সহ মোট ৳৯৯৯।

| Pack | Product price | Planned delivery/COD | Planned total |
|---|---:|---:|---:|
| First taste, 500g | ৳269 | ৳50 | ৳319 |
| Home pack, 1kg | ৳499 | ৳50 | ৳549 |
| Family pack, 2kg | ৳949 | ৳50 | ৳999 |

The family pack costs ৳49 less than two individual 1kg packs in a single order under the same delivery assumptions. Lead with the family pack for households, while preserving the smaller first-taste option.

**Proposed bonus:** Three digital recipe cards (pitha, payesh and chira with gur). Create and verify the materials before claiming they are included.
**Proposed risk reducer:** A written, evidence-based wrong/damaged item replacement or refund process. Do not advertise a guarantee until handling, courier costs, eligibility, and terms are confirmed.
**Proposed payment:** COD after operational activation. Do not request money while payment accounts and order handling are not configured.
**Do not use:** false scarcity, fake reviews, undisclosed fees, unproven purity claims, or invented historical prices.

## 4. Pilot economics
Use the assumptions and return-recovery model documented in `pricing-unit-economics.md`. At the proposed pilot price, the 2kg pack leaves approximately ৳173.49 after expected product/packaging cost, before seller-paid freight, advertising, labor, fees, replacement/refund costs, overhead and tax. The ৳50 delivery charge is separate and must be checked against actual courier and COD fees.

**Sensitivity:** If all undelivered items become unsellable, and only 90 of 100 first-attempt deliveries produce sales, expected product/packaging cost per successful 2kg sale is ৳760 / 0.90 = ৳844.44. Before other costs the remainder falls to ৳104.56. This is a sensitivity scenario, not a forecast.

Do not offer free shipping or extra physical product until actual contribution economics support it. Pilot 30–50 dispatches and review acquisition cost per delivered order, gross contribution, return handling, delivery time, complaints, repeat purchases and review rate.

## 5. Path toward 10/10 trust in Bangladesh
1. Verify supplier/source, ingredients, actual pack weight, batch/pack and storage details; confirm applicable labelling and food-safety requirements. Use real photographs and never imply AI/mockup photos are the actual product.
2. Confirm business contact, service area, courier/COD rates, delivery times and published damage/return policy.
3. Build server-side order storage, validated pricing, inventory, restricted admin access, order status and payment verification. Keep sensitive information out of public files. Secure production configuration.
4. Run mobile/desktop checkout, accessibility, performance and SEO tests with a private test environment, without sharing a deployment link.
5. Collect real customer reviews and complaint-resolution evidence following fulfilled pilot orders. Track conversion and contribution margin; improve based on observed customer behavior.

A 10/10 website is not a promise of guaranteed purchases: it requires persuasive communication, demonstrable product quality, reliable fulfillment, and measurable customer trust.


## 6. Offer placement and basket-value opportunities
The Family Pack offer now sits between the brand introduction and product catalog on the home page, and above the pack selector on the Products page. The existing mobile carousel still centers the 1kg pack. The offer leads into a preselected 2kg checkout preview. Three free Bengali recipe cards are available on a dedicated internal page; they are not a buyer-exclusive or paid gift. The product-return policy is still a transparent prelaunch requirement.

**Potential basket-value experiments (not implemented, not approved new SKUs):**
- Optional 500g add-on for gifting or sharing, using the existing pack. If added to a 2kg order at current planned prices the estimated total is ৳1,268 including one delivery charge, subject to courier weight pricing.
- Larger household combination: one 2kg and one 1kg pack, estimated total ৳1,498 including one delivery charge. Test demand and shipping economics before promoting.
- Future seasonal pitha bundles: rice flour or rice products, coconut, chira or similar complementary ingredients. Do not list as products until reliable suppliers, quality, shelf life, packaging, price, actual shipping and contribution have been verified.
- At live checkout, show a single optional add-on with the updated total, no pre-ticked extras, fake scarcity or automatic cart additions. Track attach rate, average delivered order value and contribution per order; compare against a pilot baseline.


### 250g first-taste pack (pricing proposal, 25 December)
Owner clarified packaging costs the same per 250g, 500g and 1kg packet. Model the existing ৳30 packaging ceiling as a fixed ৳30 per pack pending confirmation of actual costs.

- Gur cost: 0.25 × ৳350 = ৳87.50; direct packed cost ৳117.50.
- Expected product/packaging cost using the existing 98% recoverable-unit model: ৳117.50 / 0.98 = ৳119.90.
- Recommended planned standard price: **৳169** (৳676/kg). One standalone pack plus planned ৳50 delivery totals ৳219. Approximately ৳49.10 remains before acquisition, labor, fees, return freight, overhead and tax.
- Optional existing-order add-on pilot: **৳159**, provided actual courier weight and packaging costs still make the order profitable; approximately ৳39.10 remains before those costs. It must be optional and never automatically selected.
- The price ladder stays consistent: 250g ৳169, 500g ৳269, 1kg ৳499, 2kg ৳949. Smaller packs have higher unit prices because the per-packet packaging cost is fixed. Keep the 2kg family pack prominent.
- Under the owner's clarified packaging assumption the 500g base cost is ৳205, and estimated recoverable-unit cost is ৳209.18. Remainder at ৳269 is ৳59.82 before other costs; the old ৳15 packaging estimate should no longer be used for decisions unless actual quotations support it.
- If only 90% of dispatched 250g units are saleable, the expected direct packed cost becomes ৳130.56, leaving ৳38.44 at the standard price. This is a conservative sensitivity check.
- Do not activate a new SKU, checkout price, product image or inventory until the owner confirms the price, exact packaging, labeling, and availability.
