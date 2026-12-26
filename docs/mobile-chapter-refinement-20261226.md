# Mobile chapter refinement — 26 December 2026

Owner feedback: each homepage section should occupy the usable phone viewport between the header and bottom navigation, with centred content and no next-section bleed. Cards should remain image-led, prices clear, writing natural; use coherent soft gradients and the same rounded icon family. Secondary pages need a back action; selected navigation icons are solid with a small rounded pill.

Implemented:
- 14 distinct homepage chapters, independent vertical scroll area between the header and bottom tabs (mobile); scroll snap at chapter starts, with overflow permitted for genuinely expanded content or larger text. Desktop stays as a conventional page.
- Category chapter combines quick browse, search and category-specific SVG icons. Selected products now show real catalogue cards instead of a search-only placeholder.
- Fixed-size hero carousel surface at each responsive width. Photos fill the visual frame irrespective of source aspect ratio. Small arrows, dots and accessible pause/play icon; no repeated launch note below the slider.
- Winter pack scroller: family 2 kg ৳949 (৳49 less than two 1 kg packs at ৳499 each), 1 kg ৳499, 500 g ৳269. Only the 2 kg comparison is a saving. Delivery remains ৳50; no false promotion or checkout submission. Package concepts are fitted without clipping.
- Consistent original embroidered diagonal motif and softly blended forest/sage/cream gradients. No blur over readable text or product photography. Prices are emphasised in a dark terracotta tone on light surfaces and gold on dark.
- Plain customer-facing prices replace repetitive internal "proposed" wording; owner has supplied/approved display prices, actual stock, materials and fulfilment are not confirmed, order/payment remains unavailable. Design photos are still identified as such and historic photo credits preserved. Safety, allergen and material information is not asserted before verification.
- Same four tab destinations; selected pill wraps a single filled icon, others rounded outline icons. All 17 secondary pages have a contextual back button with a safe same-site history action and fallback category URL.
- Existing logo and bilingual settings retained. No backend, messaging, payment, external integrations or data changes.

Responsive chapter verification (browser): 14/14 homepage chapters equal the actual usable viewport height at 390×720 (597 px), 360×640 (517 px), and 412×844 (721 px). Root document scroll is zero outside the internal scroller. Navigation remains at the screen bottom; previous and next chapters do not intrude at the tested snap positions. Expanded FAQ content can still be read without clipping.
