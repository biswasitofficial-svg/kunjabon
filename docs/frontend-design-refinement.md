# Frontend design refinement — 25 December 2026

Scope approved by owner: make frontend as polished as possible before connecting Supabase. Supabase and backend were not modified. No active checkout, order, payment or customer data collection. No new SKU or price change.

## Design
- Bengali-first editorial alignment, one principal CTA, prominent preview status and packaging concept label.
- Pack cards show a single planned price and concrete use cases (family, daily use, first taste); existing price points, family offer and centered 1kg mobile carousel preserved.
- Empty review cards and generic promises replaced with an evidence-oriented trust section; genuine customer feedback will appear only after fulfilment. Old review anchor retained.
- Checkout delivery form collapsed and clearly identified as disabled; existing preview cart and payment-option review preserved.
- Authentic product photos, verified labeling and batch details still needed; do not imply illustration is a photo.
- Self-hosted SIL Open Font License font files for Noto Sans Bengali, Noto Serif Bengali, Inter and DM Serif Display, distributed with package licenses. No Google Fonts external request. Appended font cache rule.
- Vercel builds now copy only an explicit customer-facing file allowlist to dist, excluding repository documentation, economics, tests and config. This is not a repository privacy change: repository remains public per owner. Previous deployment snapshots may remain accessible; do not share them.

## Verification
- The build includes exactly 38 allowed public files and the local web server returned 404 for the internal audit document.
- Node cart test passed; Chromium on built output: all five pages at 360/390/768/1440, no horizontal overflow, uncaught JavaScript errors or failed requests. Local font loaded. 1kg initial carousel and 2kg dot; family CTA, optional 500g add-on, correct single delivery fee, cart persistence, payment-dialog open/close; COD and bKash unavailable; all delivery inputs disabled. Checked visible mobile and desktop hero and mobile product and trust views.
- After a footer label correction, all 5 routes tested at 390 and 1440 with axe-core WCAG 2/2.1 A/AA subset: 0 detected violations. This is not a full accessibility certification. Manual real-device and production checks remain.
- Local Lighthouse scores from prior revision recorded in prelaunch-audit-buyer-strategy.md; do not infer actual Bangladesh network or production metrics.

## Release boundary
This branch is a polished public-site preview, not a launched store. Production deployment still needs domain verification; owner will connect Supabase later. Do not enable personal-data collection or real payment without verified backend, customer-facing policies, and operational checks. No link has been sent in chat.