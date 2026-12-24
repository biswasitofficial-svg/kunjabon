# KUNJABON — Task 05: Single-Page Landing Page Wireframe & Copy

**Status:** Approved content and UX blueprint; ready for Task 06 implementation  
**Project:** KUNJABON (কুঞ্জবন)  
**Initial product:** Rajshahi-origin date palm patali gur  
**Pilot market:** Cumilla, Bangladesh  
**Audience:** Families and premium food/gift buyers

## 1. Experience rules

- Build one responsive landing page first; do not expand into a multi-page store yet.
- Build directly with code. No third-party website builder.
- Website structure, navigation, buttons, labels, form controls and checkout UI use English.
- Customer-facing marketing/storytelling copy uses natural Bengali.
- Mobile-first, fast, accessible and optimized for direct orders.
- Keep all product, price, payment and delivery information transparent.
- Use real product photos for the purchasable gur. Lifestyle photos may support the story but must not be presented as the actual product.
- Do not invent customer reviews, certifications, lab results, stock counters, health benefits, purity claims or delivery guarantees.
- WhatsApp contact must remain visible and usable; the actual number/link is a launch blocker until supplied.

## 2. Brand system to apply

### Approved logo direction
The user has approved the current KUNJABON logo artwork as the final design direction. Preserve the uploaded approved icon and wordmark; do not redesign it.

### Colour tokens
| Token | Hex | Use |
|---|---|---|
| Forest Green | #183D2B | Header, primary CTA, key headings |
| Moss Green | #647B45 | Secondary accents, badges, botanical details |
| Natural Cream | #F2E9D8 | Main background and breathing space |
| Chocolate Brown | #493020 | Supporting text and warm details |

The main icon uses only Forest Green and Moss Green. Cream may appear as negative space/background. Chocolate Brown is supporting brand colour, not a third icon colour.

### Typography
- English UI: Inter or Manrope.
- English editorial headings: DM Serif Display or Cormorant Garamond.
- Bengali copy: Noto Sans Bengali; use Noto Serif Bengali sparingly for editorial emphasis.
- Test Bengali conjuncts and line breaks on Android and desktop.

## 3. Landing-page structure and draft copy

### Section 01 — Header / Navigation
**UI labels (English):** Home · Our Story · Products · How to Order · Contact  
**Primary button:** Order Now  
Logo: approved KUNJABON horizontal lockup.

Mobile: compact header with logo, menu control and visible Order Now action.

### Section 02 — Hero
**Bengali headline:**  
“বাংলার ঐতিহ্য, প্রাকৃতিক স্বাদের আপন ঠিকানা।”

**Bengali supporting copy:**  
“রাজশাহীর খেজুরের গুড়ের স্বাদ পৌঁছে যাক আপনার পরিবারের প্রতিদিনের খাবারে। যত্নসহকারে বাছাই করা পণ্য, সুন্দর প্যাকেজিং আর সহজ অর্ডার—সব এক জায়গায়।”

**UI buttons:** Order Now · Explore Products

Hero visual: real, approved product photograph. Supporting date-palm grove imagery may be used separately. Do not depict generated gur as the exact purchasable product.

### Section 03 — Brand Story
**Heading (Bengali):** “শেকড়ের টানে, স্বাদের যত্নে”

**Copy:**  
“কুঞ্জবন—বাংলার প্রকৃতি, ঐতিহ্য আর আপন স্বাদের প্রতি ভালোবাসা থেকে গড়ে ওঠা একটি দেশীয় ব্র্যান্ড। আমাদের যাত্রা শুরু হচ্ছে খেজুরের গুড় দিয়ে। প্রতিটি অর্ডারে আমরা গুরুত্ব দিই পণ্যের বিবরণ, প্যাকেজিং এবং নির্ভরযোগ্য সেবাকে।”

Do not imply direct producer relationships, farm ownership or verified sourcing standards unless evidence is provided.

### Section 04 — Featured Products
**Heading (Bengali):** “আপনার পছন্দের পরিমাণ বেছে নিন”

Display three product cards:
1. 500g — ৳269
2. 1kg — ৳499
3. 2kg Family Pack — ৳949

These are proposed pilot selling prices, not a permanent price guarantee. Confirm current stock and actual packaging cost before publishing. Clearly show net weight and product form once verified.

**Card UI:** Product image · Weight · Price · View Details · Add to Order

### Section 05 — Why KUNJABON
**Heading (Bengali):** “কেন কুঞ্জবন?”

Use only supportable points:
- “বাংলার ঐতিহ্যবাহী স্বাদের প্রতি ভালোবাসা”
- “পরিষ্কার পণ্যের বিবরণ ও নির্ধারিত ওজন”
- “যত্নসহকারে প্যাকেজিং”
- “সহজ অর্ডার ও সরাসরি যোগাযোগ”

Do not claim “100% pure”, “chemical-free”, “organic”, “lab-tested” or health benefits without reliable evidence.

### Section 06 — Origin & Product Story
**Heading (Bengali):** “রাজশাহীর খেজুরের গুড়”

**Copy:**  
“খেজুরের গুড় বাংলার শীতকালীন ঐতিহ্য ও ঘরোয়া খাবারের এক পরিচিত স্বাদ। কুঞ্জবনের প্রথম পণ্য সেই পরিচিত স্বাদকে সুন্দরভাবে আপনার কাছে পৌঁছে দেওয়ার একটি উদ্যোগ।”

Use “Rajshahi-origin” only to the level supported by supplier documentation. Do not invent a producer, village, date, harvest or process story.

### Section 07 — Order & Payment
**Heading (Bengali):** “অর্ডার করা এখন আরও সহজ”

**UI steps (English):**
1. Choose Product
2. Enter Delivery Details
3. Select Payment Method
4. Confirm Order

