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
- JavaScript syntax checks passed. An alternate local Chromium runtime subsequently passed responsive browser checks at 320, 390, 768 and 1280 pixels (all ten scenes, centered compact mobile header, three pack selections, isolated checkout, product prices and quantity, payment-field visibility, no horizontal overflow or JavaScript page errors). A compositing issue visible in the initial mobile screenshot was fixed by placing the grove directly on the stage, and the kraft label was corrected. New screenshots show actual local browser output. Vercel preview deployment succeeded, but requires account sign-in; the production website has not been updated.

## Owner review changes
The mobile hamburger was replaced with compact center-aligned tabs. Marketing headings and copy are center-aligned; form labels remain readable. Display the approved launch prices (৳269, ৳499, ৳949) alongside planned ongoing regular prices (৳296, ৳550, ৳1,044). This is approximately 10% savings, not exactly 10%; no additional discount is applied at checkout. The owner confirmed the future regular-price intent and asked for production deployment. No unsupported historical-price claims.

## Navigation refinement
The complete 10-scene journey is now on `story.html`, including the existing introduction and sequence. The homepage keeps the hero, products, reviews, order and contact information; story scenes no longer lengthen the landing page. Home, Story, Products and Reviews are the four compact navigation tabs; How to Order and Contact are not tabs. These details remain accessible from the relevant page/footer.
The three page headers use a central emblem between equal-width Bengali and English wordmark columns. Bengali Noto Serif Bengali and English Inter are balanced optically; the existing emblem and brand palette remain unchanged.
The checkout header uses an accessible circle-arrow back link and no redundant Checkout label. A fixed bottom Place Order button points to the same form via the HTML form attribute; reserved page padding keeps all fields and messages reachable. This remains a preview-only checkout.
