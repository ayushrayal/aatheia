# AATHEIA questionnaire map

Generated from `src/data/questionnaire/`. Source of truth: the reference questionnaire on aatheia.com (inventory `D77-age-measurements-2`).

- Question wording, helper lines and options: `catalog.ts`
- Order for each path: `sequences.ts` (men’s and women’s listed separately)
- Conditional rules: `branching.ts`
- Images: `images.ts`. Option photos live in `public/assets/quiz/options/<key>.jpg`; question artwork in `public/assets/quiz/`. Replace a file with one of the same name to change an image.

## Men’s questionnaire

### Before checkout

**1. S01 · Styling path** — Your direction

> Which styling feels most like you?

Helper: Choose the style you most identify with.

Type: single · Shown: Everyone. Selects the men’s or women’s question, garment, length and accessory sets.

Question artwork: `quiz-entry-refined-v2.png`

| Option | Image file |
|---|---|
| Masculine styling (stored as “Men’s”) | `quiz-entry-refined-v2.png` (left half) |
| Feminine styling (stored as “Women’s”) | `quiz-entry-refined-v2.png` (right half) |

**2. AGE01 · Age** — Your direction

> How old are you?

Helper: Styling should fit your stage of life and your preferences.

Type: age · Shown: Everyone. Required whole number of years.

**3. C01 · Change tolerance** — Your direction

> How much change would you feel comfortable with?

Helper: Your pace shapes the suggestions across your whole look.

Type: single · Shown: Everyone.

Question artwork: `quiz-entry.png` (left half)

| Option |
|---|
| Small refresh |
| Noticeable change, still me |
| Open to a big change |
| Not sure |

**4. C04 · Occasions** — Your direction

> Which of these are part of your life?

Helper: Choose all that are part of your life.

Type: multi · Shown: Everyone. Work → O01. Evenings → E01 (and E02 later). Gym → X01, X02 later.

Question artwork: `quiz-entry.png` (left half)

| Option |
|---|
| Everyday casual: friends, lunch and errands |
| At home |
| Work or formal occasions |
| Evenings, outings or parties |
| Gym or exercise |

**5. O01 · Work/formal setting** — Your direction

> Does your workplace or formal occasion have a dress code?

Helper: The dress code sets the boundaries; the details make it yours.

Type: single · Shown: Only when C04 includes “Work or formal occasions”.

Question artwork: `office.png`

| Option |
|---|
| No special rules |
| Casual |
| Business casual |
| Formal |
| Uniform or specific rules |
| Not sure |

**6. E01 · Outing dressiness** — Your direction

> When you go out, what would you feel comfortable in?

Helper: Choose the levels of dressiness you would enjoy.

Type: multi · Shown: Only when C04 includes “Evenings, outings or parties”.

Question artwork: `evening.png`

| Option |
|---|
| My usual casual clothes |
| A little more dressed up |
| A dressier evening outfit |
| Depends on the occasion |

**7. C02 · Weather** — Your direction

> What weather should these outfits work in?

Helper: This shapes fabrics and layers for the conditions you dress in.

Type: single · Shown: Everyone.

Question artwork: `quiz-entry.png` (left half)

| Option |
|---|
| Hot and humid |
| Hot and dry |
| Mild |
| Cold |
| Mixed seasons |
| Not sure |

**8. B04 · Current clothing problems** — Your fit

> Where do your clothes tend to miss the fit?

Helper: Think about the clothes—not anything you need to change about your body.

Type: multi · Shown: Everyone. Women’s path shows “Chest/bust” instead of “Chest”.

Question artwork: `quiz-fit.png` (left half)

| Option | Image file |
|---|---|
| Shoulders | `options/fit-0.jpg` |
| Chest | `options/fit-1.jpg` |
| Waist | `options/fit-2.jpg` |
| Hips or seat | `options/fit-3.jpg` |
| Thighs | `options/fit-4.jpg` |
| Sleeve length | `options/fit-5.jpg` |
| Trouser length | `options/fit-6.jpg` |
| Nothing in particular | — |
| Not sure | — |

**9. C05 · Fit comfort** — Your fit

> How close or loose would you be comfortable wearing clothes?

Helper: Choose the amount of room that feels comfortable. We’ll work out the cuts and combinations.

Type: multi · Shown: Everyone.

Question artwork: `quiz-fit.png` (left half)

| Option |
|---|
| Close to the body |
| A little room |
| Loose |
| Very loose |
| Different for different clothes |
| Not sure |

**10. C06M · Men’s coverage exclusions** — Your fit

> Which of these do you NOT feel comfortable wearing?

Helper: Select only sleeves, necklines or lengths you do NOT feel comfortable wearing. Unselected does not mean preferred.

Type: coverage_groups (exclusions — may be left empty) · Shown: Men’s path only. Exclusions only.

Question artwork: `quiz-fit.png` (left half)

| Option | Image file |
|---|---|
| Sleeveless | `options/fit-correction-0.jpg` |
| Short sleeves | `options/fit-correction-1.jpg` |
| Long sleeves | `options/fit-correction-2.jpg` |
| Closed neck | `options/fit-correction-3.jpg` |
| Open collar | `options/fit-correction-4.jpg` |
| Shorter shorts | `options/fit-7.jpg` |
| Longer shorts | `options/fit-8.jpg` |
| Full trousers | `options/fit-9.jpg` |
| Nothing to rule out | — |