**Payment methods to support in the UI:**
- Cash on Delivery (COD)
- bKash
- Nagad
- Rocket
- Bank Transfer
- Other locally available methods only when configured and verified

For manual digital payments, show only administrator-configured account details and QR codes. After payment, collect:
- Sender Number
- Transaction ID (if available)
- Payment Screenshot / Receipt (required for manual verification)

Show a clear notice: “Your order will be confirmed after payment verification.” Never display invented account numbers, QR codes or gateway status.

**Delivery/COD:** Current planning assumption is ৳50, paid separately by the customer. Display it clearly before final order confirmation and verify the courier's actual charge before launch.

### Section 08 — Order Form
**UI labels (English):**
- Full Name
- Phone Number
- Delivery Address
- Area / City
- Select Product
- Quantity
- Payment Method
- Transaction ID
- Sender Number
- Upload Payment Receipt
- Order Notes
- Place Order

Form behaviour:
- Transaction ID, sender number and receipt fields appear only for manual digital payment methods.
- COD does not show digital payment proof fields.
- Validate required fields and phone number.
- Show order summary with product subtotal and separate ৳50 delivery/COD charge.
- Do not claim an order is confirmed until the order is successfully saved and the required payment verification is complete.

### Section 09 — Customer Feedback
Do not show fabricated testimonials, star ratings or review counts. Keep this section hidden until genuine customer feedback is collected with permission. The initial page can instead use a simple “Questions before ordering?” contact strip.

### Section 10 — FAQ
Draft questions (Bengali answers):
- “কোন কোন পরিমাণে গুড় পাওয়া যাচ্ছে?”
- “কীভাবে অর্ডার করব?”
- “কোন কোন পেমেন্ট পদ্ধতি আছে?”
- “ডেলিভারি চার্জ কত?”
- “পণ্য ক্ষতিগ্রস্ত অবস্থায় পৌঁছালে কী করব?”
- “কুঞ্জবনের সঙ্গে কীভাবে যোগাযোগ করব?”

Do not publish delivery timelines, return windows or refund promises until operational policy and courier terms are confirmed.

### Section 11 — WhatsApp & Contact
**Heading (Bengali):** “কোনো প্রশ্ন আছে? আমরা কথা বলতে প্রস্তুত।”

**Supporting copy:**  
“পণ্য, অর্ডার বা পেমেন্ট সম্পর্কে জানতে WhatsApp-এ আমাদের মেসেজ করুন।”

**UI button:** Chat on WhatsApp

Provide a persistent WhatsApp floating action on mobile and desktop. Actual WhatsApp number and click-to-chat URL are required before release. “Anytime” means customers can send a message at any time; do not promise instant human replies unless staffed.

### Section 12 — Footer
**UI labels (English):** About KUNJABON · Contact · Order Policy · Privacy Policy · Terms  
**Bengali sign-off:** “কুঞ্জবন — বাংলার শেকড়ে, আপনার আপন স্বাদে।”

Include only verified business contact, service area and social links.

## 4. Checkout and operational rules

- Initial service area: Cumilla pilot. Do not accept nationwide orders until delivery operations are validated.
- Customer bears the ৳50 COD/delivery planning charge; show separately.
- Unit-economics planning assumption: combined damage + return rate 10% of dispatched orders; estimated physical damage 2%; undamaged returns 8% and potentially resalable only after checking seal, handling, storage and food-safety suitability.
- The 10% planning assumption is internal financial modelling, not a customer-facing claim.
- Define and publish a customer-friendly damaged-parcel reporting and resolution policy before launch.
- Do not resell returned food unless package integrity, storage history and food-safety suitability are confirmed.
- Manual payments require administrator verification. Do not imply automatic payment confirmation.
- Keep payment account details, QR images, WhatsApp number, contact details and service-area configuration editable rather than hardcoded into the page.

## 5. Visual layout guidance

- Use Natural Cream as the dominant background.
- Use Forest Green for navigation, headings and primary CTA.
- Use Moss Green for small accents only.
- Use Chocolate Brown for secondary copy and warm packaging details.
- Keep generous whitespace, clear typography and restrained botanical details.
- Product cards should be simple, image-led and easy to scan.
- Use a clear mobile order path: Hero CTA → Products → Order Form.
- Avoid generic e-commerce clutter, popups, fake urgency and excessive animations.

## 6. Responsive and accessibility acceptance criteria

- Mobile widths: 360px and 390px.
- Tablet: 768px.
- Desktop: 1280px and wider.
- No horizontal overflow.
- Buttons and form controls are keyboard accessible with visible focus.
- Text contrast should meet WCAG AA where practical.
- Bengali text must render correctly, including যুক্তাক্ষর.
- Product images need meaningful alt text.
- Order form must show inline validation and a clear success/error state.
- Test COD and each configured manual payment method separately.

## 7. Launch blockers / details to obtain

1. Actual WhatsApp number and business contact details.
2. Verified bKash, Nagad, Rocket and bank account details/QR codes.
3. Actual product photos and approved packaging photos.
4. Confirmed product weight, form, storage instructions and supplier evidence for origin.
5. Courier charge confirmation and supported Cumilla delivery areas.
6. Customer-facing damaged/incorrect-item reporting and resolution policy.
7. Final packaging quotation and actual available stock.

## 8. Task 05 completion definition

Task 05 is complete when:
- The single-page section order and copy are documented.
- English UI / Bengali marketing-copy rule is applied consistently.
- Product offers, payment flow, COD charge and WhatsApp placement are specified.
- Unverified claims and missing business details are clearly marked as blockers.
- The blueprint is committed to the KUNJABON GitHub repository.

**Next task:** Task 06 — Build the responsive landing page directly with code using this approved blueprint.
