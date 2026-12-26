# Kunjabon Chocolate Gifts — provisional catalog and packaging
2026-12-26. Owner specifically chose **ordinary milk/dark/nuts chocolate, not jaggery chocolate**, asked to add it inside Gifts, approved provisional prices after competitor research, and authorized the completed frontend release.

## Local benchmark (listed prices when checked, not verified sales)
- [Clove Chocolate accessory listing](https://clovechocolate.com/product-category/accessories/) lists 60 g dark hazelnut, dark roasted almond and milk roasted almond bars at ৳250 each.
- [ChocoYum storefront](https://chocoyumbd.com/) lists medium milk and dark chocolate, 22 g, at ৳50 on sale and ৳80 regular; the dark product is described as compound chocolate. At the sale price it is about ৳136 per 60 g, but composition and packaging may differ.
- [Clove's 12-piece truffle box](https://clovechocolate.com/product/truffle-chocolate/) lists ৳800 (about ৳67/piece).
- [Baker Bees 8-piece truffles](https://bakerbees.com.bd/shop/chocolate-truffle-box/) lists ৳640 (৳80/piece).
- [Clove 15-piece assorted truffles](https://clovechocolate.com/product/luxurious-assorted-truffles-15-pieces/) lists ৳1,300 (about ৳87/piece).

## Owner-approved working prices (not final retail commitments)
| Item | Target format | Provisional BDT |
|---|---:|---:|
| Classic Milk | 60 g | 199 |
| Dark Chocolate | 60 g | 229 |
| Roasted Nuts | 60 g | 249 |
| Assorted Truffle Gift Box | 9 pieces | 749 |

These are initial market-positioning suggestions, not verified profit or supplier quotes. The 60 g pack and nine-piece assortment are target formats, not verified net weights. The gift box sits between the per-piece levels of Baker Bees and Clove premium assortment. No false discount, stock, best seller, origin, certification, nutritional or no-added-sugar claims. No real chocolate purchase action yet. Final costs need chocolate type/quality, filled product weight, packaging, food-grade materials, heat-safe delivery, loss, taxes/fees, shelf life and supplier terms.

## Packaging design
Original four-panel concept generated from the owner's general visual references, not a copy of another brand or a real product photograph. Forest green, ivory, warm bronze, embroidered botanical linework, coherent brand wordmark. The concept was revised against the owner’s official Kunjabon logo and wordmark. Use the exact supplied brand vector and manually proof the Bengali lettering in the final print-ready art. Before manufacturing, confirm actual dimensions, dielines, materials, food labeling requirements, ingredient/allergen declarations, net weight, manufacturer/batch, storage and expiry. The complete mockup was delivered privately to the owner; the four cropped WebP assets on-site are explicitly labeled packaging concepts.

## Frontend implementation
Gifts contains a Chocolate Gifts product card; catalog Gifts filter and bilingual search find the chocolate collection, homepage features the new collection without repeating the existing family offer. Four varieties and provisional prices are visible in `chocolates.html`. FAQ answers clearly explain tentative prices and availability without confusing chocolate with gur, respecting existing fact-based fallback. Product ordering and payment are not active. Existing four categories, 13 pages and gur cart behavior are preserved; a 14th page is included in the static allowlist.

To revise prices before the backend product catalog is integrated, update `chocolates.html` and the matching chocolate answer in `faq.js`; update the starting price on the current home, product and gift cards. Re-test search and FAQ. In production with real transactions, move these into one validated database catalog and authoritative server-side pricing.