**11. C07 · Fabric and restriction** — Your fit

> Anything you find uncomfortable in clothes?

Helper: Choose what you’d like us to avoid.

Type: multi (exclusions — may be left empty) · Shown: Everyone. Exclusions only.

Question artwork: `quiz-fit.png` (left half)

| Option |
|---|
| Clingy fabric |
| See-through fabric |
| Scratchy fabric |
| Heavy layers |
| Tight waistbands |
| Restrictive sleeves or legs |
| None |
| Not sure |

**12. C08 · Colour and pattern exclusions** — Your fit

> Which of these do you NOT feel comfortable wearing?

Helper: Select colours or patterns you do NOT feel comfortable wearing.

Type: multi (exclusions — may be left empty) · Shown: Everyone. Exclusions only.

Question artwork: `quiz-entry.png` (left half)

| Option | Image file |
|---|---|
| Plain colours | drawn colour study (no file) |
| Subtle patterns | drawn colour study (no file) |
| Bright colours | drawn colour study (no file) |
| Large prints | drawn colour study (no file) |
| Not sure | — |
| Nothing to rule out | — |

**13. G01M · Men’s tops** — Your fit

> Anything you NEVER wear?

Helper: Tap to EXCLUDE. Untapped pieces stay available to consider. / Tap only definite no’s. Coverage is already noted.

Type: multi (exclusions — may be left empty) · Shown: Men’s path only. Shown on one screen together with G02M.

Question artwork: `options/tops-2.jpg`

| Option | Image file |
|---|---|
| Plain tees | `options/tops-0.jpg` |
| Printed tees | `options/tops-1.jpg` |
| Polos | `options/tops-2.jpg` |
| Casual shirts | `options/tops-3.jpg` |
| Knitted tops | `options/tops-4.jpg` |
| Overshirts | `options/tops-5.jpg` |
| Sweatshirts or hoodies | `options/tops-6.jpg` |
| Jackets or blazers | `options/tops-7.jpg` |

**G02M · Men’s bottoms** (same screen as G01M) — Your fit

> Anything here you wouldn’t wear?

Helper: Tap to EXCLUDE. This is not a shopping list.

Type: multi (exclusions — may be left empty) · Shown: Men’s path only. Never a screen of its own: rendered inside G01M.

Question artwork: `options/bottoms-2.jpg`

| Option | Image file |
|---|---|
| Jeans | `options/bottoms-0.jpg` |
| Chinos | `options/bottoms-1.jpg` |
| Tailored trousers | `options/bottoms-2.jpg` |
| Relaxed trousers | `options/bottoms-3.jpg` |
| Shorts | `options/bottoms-4.jpg` |

**14. G03M · Men’s shoes** — Your fit

> Anything here you WOULDN’T wear?

Helper: Tap to EXCLUDE any footwear you wouldn’t wear.

Type: multi (exclusions — may be left empty) · Shown: Men’s path only. Exclusions only.

Question artwork: `options/shoes-1.jpg`

| Option | Image file |
|---|---|
| Trainers | `options/shoes-0.jpg` |
| Loafers | `options/shoes-1.jpg` |
| Lace-up formal shoes | `options/shoes-2.jpg` |
| Boots | `options/shoes-3.jpg` |
| Sandals | `options/shoes-4.jpg` |

**15. H01 · Hair coverage context** — Your hair

> Is there anything about your hair coverage we might miss in a photo?

Helper: Share anything a photograph might not make clear.

Type: multi · Shown: Everyone. “No hair” skips H04M/H04W, HCOL, H06, H07, H02 and H03.

Question artwork: `quiz-hair.png` (left half)

| Option | Image file |
|---|---|
| Nothing in particular | — |
| Thinner areas | `options/extra-9.jpg` |
| Patches with less hair | `options/patch-male.jpg` |
| Hairline moving back | `options/extra-3.jpg` |
| Shaved head | `options/hair-11.jpg` |
| No hair | `options/extra-5.jpg` |
| Not sure | — |

**16. H04M · Men’s length boundary** — Your hair

> What changes to your hair would you be comfortable with?

Helper: Tell us your length boundaries. You don’t need to choose the haircut.

Type: multi · Shown: Men’s path, unless H01 = No hair.

Question artwork: `quiz-hair.png` (left half)

| Option |
|---|
| Going shorter |
| Keeping roughly this length |
| Growing it longer |
| Open to either shorter or longer |
| Not sure |

**17. HCOL · Hair-colour openness** — Your hair

> Would you consider changing your hair colour?

Helper: This is openness to a suggestion, not a commitment to colouring.

Type: single · Shown: Both paths, unless H01 = No hair.

Question artwork: `quiz-hair.png` (left half)

| Option |
|---|
| Keep my current colour |
| Open to a subtle change |
| Open to a noticeable change |
| Not sure |

**18. H06 · Styling effort** — Your hair

> How much time would you realistically spend styling your hair?

Helper: The routine matters as much as the reference photo.

Type: single · Shown: Unless H01 = No hair.

Question artwork: `quiz-hair.png` (left half)

