# Visual chapter separation & authentic editorial photographs (25 Dec 2026)

Owner requested that each section have a visibly distinct beginning/end and real-life imagery, with a rural-production-to-enjoyment narrative. Supabase/backend remain out of scope. Referenced owner-supplied packaging and design examples for a nature-inspired palette, editorial rhythm and prominent image-led chapters; other brands' artwork and product claims were not copied or republished.

Implemented: full-width forest hero, cream family offer, clean white product catalogue, dark forest trust block, sage ordering section, chocolate checkout preview CTA, white FAQ and sage contact. Distinct numbered chapter headings, spacing, and simplified section backgrounds; mobile centered 1kg carousel preserved. Photo credits are placed visibly beneath each image. Photos are representative documentary photographs, not evidence of Kunjabon's own suppliers, product or purchasers. The real client/family eating scene should be captured with consent after product photography or pilot sales; do not invent customers.

## Photo source and credit
Each asset is resized and encoded as WebP from the licensed Wikimedia Commons original. CC BY-SA 4.0 applies to the photo and its resized variant; source/author/license credited next to every display, no implied endorsement. Source files:
- date-palms.webp — [বাংলাদেশের খেজুর গাছ.jpg](https://commons.wikimedia.org/wiki/File:বাংলাদেশের_খেজুর_গাছ.jpg), Masum-al-Hasan Rocky, 28 Dec 2020; CC BY-SA 4.0.
- date-process.webp — [Date palm Jaggery Jessore Bangladesh (DSC00369).jpg](https://commons.wikimedia.org/wiki/File:Date_palm_Jaggery_Jessore_Bangladesh_(DSC00369).jpg), NIslamPhoto, 25 Dec 2020; CC BY-SA 4.0. Specifically labelled Jessore, not Rajshahi or Kunjabon supplier.
- date-payesh.webp — [খেজুরের গুঁড়ের পায়েস, দিনাজপুর (2).jpg](https://commons.wikimedia.org/wiki/File:খেজুরের_গুঁড়ের_পায়েস,_দিনাজপুর_(2).jpg), Dolon Prova, 10 Feb 2024; CC BY-SA 4.0. Serving example, not our product.
- pitha-fair.webp — [পিঠা উৎসব.jpg](https://commons.wikimedia.org/wiki/File:পিঠা_উৎসব.jpg), আশরাফুল নয়ন, 11 Feb 2020; CC BY-SA 4.0. A cultural festival, not our customer or promoter.

License URL: https://creativecommons.org/licenses/by-sa/4.0/

## Verification
- Local static build contains exactly 43 allowed files; docs and tests remain excluded.
- Node checkout test passed. Chromium five routes x four screen sizes: no broken images, duplicate IDs, missing H1, horizontal overflow, JavaScript errors or failed requests. Existing family-pack totals, 500g add-on, cart persistence, mobile initial carousel/dot selection and payment-disabled state pass.
- After photo attribution CSS correction, axe-core WCAG 2/2.1 A/AA automated subset found zero violations on five pages at 390px and 1440px; no overflow. Inspected mobile/desktop hero and sections. Real product photography, verified source/batch, and operational checkout remain pending. A real-life style isn't a substitute for actual product proof.