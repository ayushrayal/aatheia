# Version 2 landing page

The client-approved design, built as React + TypeScript. It is the page that loads at `/`. The original quiz opens on top of it.

## Run it

```
npm install
npm run assets:v2    # once: copies the V2 photos and hero film into public/assets/v2
npm run dev          # http://localhost:5173
npm run build        # type-check and production build into dist/
npm run preview      # serve the production build
```

Until `assets:v2` has run, the photos load from https://aatheia.com, as in the approved HTML file. **Run it and rebuild before this version replaces the site at aatheia.com**, otherwise the page would ask itself for images it does not have. The build prints a warning while they are still remote.

## Where things are

| What | Where |
|---|---|
| Page and sections | `src/components/landing/` (`LandingPage.tsx` puts them in order; `parts/` holds the eight "What's inside" panels) |
| Text and image choices | `src/data/landing/` |
| Scroll-driven motion | `src/lib/landing/` (`storyEngine`, `readerEngine`, `railEngine`, `reviewsEngine`, `marqueeEngine`, `fanEngine`) |
| Styles | `src/styles/landing/`, all scoped to `.lp`. `responsive.css` must stay last |
| Shared colours and dialog buttons | `src/styles/aatheia.css` |
| Quiz | `src/components/QuizModal.tsx`, `src/components/quiz/`, `src/data/questionnaire/`, `src/hooks/useQuizFlow.ts` |
| Price (page and quiz checkout) | `src/data/pricing.ts`, plus the meta description in `index.html` |
| Version 1 | git tag `landing-v1`, and `_archive/landing-v1/` |

## Behaviour worth knowing

- Every "Get my style guide" button opens the quiz. "Continue my guide" reopens it where the visitor left off in this browser tab.
- `/?for=her` opens the page on her version.
- `/#refunds`, `/#privacy`, `/#terms`, `/#delivery`, `/#contact`, `/#cookies` and `/#about` open that policy directly.
- `cta_click`, `guide_page` and `switch_view` are pushed to `dataLayer`. Nothing is sent anywhere until a tag manager is added to `index.html`.

## Differences from the approved HTML

- Choosing another haircut in "What's inside" no longer collapses the picture.
- The beard comparison can be dragged. In the HTML a text layer covered it.
- With reduced motion on, the sideways section lines up exactly (it was about 40px off).
- Start buttons, "Continue my guide" and policy links stay in this app instead of going to the previous website.

## Changes requested on 29 December 2026

- Price ₹1,999, as the live checkout charges in India.
- Reviews: the "1 of 8" count is gone.
- Price section: the guide pages are dealt to the front one after another.
- Phones: the whole brow page is shown and can be enlarged; the example photos move by themselves and can be dragged; the line beside the five steps fills with the scroll; the person stays in the last picture; the accessories picture runs edge to edge; the fragrance text is lighter.
- Refund policy updated to the live wording of 22 December 2026.
- Scroll animations measure again whenever the page changes height. Before, a phone browser that resized its window (in-app browsers do) made them run too early.
- The questionnaire was compared with the live site: all 49 questions, their options, order and conditions are the same.