| Option |
|---|
| Almost none |
| A few minutes |
| Happy to spend more time |
| Depends on the day |

**19. H07 · Professional upkeep** — Your hair

> How often would you be happy to visit a barber or salon?

Helper: Your visit preference helps keep the suggestions practical.

Type: single · Shown: Unless H01 = No hair.

Question artwork: `quiz-hair.png` (left half)

| Option |
|---|
| Every 2–3 weeks |
| About monthly |
| Every 2–3 months |
| As rarely as possible |
| Not sure |

**20. F01M · Men’s current facial hair** — Your hair

> What facial hair do you have now?

Helper: Start with what you have now. Permission to change it comes later.

Type: single · Shown: Men’s path only. “No facial-hair advice” skips F02 and F03.

Question artwork: `options/correction-8.jpg`

| Option | Image file |
|---|---|
| Clean-shaven | `options/correction-6.jpg` |
| Stubble | `options/correction-7.jpg` |
| Beard | `options/correction-8.jpg` |
| Moustache | `options/correction-9.jpg` |
| A combination | `options/correction-10.jpg` |
| No facial-hair advice | — |

**21. A01M · Men’s accessory comfort** — Finishing touches

> Which accessories would you be happy for us to suggest?

Helper: Tap what you’re open to wearing. You don’t need to own it.

Type: multi · Shown: Men’s path only. Any accessory → A02, A03. Glasses/Sunglasses → A04A, A04.

Question artwork: `quiz-accessories.png` (left half)

| Option | Image file |
|---|---|
| Watch | `options/accessories-0.jpg` |
| Smartwatch | `options/accessories-1.jpg` |
| Necklace or chain | `options/accessories-2.jpg` |
| Rings | `options/accessories-4.jpg` |
| Bracelet | `options/accessories-11.jpg` |
| Earrings | `options/accessories-3.jpg` |
| Glasses | `options/accessories-6.jpg` |
| Sunglasses | `options/accessories-7.jpg` |
| None | — |
| Not sure | — |

**22. FR02 · Pleasant scent directions** — Finishing touches

> Which kinds of fragrance would you enjoy?

Helper: Choose any that sound pleasant. We’ll explain what to sample.

Type: multi · Shown: Both paths. “I prefer no fragrance” skips FR03 and FR04.

Question artwork: `options/scent-10.jpg`

| Option | Image file |
|---|---|
| Fresh citrus | `options/scent-0.jpg` |
| Clean and airy | `options/scent-1.jpg` |
| Green or herbal | `options/scent-2.jpg` |
| Soft flowers | `options/scent-3.jpg` |
| Warm wood | `options/scent-4.jpg` |
| Spicy | `options/scent-5.jpg` |
| Sweet or vanilla | `options/scent-6.jpg` |
| Not sure | — |
| I prefer no fragrance | — |

### Your remaining details

**23. B01 · Height** — Your remaining details

> How tall are you?

Helper: Your approximate height helps give those proportions context.

Type: measurement · Shown: Everyone. cm or in (or feet + inches).

Question artwork: `quiz-fit.png` (left half)

**24. B02 · Weight** — Your remaining details

> What is your current weight?

Helper: Enter your current weight. This gives the fit guidance context, without a body score.

Type: measurement · Shown: Everyone. kg or lb.

**25. B03 · Build** — Your remaining details

> What would you like us to keep in mind about your build?

Helper: Choose more than one if it fits. Not sure is welcome. / Fuller waist or sides can include what people call “love handles.” These are fit details, not body scores.

Type: multi · Shown: Everyone.

Question artwork: `options/build-0.jpg`

| Option |
|---|
| Narrower frame (stored as “Slim frame”) |
| Broader shoulders (stored as “Broad shoulders”) |
| Fuller waist or sides (stored as “Fuller middle”) |
| Fuller hips or thighs (stored as “Fuller hips or thighs”) |
| Waist narrower than shoulders or hips (stored as “Defined waist”) |
| Not sure (stored as “Not sure”) |

**26. C03 · Daily setting** — Your remaining details

> Where do you spend most of your day?

Helper: This helps decide when a layer earns its place.

Type: single · Shown: Everyone.

Question artwork: `quiz-entry.png` (left half)

| Option |
|---|
| Mostly indoors |
| Air-conditioned indoors |
| Mostly outdoors |
| A mix |

**27. E02 · Outing noticeability** — Your remaining details

> How noticeable would you feel comfortable looking?

Helper: This is about noticeability, not how formally you dress.

Type: single · Shown: Only when C04 includes “Evenings, outings or parties”.

Question artwork: `evening.png`

| Option |
|---|
| Keep it subtle |
| One bold colour or detail |
| Bold overall |
| Not sure |

**28. X01 · Exercise activity** — Your remaining details

> What activity do you mainly do?

Helper: Choose your activities. Technical footwear needs activity-specific context.

Type: multi · Shown: Only when C04 includes “Gym or exercise”.

Question artwork: `gym.png`

| Option |
|---|
| Mixed gym |
| Weight training |
| Running |
| Yoga or studio |
| Walking or hiking |
| Other |
| Not sure |

**29. X02 · Exercise environment** — Your remaining details

> Is your exercise usually indoors or outdoors?

Helper: Your exercise setting can differ from the rest of your day.

