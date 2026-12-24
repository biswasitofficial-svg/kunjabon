# KUNJABON immersive landing page
Approved 24 December 2026. The visual direction combines a centered mobile brand, translucent glass surfaces, natural stage depth, traditional motifs and a sequential journey. Native HTML/CSS/JS, no third-party website builder.

## Section implementation and visual sources
- Hero & product showcase: original CSS 3D-style kraft pouches and wood plinth, using the existing KUNJABON emblem and the owner's supplied kraft packaging print-test board. The flat rectangular patali forms are modeled from the owner's supplied product-shape reference; the competitor branding and any third-party claims are not used. The scene and product pack are concept mockups, not product photos or proof of packaging production.
- Harvest and pour: original SVG. A visual reference consulted was [Sweet sap from date palm](https://commons.wikimedia.org/wiki/File:Sweet_sap_from_date_palm.JPG), CC BY-SA 3.0. No external pixels were copied.
- Boil and set: original SVG. [Date palm jaggery production in Bangladesh](https://commons.wikimedia.org/wiki/File:Date_palm_Jaggery_Jessore_Bangladesh_(DSC00369).jpg) and [Traditional way of making Khejur Gur](https://commons.wikimedia.org/wiki/File:Traditional_way_of_making_Khejur_Gur_(date_palm_jaggery)_at_Gangasagar_02.jpg) were consulted as reference; CC BY-SA 4.0. No photos were embedded.
- Packaging, hub, transport, exhibition, home and pitha: original SVG illustrations. These are conceptual scenes, not documentary photos of actual KUNJABON operation. No unsupported factory claims, invented customer reviews, or competitor product photos.
- The pattern uses original date palm leaf, clay pot, flat jaggery and pitha motifs. The downloaded references are not redistributed. Transparent third-party 3D images of the exact product were not verified; no substitute stock images are used.

## Checkout
The landing page has links to a dedicated checkout.html. Product selection passes the allowed pack key through the URL, with pricing and delivery charge derived locally; 500g ৳269, 1kg ৳499, 2kg ৳949, plus ৳50. No personal data is passed through URLs. The checkout remains front-end only and does not create orders, transmit receipts, or take payment. No digital payment account or gateway was configured. The user requested that the landing page not contain the order form.

## Verification
- Static HTML parser validated unique IDs, local asset and anchor references, the ten chronological scenes, all three product checkout links, exactly one order form (checkout only), and XML parsing of every SVG.
- Node VM test validated product query keys, all three pack prices, quantity calculations, the ৳50 delivery line, digital payment field toggles and preview-only submit feedback. Run `node tests/checkout.test.cjs` from the repository root.
- JavaScript syntax checks passed. Actual visual browser run was blocked because Chromium executable is absent, Playwright browser installation returned 403 and isolated browser cannot reach the local server. Responsive visual validation remains pending on a deployed preview; this is not a live launch claim.
