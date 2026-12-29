# AATHEIA – Launch readiness

> **Version 2 note, 29 December 2026:** the landing page described here has been replaced; see `docs/v2-landing-page.md`. Sections 1–3 describe Version 1. The price is now ₹1,499 everywhere (it was $16.16). Section 5, the missing backend, still applies in full.

Status as of 7 December 2026. Companion file: `docs/question-inventory.md` (every question, option and display rule).

## 1. Design system

All tokens live in `:root` in `src/styles/aatheia.css`; the homepage (`home-top.css`, `home-bottom.css`) and the quiz (`quiz.css`) read from them.

| Area | Rule |
|---|---|
| Fonts | Existing system stack, unchanged. Weights: 200–300 display, 400 body, 500 card titles, 600 buttons/labels. |
| Type scale | `--text-2xs` 11px (uppercase labels only) · `xs` 12 · `sm` 14 · `base` 16 · `md` 16–19 · `lg` 18–24 · `xl` 24–38 · `2xl` 34–76 (section headings) · `3xl` 44–118 (hero) |
| Headings | `.h.h2` for every section heading, italic `<em>` in brand blue for the second line. Cards use `h3` at `--text-md`/500. One `h1` per page; no skipped levels. |
| Labels | `.eb` eyebrow: 12px, 0.2em tracking, uppercase, `--blue-ink` on light, `--blue` on dark. |
| Colour | Existing palette. Added `--blue-ink` (#4d6686), a deeper shade of the brand blue used only for small text on light backgrounds (AA contrast 4.6–5.5:1; the original blue was 2.9–3.4:1). |
| Radius | `--r-sm` 8px chips/small controls · `--r-md` 16px cards and photos · `--r-lg` 24px feature panels · pill for buttons. |
| Surfaces | 1px `--line` borders; one soft `--lift` shadow for raised/hovered cards; `--shadow-sm` for quiz cards. |
| Spacing | `--sec` section padding (64–148px), `--pad` page gutter, `--gap-card` 16px. |
| Buttons | `--btn-h` 48px, `--btn-h-lg` 52px (quiz, pricing). Hover: lift + soft shadow. Press: scale 0.98. |

## 2. Motion system

| Layer | Tool | Timing |
|---|---|---|
| Page scroll | Lenis (wheel/trackpad only; touch stays native), driven by GSAP's ticker, paused while any dialog is open, off for reduced motion | lerp 0.11 |
| Section reveals | GSAP ScrollTrigger batch, once, opacity + 22px rise | 0.8s `power2.out`, 0.08s stagger |
| Signature moments | Process line fill (scrubbed), personalisation flow, sample-guide page turn, CTA portrait reveal, heading word reveal | 0.55–1.1s |
| Quiz | Screen slide/fade + staggered answer cards (first 12, opacity/transform only) + selection pop | 0.32s / 0.4s |
| Micro-interactions | CSS transitions on `--ease` (cubic-bezier .2,.7,.2,1) | `--t-fast` 0.2s / `--t-med` 0.4s |

Rules: transform and opacity only; nothing pinned or scroll-jacked; every GSAP context is reverted on unmount; `prefers-reduced-motion` disables Lenis, reveals, autoplay and the marquee.

## 3. Test report (rendered in Chromium via Playwright)

| Area | Result |
|---|---|
| Viewports 360, 375, 430, 768, 820, 1024, 1440, 1920 | No horizontal overflow, no off-screen text or buttons, no broken images |
| Console / network | No errors, no failed requests |
| Navigation | All 5 menu links (desktop + mobile menu) land 76px from the top, directly under the header; scroll-spy underline follows the section |
| CTAs | Hero, sticky bar, quiz intro, pricing, final CTA all open the quiz |
| Carousels | What's inside chapters, colour palettes, accessories, Closer Look: dots, arrows, swipe; no autoplay |
| Testimonials | Phones: continuous seamless loop, drag to move, no pause button. Tablet/desktop: arrow-driven row. Quotes never clipped |
| PDF sample | Next/previous, 29 thumbnails, swipe, full-screen view with keys and Escape |
| FAQ | One answer open at a time, topic filters, 56px+ touch targets |
| Policies | Footer and section links open the right policy; tabs switch between all seven |
| Quiz – routing | Two phases per the live questionnaire PDF. Masculine 16–22 before payment / 6–20 after; Feminine 15–21 / 6–18. Before-payment questions → name & email (+ review/edit) → offer → 7 guided photos → after-payment questions → final review → submit, tested end to end on both paths |
| Quiz – behaviour | Back/Continue, validation messages, answer persistence, resume after reload, edit from summary (asks newly applicable questions), path switch clears the other path's answers, Enter submits number fields |
| Quiz – layout | Every screen checked at phone, tablet and desktop sizes, including keyboard-open on phones |
| Contact, photos, final review | Name/email validation; recap edit returns to recap; JPEG/PNG/WebP only, preview, confirm, replace; additional delivery email with validation, confirm/cancel; edits from the final review return to it |
| Reduced motion | Content fully visible, no smooth scroll, marquee becomes a normal scroller |

## 4. Production-readiness checklist

### Done in this release
- [x] TypeScript strict build passes (`tsc -b && vite build`), minified assets.
- [x] Quiz and policy dialogs load on demand; quiz code prefetched when the browser is idle.
- [x] Quiz entry image 1.8 MB PNG → 56 KB WebP. Hero image preloaded with high priority.
- [x] Title, meta description, canonical, Open Graph/Twitter card (`/og-image.jpg`), theme colour, favicon (SVG + Apple touch icon).
- [x] `robots.txt` and `sitemap.xml`.
- [x] Organization structured data with only verified facts (name, URL, email, Mumbai address).
- [x] One `h1`, no skipped heading levels, every image has alt text, every button has an accessible name, visible focus rings, AA contrast for small labels.
- [x] No API keys or secrets in the client. The only setting is `VITE_API_BASE_URL`.
- [x] No fake success states: photo upload and payment clearly say they are not connected.
- [x] One central price (`PRICE` in `src/data/pricing.ts`): every customer-facing price (hero, info strip, pricing, FAQ, quiz checkout, meta description) shows $16.16 USD. No ₹/INR appears anywhere in the interface.

### Needs a decision or content from you
- [ ] **Payment currency:** the site displays $16.16 USD only. When the payment gateway is set up it must charge exactly $16.16 in USD (Razorpay needs international payments enabled for USD), or the displayed price must change first. The unused developer type `PaymentOrder` in `src/types/index.ts` still describes an INR order (149900 paise); update it when the real checkout is built. It is not shown to customers.
- [ ] **Domain:** canonical, Open Graph and sitemap assume `https://aatheia.com/`. Change these in `index.html`, `public/robots.txt` and `public/sitemap.xml` if the site goes live elsewhere.
- [ ] **Placeholder policy copy:** several lines are still worded as pre-launch notes and must be replaced with final text (not invented by us):
  - "Before you start": privacy, refunds and "Official business identity… will be shown here before launch".
  - FAQ: revisions ("should be confirmed in the published service terms"), personal data, refunds.
  - Photo step: "Aatheia must publish its verified photo access, storage and deletion policy…".
- [ ] **Storage wording:** the Privacy policy says answers are saved in the browser's *local storage*; the site actually uses *session storage* (cleared when the tab closes). Align the policy or the code.
- [ ] **Testimonials:** confirm written permission to publish each customer photo and quote.
- [ ] **Unused files** (not loaded by the site, safe to delete): `public/assets/categories/*` except `aatheia_fragrance.webp`; `public/assets/images/i3, i5, i6, i7.jpg`; `public/assets/quiz/quiz-entry-refined-v2.png` (replaced by the `.webp`).

## 5. Backend and integrations still required

Nothing below exists yet. `src/services/aatheiaApi.ts` defines the client-side calls, but no server answers them and the site does not call them.

| Capability | Needed |
|---|---|
| Questionnaire submission | "Submit for review" currently shows a preview confirmation stating nothing was sent. Needs the API endpoint + database to store answers, contact and delivery emails against an order |
| Photo submission | The quiz now collects the seven guided photos in the browser (type/size checks, preview, confirm, replace). Still needed: signed-URL upload to private storage, retention/deletion job, published photo policy |
| Payment | Payment gateway able to charge USD (e.g. Razorpay with international payments, or Stripe), keys **on the server**, order creation, webhook-verified confirmation |
| Order management | Order records, statuses, the 48-hour delivery clock (from payment + complete submission) |
| Guide production + delivery | Internal workflow to produce the PDF; time-limited download link or email delivery |
| Revisions | Request intake (form or email), tracking of the one free revision |
| Customer communication | Transactional email (order confirmation, photo reminders, delivery, revision) via a provider such as Postmark/SES |
| Analytics/consent | Only if wanted; the cookie policy must be updated first |