Type: single · Shown: Only when C04 includes “Gym or exercise”.

Question artwork: `gym.png`

| Option |
|---|
| Indoors |
| Outdoors |
| Both |

**30. H02 · Natural texture** — Your remaining details

> How does your hair naturally dry?

Helper: Think about how it dries without heat styling.

Type: single · Shown: Unless H01 = No hair.

Question artwork: `quiz-hair.png` (left half)

| Option | Image file |
|---|---|
| Straight | `options/hair-4.jpg` |
| Wavy | `options/hair-5.jpg` |
| Curly | `options/hair-6.jpg` |
| Coily | `options/hair-7.jpg` |
| Not sure | — |

**31. H03 · Perceived fullness** — Your remaining details

> How full does your hair usually look?

Helper: Think overall coverage, not the thickness of each strand.

Type: single · Shown: Unless H01 = No hair.

Question artwork: `quiz-hair.png` (left half)

| Option | Image file |
|---|---|
| Thick and full | `options/extra-7.jpg` |
| Somewhere in between | `options/extra-8.jpg` |
| Thin or sparse | `options/extra-9.jpg` |
| Not sure | — |

**32. F02 · Facial-hair coverage** — Your remaining details

> How does your facial hair usually grow?

Helper: Use what you know from current or past facial hair.

Type: single · Shown: Men’s path only, unless F01M = No facial-hair advice.

Question artwork: `options/correction-8.jpg`

| Option | Image file |
|---|---|
| Fairly evenly | `options/correction-8.jpg` |
| Patchy in places | `options/correction-11.jpg` |
| Not sure | — |

**33. F03 · Facial-hair comfort** — Your remaining details

> What would you be comfortable trying?

Helper: Choose only changes you’d be happy to consider.

Type: multi · Shown: Men’s path only, unless F01M = No facial-hair advice.

Question artwork: `options/correction-8.jpg`

| Option | Image file |
|---|---|
| Clean-shaven | `options/correction-6.jpg` |
| Stubble | `options/correction-7.jpg` |
| A beard | `options/correction-8.jpg` |
| A moustache | `options/correction-9.jpg` |
| Only neaten what I have | — |
| No changes | — |

**34. R01 · Brows** — Your remaining details

> What changes to your brows would you be comfortable with?

Helper: Your comfort decides how much brow grooming belongs in the guide.

Type: single · Shown: Both paths.

Question artwork: `options/correction-4.jpg` — **MISSING FILE**

| Option |
|---|
| Leave them alone |
| Tidy a few stray hairs |
| Open to a subtle change |
| Not sure |

**35. K01 · Skin feel** — Your remaining details

> How does your skin usually feel?

Helper: Your skin’s everyday feel helps shape nonmedical care guidance.

Type: single · Shown: Everyone. Mixed → K02.

Question artwork: `options/correction-5.jpg`

| Option |
|---|
| Comfortable |
| Oily or shiny |
| Dry or tight |
| Mixed |
| Not sure |

**36. K02 · Mixed areas** — Your remaining details

> Which areas feel oily or dry?

Helper: Mark only the areas you know. Unmarked stays unknown.

Type: region_map · Shown: Only when K01 = Mixed. Regions: Nose, Forehead, Cheeks, Chin.

Question artwork: `options/correction-5.jpg`

| Option |
|---|
| Oily |
| Dry |
| Comfortable |
| Not sure |

**37. A02 · Accessory noticeability** — Your remaining details

> How noticeable would you be comfortable with your accessories being?

Helper: Accessory impact is its own choice, separate from outfit boldness.

Type: single · Shown: Only when an accessory (not None/Not sure) was selected in A01M/A01W.

Question artwork: `quiz-accessories.png` (left half)

| Option |
|---|
| Subtle |
| Noticeable but simple |
| Bold |
| Not sure |

**38. A03 · Accessory material comfort** — Your remaining details

> Any accessory materials or sensations you avoid?

Helper: Choose materials or sensations you want to avoid.

Type: multi (exclusions — may be left empty) · Shown: Only when an accessory was selected. Strap options appear only for watches/bracelets.

Question artwork: `quiz-accessories.png` (left half)

| Option |
|---|
| Heavy pieces |
| Tight bands |
| Leather |
| Certain metals |
| Sweaty straps |
| None |
| Not sure |

**39. A04A · Current prescription-eyewear use** — Your remaining details

> Do you wear prescription glasses?

Helper: No prescription numbers needed.

Type: single · Shown: Only when Glasses or Sunglasses was selected in A01M/A01W.

Question artwork: `quiz-accessories.png` (left half)

| Option |
|---|
| Daily |
| Sometimes |
| No |

**40. A04 · Eyewear purpose** — Your remaining details

> What would you like us to suggest for eyewear?

Helper: Choose what you’d like suggestions for.

Type: single · Shown: After A04A, on the eyewear branch.

Question artwork: `quiz-accessories.png` (left half)

| Option |
|---|
| Everyday frame styles |
| Sunglasses styles |
| Both |
| Neither |
| Not sure |

**41. FR03 · Scent noticeability** — Your remaining details

> How noticeable would you like your fragrance to be?

Helper: This guides what to sample, not a promise about projection.

Type: single · Shown: Unless FR02 = I prefer no fragrance.

