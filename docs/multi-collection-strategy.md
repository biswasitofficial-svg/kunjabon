# Kunjabon — heritage-first product architecture

Positioning: an emotionally meaningful regional heritage brand, not a commodity marketplace. Product selection should have a concrete memory, regional craft or cultural occasion, and a documented maker or origin. Homepage leads with the brand, followed by categories, first collection, offer, trust evidence. Each product has a dedicated story plus purchasing details or a clearly marked concept.

## Product opportunity hypotheses
- First: date-palm patali gur. Maintain planned packs and transparent preview; preserve existing recipe and family offer.
- Test a seasonal "শীতের সকাল" kit: gur, a verified regional rice flour, original pitha mold and recipe. Components must be sourced, tested, costed and checked for food compliance. This is a ritual/experience, not just commodity resale.
- Nakshi kantha: original artisan-selected village narrative (trees, boats, rivers), named maker with consent, actual fabric, dimensions and hand-stitch documentation; test smaller wall hangings or baby-safe designs only once materials and safety are validated. Owner's supplied reference images include other brands/artists; no reuse in public catalog without rights and sourcing proof.
- Hoodie: original Bengali typography or custom embroidery inspired by regional memories, not generic apparel; sample size, garment quality, wash and design rights before publishing.
- Regional packaged foods to investigate: Kushtia sesame khaja, Sherpur tulshimala rice, Manikganj hazari gur. These are already sold online; differentiation must come from genuine producer, freshness, packaging, curated stories and verified origin. Do not imply GI certification for Kunjabon unless authorized and verified. Perishable sweets require validated transport and shelf life, so defer.
- Gifts: family ritual packs and maker-produced textile gifts, only with real stock and costs.

Evidence: official Bangladesh GI list reporting https://www.bssnews.net/js-session/398560/news ; online competing listings https://kushtiashopping.com/product/tilerkhaja and https://shop.oursherpur.com/product/tulshimala-rice-buy-online/ ; cultural context for original pitha mold https://bn.banglapedia.org/index.php/নকশি_পিঠা . Competitor listings establish presence, not scarcity, proof of authenticity or demand.

## Implementation
Home, Products, Food, Clothing, Crafts, Gifts, Patali Gur, Hoodie, Nakshi Kantha, About, legacy Story, Recipes, Checkout. Existing story remains at its old URL and appears on the gur product detail page. Each new concept is deliberately non-purchasable until supplier, product photo, price, availability and policy verified. Current cart handles only the three confirmed planned gur packs. No backend/payment/PII changes. When owner connects approved backend, use category/product/variant records, inventory, orders/order_items, explicit fulfillment and payment states; authoritative prices server-side, no service secrets on client. Not a functioning full-stack shop yet.

## Image provenance
- Historical quilt: LACMA public domain, https://commons.wikimedia.org/wiki/File:Kantha_(Quilt)_LACMA_AC1994.131.1.jpg, resized to WebP.
- Documentary photograph of a Bangladeshi craftswoman in 2015: Faizul Latif Chowdhury, CC BY-SA 4.0, https://commons.wikimedia.org/wiki/File:Nakshi_Kantha_craftswoman.jpg, resized to WebP. Neither is Kunjabon product/supplier evidence. Hoodie artwork is a clearly labeled original concept, not an actual garment photo.
- Products page accessible, section-based category buttons (all, food, clothing, heritage, gifts) with all groups visible if JS unavailable. Heritage product cross-listed under Gifts.