Question artwork: `options/scent-10.jpg`

| Option |
|---|
| Only up close |
| Noticeable nearby |
| More noticeable for evenings |
| Not sure |

**42. FR04 · Scent avoidance** — Your remaining details

> Which fragrances would you AVOID?

Helper: Select only the scents you don’t want.

Type: multi (exclusions — may be left empty) · Shown: Optional. Unless FR02 = I prefer no fragrance.

Question artwork: `options/scent-10.jpg`

| Option | Image file |
|---|---|
| Strong scents | — |
| Very sweet scents | `options/scent-6.jpg` |
| Floral scents | `options/scent-3.jpg` |
| Smoky scents | `options/scent-7.jpg` |
| None | — |
| Not sure | — |
| Skip | — |

## Women’s questionnaire

### Before checkout

**1. S01 · Styling path** — Your direction

> Which styling feels most like you?

Helper: Choose the style you most identify with.

Type: single · Shown: Everyone. Selects the men’s or women’s question, garment, length and accessory sets.

Question artwork: `quiz-entry-refined-v2.png`

| Option | Image file |
|---|---|
| Masculine styling (stored as “Men’s”) | `quiz-entry-refined-v2.png` (left half) |
| Feminine styling (stored as “Women’s”) | `quiz-entry-refined-v2.png` (right half) |

**2. AGE01 · Age** — Your direction

> How old are you?

Helper: Styling should fit your stage of life and your preferences.

Type: age · Shown: Everyone. Required whole number of years.

**3. C01 · Change tolerance** — Your direction

> How much change would you feel comfortable with?

Helper: Your pace shapes the suggestions across your whole look.

Type: single · Shown: Everyone.

Question artwork: `quiz-entry.png` (right half)

| Option |
|---|
| Small refresh |
| Noticeable change, still me |
| Open to a big change |
| Not sure |

**4. C04 · Occasions** — Your direction

> Which of these are part of your life?

Helper: Choose all that are part of your life.

Type: multi · Shown: Everyone. Work → O01. Evenings → E01 (and E02 later). Gym → X01, X02 later.

Question artwork: `quiz-entry.png` (right half)

| Option |
|---|
| Everyday casual: friends, lunch and errands |
| At home |
| Work or formal occasions |
| Evenings, outings or parties |
| Gym or exercise |

**5. O01 · Work/formal setting** — Your direction

> Does your workplace or formal occasion have a dress code?

Helper: The dress code sets the boundaries; the details make it yours.

Type: single · Shown: Only when C04 includes “Work or formal occasions”.

Question artwork: `quiz-entry.png` (right half)

| Option |
|---|
| No special rules |
| Casual |
| Business casual |
| Formal |
| Uniform or specific rules |
| Not sure |

**6. E01 · Outing dressiness** — Your direction

> When you go out, what would you feel comfortable in?

Helper: Choose the levels of dressiness you would enjoy.

Type: multi · Shown: Only when C04 includes “Evenings, outings or parties”.

Question artwork: `options/fit-correction-10.jpg`

| Option |
|---|
| My usual casual clothes |
| A little more dressed up |
| A dressier evening outfit |
| Depends on the occasion |

**7. C02 · Weather** — Your direction

> What weather should these outfits work in?

Helper: This shapes fabrics and layers for the conditions you dress in.

Type: single · Shown: Everyone.

Question artwork: `quiz-entry.png` (right half)

| Option |
|---|
| Hot and humid |
| Hot and dry |
| Mild |
| Cold |
| Mixed seasons |
| Not sure |

**8. B04 · Current clothing problems** — Your fit

> Where do your clothes tend to miss the fit?

Helper: Think about the clothes—not anything you need to change about your body.

Type: multi · Shown: Everyone. Women’s path shows “Chest/bust” instead of “Chest”.

Question artwork: `quiz-fit.png` (right half)

| Option | Image file |
|---|---|
| Shoulders | `options/fit-10.jpg` |
| Chest/bust | `options/fit-11.jpg` |
| Waist | `options/fit-correction-5.jpg` |
| Hips or seat | `options/fit-correction-6.jpg` |
| Thighs | `options/fit-correction-7.jpg` |
| Sleeve length | `options/fit-correction-8.jpg` |
| Trouser length | `options/fit-correction-9.jpg` |
| Nothing in particular | — |
| Not sure | — |

**9. C05 · Fit comfort** — Your fit

> How close or loose would you be comfortable wearing clothes?

Helper: Choose the amount of room that feels comfortable. We’ll work out the cuts and combinations.

Type: multi · Shown: Everyone.

Question artwork: `quiz-fit.png` (right half)

| Option |
|---|
| Close to the body |
| A little room |
| Loose |
| Very loose |
| Different for different clothes |
| Not sure |

**10. C06W · Women’s coverage exclusions** — Your fit

> Which of these do you NOT feel comfortable wearing?

Helper: Select only sleeves, necklines or lengths you do NOT feel comfortable wearing. Unselected does not mean preferred.

Type: coverage_groups (exclusions — may be left empty) · Shown: Women’s path only. Exclusions only.

Question artwork: `quiz-fit.png` (right half)

| Option | Image file |
|---|---|
| Sleeveless | `options/coverage-0.jpg` |
| Short sleeves | `options/coverage-1.jpg` |
| Elbow-length sleeves | `options/coverage-2.jpg` |
| Long sleeves | `options/coverage-3.jpg` |
| Higher neck | `options/coverage-4.jpg` |
| Open neck | `options/coverage-6.jpg` |
| Deeper neckline | `options/coverage-7.jpg` |
| Above-knee | `options/coverage-8.jpg` |
| Knee-length | `options/coverage-9.jpg` |
| Below-knee | `options/coverage-10.jpg` |
| Full length | `options/coverage-11.jpg` |
| Nothing to rule out | — |

**11. C07 · Fabric and restriction** — Your fit

> Anything you find uncomfortable in clothes?

Helper: Choose what you’d like us to avoid.

Type: multi (exclusions — may be left empty) · Shown: Everyone. Exclusions only.

Question artwork: `quiz-fit.png` (right half)

| Option |
|---|
| Clingy fabric |
| See-through fabric |
| Scratchy fabric |
| Heavy layers |
| Tight waistbands |
| Restrictive sleeves or legs |
| None |
| Not sure |

**12. C08 · Colour and pattern exclusions** — Your fit

> Which of these do you NOT feel comfortable wearing?

Helper: Select colours or patterns you do NOT feel comfortable wearing.

Type: multi (exclusions — may be left empty) · Shown: Everyone. Exclusions only.

Question artwork: `quiz-entry.png` (right half)

| Option | Image file |
|---|---|
| Plain colours | drawn colour study (no file) |
| Subtle patterns | drawn colour study (no file) |
| Bright colours | drawn colour study (no file) |
| Large prints | drawn colour study (no file) |
| Not sure | — |
| Nothing to rule out | — |

**13. G01W · Women’s tops** — Your fit

> Anything you NEVER wear?

Helper: Tap to EXCLUDE. Untapped pieces stay available to consider. / Tap only definite no’s. Coverage is already noted.

Type: multi (exclusions — may be left empty) · Shown: Women’s path only. Shown on one screen together with G02W.

Question artwork: `options/tops-8.jpg`

| Option | Image file |
|---|---|
| Tees | `options/tops-0.jpg` |
| Shirts | `options/tops-3.jpg` |
| Blouses | `options/tops-8.jpg` |
| Knitted tops | `options/tops-4.jpg` |
| Camisoles or sleeveless tops | `options/tops-9.jpg` |
| Longer tops or tunics | `options/tops-10.jpg` |
| Cardigans | `options/tops-11.jpg` |
| Sweatshirts or hoodies | `options/tops-6.jpg` |
| Jackets or blazers | `options/tops-7.jpg` |

**G02W · Women’s bottoms and one-pieces** (same screen as G01W) — Your fit

> Anything here you wouldn’t wear?

Helper: Tap to EXCLUDE. This is not a shopping list.

Type: multi (exclusions — may be left empty) · Shown: Women’s path only. Never a screen of its own: rendered inside G01W.

Question artwork: `options/bottoms-6.jpg`

| Option | Image file |
|---|---|
| Jeans | `options/bottoms-5.jpg` |
| Trousers | `options/bottoms-6.jpg` |
| Shorts | `options/bottoms-7.jpg` |
| Skirts | `options/bottoms-8.jpg` |
| Dresses | `options/bottoms-9.jpg` |
| Jumpsuits | `options/bottoms-10.jpg` |

**14. G03W · Women’s shoes** — Your fit

> Anything here you WOULDN’T wear?

Helper: Tap to EXCLUDE any footwear you wouldn’t wear.

Type: multi (exclusions — may be left empty) · Shown: Women’s path only. Exclusions only.

Question artwork: `options/shoes-7.jpg`

| Option | Image file |
|---|---|
| Trainers | `options/shoes-5.jpg` |
| Flats | `options/shoes-6.jpg` |
| Loafers | `options/shoes-7.jpg` |
| Flat sandals | `options/shoes-8.jpg` |
| Ankle boots | `options/shoes-9.jpg` |
| Tall boots | `options/shoes-10.jpg` |
| Low or block heels | `options/shoes-11.jpg` |
| Higher heels | `options/accessories-8.jpg` |

**15. H01 · Hair coverage context** — Your hair

> Is there anything about your hair coverage we might miss in a photo?

Helper: Share anything a photograph might not make clear.

Type: multi · Shown: Everyone. “No hair” skips H04M/H04W, HCOL, H06, H07, H02 and H03.

Question artwork: `quiz-hair.png` (right half)

| Option | Image file |
|---|---|
| Nothing in particular | — |
| Thinner areas | `options/extra-2.jpg` |
| Patches with less hair | `options/extra-4.jpg` |
| Hairline moving back | `options/correction-0.jpg` |
| Shaved head | `options/correction-1.jpg` |
| No hair | `options/extra-6.jpg` |
| Not sure | — |

**16. H04W · Women’s length boundary** — Your hair

> What changes to your hair would you be comfortable with?

Helper: Tell us what you’re open to—and what you want to keep.

Type: multi · Shown: Women’s path, unless H01 = No hair.

Question artwork: `quiz-hair.png` (right half)

| Option |
|---|
| Only a small trim |
| Noticeably shorter |
| Keep roughly this length |
| Grow longer |
| Open to shorter or longer |
| Keep enough length to tie back |
| Not sure |

**17. HCOL · Hair-colour openness** — Your hair

> Would you consider changing your hair colour?

Helper: This is openness to a suggestion, not a commitment to colouring.

Type: single · Shown: Both paths, unless H01 = No hair.

Question artwork: `quiz-hair.png` (right half)

| Option |
|---|
| Keep my current colour |
| Open to a subtle change |
| Open to a noticeable change |
| Not sure |

**18. H06 · Styling effort** — Your hair

> How much time would you realistically spend styling your hair?

Helper: The routine matters as much as the reference photo.

Type: single · Shown: Unless H01 = No hair.

Question artwork: `quiz-hair.png` (right half)

| Option |
|---|
| Almost none |
| A few minutes |
| Happy to spend more time |
| Depends on the day |

**19. H07 · Professional upkeep** — Your hair

> How often would you be happy to visit a barber or salon?

Helper: Your visit preference helps keep the suggestions practical.

Type: single · Shown: Unless H01 = No hair.

Question artwork: `quiz-hair.png` (right half)

| Option |
|---|
| Every 2–3 weeks |
| About monthly |
| Every 2–3 months |
| As rarely as possible |
| Not sure |

**20. A01W · Women’s accessory comfort** — Finishing touches

> Which accessories would you be happy for us to suggest?

Helper: Tap what you’re open to wearing. You don’t need to own it.

Type: multi · Shown: Women’s path only. Any accessory → A02, A03. Glasses/Sunglasses → A04A, A04.

Question artwork: `quiz-accessories.png` (right half)

| Option | Image file |
|---|---|
| Earrings | `options/accessories-3.jpg` |
| Necklaces | `options/accessories-10.jpg` |
| Rings | `options/accessories-4.jpg` |
| Bracelets or bangles | `options/accessories-5.jpg` |
| Watch | `options/accessories-0.jpg` |
| Smartwatch | `options/accessories-1.jpg` |
| Glasses | `options/accessories-6.jpg` |
| Sunglasses | `options/accessories-7.jpg` |
| None | — |
| Not sure | — |

**21. FR02 · Pleasant scent directions** — Finishing touches

> Which kinds of fragrance would you enjoy?

Helper: Choose any that sound pleasant. We’ll explain what to sample.

Type: multi · Shown: Both paths. “I prefer no fragrance” skips FR03 and FR04.

Question artwork: `options/scent-10.jpg`

| Option | Image file |
|---|---|
| Fresh citrus | `options/scent-0.jpg` |
| Clean and airy | `options/scent-1.jpg` |
| Green or herbal | `options/scent-2.jpg` |
| Soft flowers | `options/scent-3.jpg` |
| Warm wood | `options/scent-4.jpg` |
| Spicy | `options/scent-5.jpg` |
| Sweet or vanilla | `options/scent-6.jpg` |
| Not sure | — |
| I prefer no fragrance | — |

### Your remaining details

**22. B01 · Height** — Your remaining details

> How tall are you?

Helper: Your approximate height helps give those proportions context.

Type: measurement · Shown: Everyone. cm or in (or feet + inches).

Question artwork: `quiz-fit.png` (right half)

**23. B02 · Weight** — Your remaining details

> What is your current weight?

Helper: Enter your current weight. This gives the fit guidance context, without a body score.

Type: measurement · Shown: Everyone. kg or lb.

**24. B03 · Build** — Your remaining details

> What would you like us to keep in mind about your build?

Helper: Choose more than one if it fits. Not sure is welcome. / Fuller waist or sides can include what people call “love handles.” These are fit details, not body scores.

Type: multi · Shown: Everyone.

Question artwork: `options/build-1.jpg`

| Option |
|---|
| Narrower frame (stored as “Slim frame”) |
| Broader shoulders (stored as “Broad shoulders”) |
| Fuller waist or sides (stored as “Fuller middle”) |
| Fuller hips or thighs (stored as “Fuller hips or thighs”) |
| Waist narrower than shoulders or hips (stored as “Defined waist”) |
| Not sure (stored as “Not sure”) |

**25. C03 · Daily setting** — Your remaining details

> Where do you spend most of your day?

Helper: This helps decide when a layer earns its place.

Type: single · Shown: Everyone.

Question artwork: `quiz-entry.png` (right half)

| Option |
|---|
| Mostly indoors |
| Air-conditioned indoors |
| Mostly outdoors |
| A mix |

**26. E02 · Outing noticeability** — Your remaining details

> How noticeable would you feel comfortable looking?

Helper: This is about noticeability, not how formally you dress.

Type: single · Shown: Only when C04 includes “Evenings, outings or parties”.

Question artwork: `options/fit-correction-10.jpg`

| Option |
|---|
| Keep it subtle |
| One bold colour or detail |
| Bold overall |
| Not sure |

**27. X01 · Exercise activity** — Your remaining details

> What activity do you mainly do?

Helper: Choose your activities. Technical footwear needs activity-specific context.

Type: multi · Shown: Only when C04 includes “Gym or exercise”.

Question artwork: `options/fit-correction-11.jpg`

| Option |
|---|
| Mixed gym |
| Weight training |
| Running |
| Yoga or studio |
| Walking or hiking |
| Other |
| Not sure |

**28. X02 · Exercise environment** — Your remaining details

> Is your exercise usually indoors or outdoors?

Helper: Your exercise setting can differ from the rest of your day.

Type: single · Shown: Only when C04 includes “Gym or exercise”.

Question artwork: `options/fit-correction-11.jpg`

| Option |
|---|
| Indoors |
| Outdoors |
| Both |

**29. H02 · Natural texture** — Your remaining details

> How does your hair naturally dry?

Helper: Think about how it dries without heat styling.

Type: single · Shown: Unless H01 = No hair.

Question artwork: `quiz-hair.png` (right half)

| Option | Image file |
|---|---|
| Straight | `options/hair-0.jpg` |
| Wavy | `options/hair-1.jpg` |
| Curly | `options/hair-2.jpg` |
| Coily | `options/hair-3.jpg` |
| Not sure | — |

**30. H03 · Perceived fullness** — Your remaining details

> How full does your hair usually look?

Helper: Think overall coverage, not the thickness of each strand.

Type: single · Shown: Unless H01 = No hair.

Question artwork: `quiz-hair.png` (right half)

| Option | Image file |
|---|---|
| Thick and full | `options/extra-10.jpg` |
| Somewhere in between | `options/hair-1.jpg` |
| Thin or sparse | `options/extra-11.jpg` |
| Not sure | — |

**31. R01 · Brows** — Your remaining details

> What changes to your brows would you be comfortable with?

Helper: Your comfort decides how much brow grooming belongs in the guide.

Type: single · Shown: Both paths.

Question artwork: `options/correction-3.jpg` — **MISSING FILE**

| Option |
|---|
| Leave them alone |
| Tidy a few stray hairs |
| Open to a subtle change |
| Not sure |

**32. K01 · Skin feel** — Your remaining details

> How does your skin usually feel?

Helper: Your skin’s everyday feel helps shape nonmedical care guidance.

Type: single · Shown: Everyone. Mixed → K02.

Question artwork: `options/correction-5.jpg`

| Option |
|---|
| Comfortable |
| Oily or shiny |
| Dry or tight |
| Mixed |
| Not sure |

**33. K02 · Mixed areas** — Your remaining details

> Which areas feel oily or dry?

Helper: Mark only the areas you know. Unmarked stays unknown.

Type: region_map · Shown: Only when K01 = Mixed. Regions: Nose, Forehead, Cheeks, Chin.

Question artwork: `options/correction-5.jpg`

| Option |
|---|
| Oily |
| Dry |
| Comfortable |
| Not sure |

**34. A02 · Accessory noticeability** — Your remaining details

> How noticeable would you be comfortable with your accessories being?

Helper: Accessory impact is its own choice, separate from outfit boldness.

Type: single · Shown: Only when an accessory (not None/Not sure) was selected in A01M/A01W.

Question artwork: `quiz-accessories.png` (right half)

| Option |
|---|
| Subtle |
| Noticeable but simple |
| Bold |
| Not sure |

**35. A03 · Accessory material comfort** — Your remaining details

> Any accessory materials or sensations you avoid?

Helper: Choose materials or sensations you want to avoid.

Type: multi (exclusions — may be left empty) · Shown: Only when an accessory was selected. Strap options appear only for watches/bracelets.

Question artwork: `quiz-accessories.png` (right half)

| Option |
|---|
| Heavy pieces |
| Tight bands |
| Leather |
| Certain metals |
| Sweaty straps |
| None |
| Not sure |

**36. A04A · Current prescription-eyewear use** — Your remaining details

> Do you wear prescription glasses?

Helper: No prescription numbers needed.

Type: single · Shown: Only when Glasses or Sunglasses was selected in A01M/A01W.

Question artwork: `quiz-accessories.png` (right half)

| Option |
|---|
| Daily |
| Sometimes |
| No |

**37. A04 · Eyewear purpose** — Your remaining details

> What would you like us to suggest for eyewear?

Helper: Choose what you’d like suggestions for.

Type: single · Shown: After A04A, on the eyewear branch.

Question artwork: `quiz-accessories.png` (right half)

| Option |
|---|
| Everyday frame styles |
| Sunglasses styles |
| Both |
| Neither |
| Not sure |

**38. FR03 · Scent noticeability** — Your remaining details

> How noticeable would you like your fragrance to be?

Helper: This guides what to sample, not a promise about projection.

Type: single · Shown: Unless FR02 = I prefer no fragrance.

Question artwork: `options/scent-10.jpg`

| Option |
|---|
| Only up close |
| Noticeable nearby |
| More noticeable for evenings |
| Not sure |

**39. FR04 · Scent avoidance** — Your remaining details

> Which fragrances would you AVOID?

Helper: Select only the scents you don’t want.

Type: multi (exclusions — may be left empty) · Shown: Optional. Unless FR02 = I prefer no fragrance.

Question artwork: `options/scent-10.jpg`

| Option | Image file |
|---|---|
| Strong scents | — |
| Very sweet scents | `options/scent-6.jpg` |
| Floral scents | `options/scent-3.jpg` |
| Smoky scents | `options/scent-7.jpg` |
| None | — |
| Not sure | — |
| Skip | — |

