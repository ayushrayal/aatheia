# AATHEIA questionnaire: question bank

Source of truth: **Aatheia – Live Questionnaire.pdf** (production wording, answer options and branch logic, 7 December 2026). Generated from the quiz configuration (`src/data/questionnaire/catalog.ts`, `sequences.ts`, `photos.ts`), so it always shows what the quiz actually renders.

Every question carries a `phase` field in the configuration: `'before-payment'` or `'after-payment'`. The ☑ columns below mirror it. This is internal only; customers see a small "Before payment" / "After payment" label in the quiz header, never the configuration.

## Verification against the PDF

- All 47 questions in the PDF are present (49 configuration entries: the "Anything you NEVER wear?" screens save their two groups as G01M/G02M and G01W/G02W, as the PDF notes).
- Every headline, helper line and answer option matches the PDF word for word (automated text comparison plus manual review). Masculine/Feminine variants, conditional rules, exclusive selections, exclusion-only screens, units and validation follow the PDF's notes.
- Phase assignment matches the PDF: 29 entries before payment, 20 after payment. No question appears in the other phase.
- Masculine: 22 before-payment + 20 after-payment screens possible; Feminine: 21 + 18. Conditional rules decide how many each person sees (tested: Masculine 16–22 before / 6–20 after; Feminine 15–21 before / 6–18 after).
- No question was invented, merged, removed or reworded. Design notes from the PDF are not shown to customers.

## Journey

1. Styling direction (S01) and the remaining **before-payment** questions.
2. *Where should we send your style guide?* First name + email (both required), with **Review or edit your answers** (before-payment recap).
3. *The best version of you awaits.* Offer and checkout ($16.16 USD; checkout not connected yet).
4. Seven guided photos (take or upload, preview, confirm, replace; JPEG, PNG, WebP).
5. The **after-payment** questions.
6. *You’re all set.* Delivery email, **Add or change delivery email** (additional delivery email; confirm or cancel), answers and photos, **Submit for review**.

## Masculine styling

| # | ID | Before payment | After payment | Question (helper in italics) | Options | Shown when |
|---|---|:-:|:-:|---|---|---|
| 1 | S01 | ☑ | ☐ | Which styling feels most like you?<br>_Choose the style you most identify with._ | Masculine styling; Feminine styling | Everyone. Selects the men’s or women’s question, garment, length and accessory sets. |
| 2 | AGE01 | ☑ | ☐ | How old are you?<br>_Styling should fit your stage of life and your preferences._ | _Whole number, age in years_ | Everyone. Required whole number of years. |
| 3 | C01 | ☑ | ☐ | How much change would you feel comfortable with?<br>_Your pace shapes the suggestions across your whole look._ | Small refresh; Noticeable change, still me; Open to a big change; Not sure | Everyone. |
| 4 | C04 | ☑ | ☐ | Which of these are part of your life?<br>_Choose all that are part of your life._ | Everyday casual: friends, lunch and errands; At home; Work or formal occasions; Evenings, outings or parties; Gym or exercise | Everyone. Work → O01. Evenings → E01 (and E02 later). Gym → X01, X02 later. |
| 5 | O01 | ☑ | ☐ | Does your workplace or formal occasion have a dress code?<br>_The dress code sets the boundaries; the details make it yours._ | No special rules; Casual; Business casual; Formal; Uniform or specific rules; Not sure | Only when C04 includes “Work or formal occasions”. |
| 6 | E01 | ☑ | ☐ | When you go out, what would you feel comfortable in?<br>_Choose the levels of dressiness you would enjoy._ | My usual casual clothes; A little more dressed up; A dressier evening outfit; Depends on the occasion | Only when C04 includes “Evenings, outings or parties”. |
| 7 | C02 | ☑ | ☐ | What weather should these outfits work in?<br>_This shapes fabrics and layers for the conditions you dress in._ | Hot and humid; Hot and dry; Mild; Cold; Mixed seasons; Not sure | Everyone. |
| 8 | B04 | ☑ | ☐ | Where do your clothes tend to miss the fit?<br>_Think about the clothes—not anything you need to change about your body._ | Shoulders; Chest; Waist; Hips or seat; Thighs; Sleeve length; Trouser length; Nothing in particular; Not sure | Everyone. Women’s path shows “Chest/bust” instead of “Chest”. |
| 9 | C05 | ☑ | ☐ | How close or loose would you be comfortable wearing clothes?<br>_Choose the amount of room that feels comfortable. We’ll work out the cuts and combinations._ | Close to the body; A little room; Loose; Very loose; Different for different clothes; Not sure | Everyone. |
| 10 | C06M | ☑ | ☐ | Which of these do you NOT feel comfortable wearing?<br>_Select only sleeves, necklines or lengths you do NOT feel comfortable wearing. Unselected does not mean preferred._ | **Sleeves:** Sleeveless, Short sleeves, Long sleeves / **Necklines:** Closed neck, Open collar / **Lengths:** Shorter shorts, Longer shorts, Full trousers | Men’s path only. Exclusions only. |
| 11 | C07 | ☑ | ☐ | Anything you find uncomfortable in clothes?<br>_Choose what you’d like us to avoid._ | Clingy fabric; See-through fabric; Scratchy fabric; Heavy layers; Tight waistbands; Restrictive sleeves or legs; Not sure | Everyone. Exclusions only. |
| 12 | C08 | ☑ | ☐ | Which of these do you NOT feel comfortable wearing?<br>_Select colours or patterns you do NOT feel comfortable wearing._ | Plain colours; Subtle patterns; Bright colours; Large prints; Not sure | Everyone. Exclusions only. |
| 13 | G01M | ☑ | ☐ | Anything you NEVER wear?<br>_Tap to EXCLUDE. Untapped pieces stay available to consider._ | Plain tees; Printed tees; Polos; Casual shirts; Knitted tops; Overshirts; Sweatshirts or hoodies; Jackets or blazers | Men’s path only. Shown on one screen together with G02M. |
| 13b | G02M | ☑ | ☐ | _Second group on the same screen_ | Jeans; Chinos; Tailored trousers; Relaxed trousers; Shorts | Same screen as G01M |
| 14 | G03M | ☑ | ☐ | Anything here you WOULDN’T wear?<br>_Tap to EXCLUDE any footwear you wouldn’t wear._ | Trainers; Loafers; Lace-up formal shoes; Boots; Sandals | Men’s path only. Exclusions only. |
| 15 | H01 | ☑ | ☐ | Is there anything about your hair coverage we might miss in a photo?<br>_Share anything a photograph might not make clear._ | Nothing in particular; Thinner areas; Patches with less hair; Hairline moving back; Shaved head; No hair; Not sure | Everyone. “No hair” skips H04M/H04W, HCOL, H06, H07, H02 and H03. |
| 16 | H04M | ☑ | ☐ | What changes to your hair would you be comfortable with?<br>_Tell us your length boundaries. You don’t need to choose the haircut._ | Going shorter; Keeping roughly this length; Growing it longer; Open to either shorter or longer; Not sure | Men’s path, unless H01 = No hair. |
| 17 | HCOL | ☑ | ☐ | Would you consider changing your hair colour?<br>_This is openness to a suggestion, not a commitment to colouring._ | Keep my current colour; Open to a subtle change; Open to a noticeable change; Not sure | Both paths, unless H01 = No hair. |
| 18 | H06 | ☑ | ☐ | How much time would you realistically spend styling your hair?<br>_The routine matters as much as the reference photo._ | Almost none; A few minutes; Happy to spend more time; Depends on the day | Unless H01 = No hair. |
| 19 | H07 | ☑ | ☐ | How often would you be happy to visit a barber or salon?<br>_Your visit preference helps keep the suggestions practical._ | Every 2–3 weeks; About monthly; Every 2–3 months; As rarely as possible; Not sure | Unless H01 = No hair. |
| 20 | F01M | ☑ | ☐ | What facial hair do you have now?<br>_Start with what you have now. Permission to change it comes later._ | Clean-shaven; Stubble; Beard; Moustache; A combination; No facial-hair advice | Men’s path only. “No facial-hair advice” skips F02 and F03. |
| 21 | A01M | ☑ | ☐ | Which accessories would you be happy for us to suggest?<br>_Tap what you’re open to wearing. You don’t need to own it._ | Watch; Smartwatch; Necklace or chain; Rings; Bracelet; Earrings; Glasses; Sunglasses; None; Not sure | Men’s path only. Any accessory → A02, A03. Glasses/Sunglasses → A04A, A04. |
| 22 | FR02 | ☑ | ☐ | Which kinds of fragrance would you enjoy?<br>_Choose any that sound pleasant. We’ll explain what to sample._ | Fresh citrus; Clean and airy; Green or herbal; Soft flowers; Warm wood; Spicy; Sweet or vanilla; Not sure; I prefer no fragrance | Both paths. “I prefer no fragrance” skips FR03 and FR04. |
| — | Contact | | | Where should we send your style guide? | First name; Email address | Between phases |
| — | Offer | | | The best version of you awaits. | Checkout | Between phases |
| — | Photos | | ☑ | Seven guided photos (below) | JPEG, PNG, WebP | After payment, before the questions below |
| 23 | B01 | ☐ | ☑ | How tall are you?<br>_Your approximate height helps give those proportions context._ | _cm · in · feet + inches_ | Everyone. cm or in (or feet + inches). |
| 24 | B02 | ☐ | ☑ | What is your current weight?<br>_Enter your current weight. This gives the fit guidance context, without a body score._ | _kg · lb_ | Everyone. kg or lb. |
| 25 | B03 | ☐ | ☑ | What would you like us to keep in mind about your build?<br>_Choose more than one if it fits. Not sure is welcome._ | Narrower frame; Broader shoulders; Fuller waist or sides; Fuller hips or thighs; Waist narrower than shoulders or hips; Not sure | Everyone. |
| 26 | C03 | ☐ | ☑ | Where do you spend most of your day?<br>_This helps decide when a layer earns its place._ | Mostly indoors; Air-conditioned indoors; Mostly outdoors; A mix | Everyone. |
| 27 | E02 | ☐ | ☑ | How noticeable would you feel comfortable looking?<br>_This is about noticeability, not how formally you dress._ | Keep it subtle; One bold colour or detail; Bold overall; Not sure | Only when C04 includes “Evenings, outings or parties”. |
| 28 | X01 | ☐ | ☑ | What activity do you mainly do?<br>_Choose your activities. Technical footwear needs activity-specific context._ | Mixed gym; Weight training; Running; Yoga or studio; Walking or hiking; Other; Not sure | Only when C04 includes “Gym or exercise”. |
| 29 | X02 | ☐ | ☑ | Is your exercise usually indoors or outdoors?<br>_Your exercise setting can differ from the rest of your day._ | Indoors; Outdoors; Both | Only when C04 includes “Gym or exercise”. |
| 30 | H02 | ☐ | ☑ | How does your hair naturally dry?<br>_Think about how it dries without heat styling._ | Straight; Wavy; Curly; Coily; Not sure | Unless H01 = No hair. |
| 31 | H03 | ☐ | ☑ | How full does your hair usually look?<br>_Think overall coverage, not the thickness of each strand._ | Thick and full; Somewhere in between; Thin or sparse; Not sure | Unless H01 = No hair. |
| 32 | F02 | ☐ | ☑ | How does your facial hair usually grow?<br>_Use what you know from current or past facial hair._ | Fairly evenly; Patchy in places; Not sure | Men’s path only, unless F01M = No facial-hair advice. |
| 33 | F03 | ☐ | ☑ | What would you be comfortable trying?<br>_Choose only changes you’d be happy to consider._ | Clean-shaven; Stubble; A beard; A moustache; Only neaten what I have; No changes | Men’s path only, unless F01M = No facial-hair advice. |
| 34 | R01 | ☐ | ☑ | What changes to your brows would you be comfortable with?<br>_Your comfort decides how much brow grooming belongs in the guide._ | Leave them alone; Tidy a few stray hairs; Open to a subtle change; Not sure | Both paths. |
| 35 | K01 | ☐ | ☑ | How does your skin usually feel?<br>_Your skin’s everyday feel helps shape nonmedical care guidance._ | Comfortable; Oily or shiny; Dry or tight; Mixed; Not sure | Everyone. Mixed → K02. |
| 36 | K02 | ☐ | ☑ | Which areas feel oily or dry?<br>_Mark only the areas you know. Unmarked stays unknown._ | Areas: Nose, Forehead, Cheeks, Chin. Each: Leave unspecified; Oily; Dry; Comfortable; Not sure | Only when K01 = Mixed. Regions: Nose, Forehead, Cheeks, Chin. |
| 37 | A02 | ☐ | ☑ | How noticeable would you be comfortable with your accessories being?<br>_Accessory impact is its own choice, separate from outfit boldness._ | Subtle; Noticeable but simple; Bold; Not sure | Only when an accessory (not None/Not sure) was selected in A01M/A01W. |
| 38 | A03 | ☐ | ☑ | Any accessory materials or sensations you avoid?<br>_Choose materials or sensations you want to avoid._ | Heavy pieces; Tight bands; Leather; Certain metals; Sweaty straps; Not sure | Only when an accessory was selected. Strap options appear only for watches/bracelets. |
| 39 | A04A | ☐ | ☑ | Do you wear prescription glasses?<br>_No prescription numbers needed._ | Daily; Sometimes; No | Only when Glasses or Sunglasses was selected in A01M/A01W. |
| 40 | A04 | ☐ | ☑ | What would you like us to suggest for eyewear?<br>_Choose what you’d like suggestions for._ | Everyday frame styles; Sunglasses styles; Both; Neither; Not sure | After A04A, on the eyewear branch. |
| 41 | FR03 | ☐ | ☑ | How noticeable would you like your fragrance to be?<br>_This guides what to sample, not a promise about projection._ | Only up close; Noticeable nearby; More noticeable for evenings; Not sure | Unless FR02 = I prefer no fragrance. |
| 42 | FR04 | ☐ | ☑ | Which fragrances would you AVOID?<br>_Select only the scents you don’t want._ | Strong scents; Very sweet scents; Floral scents; Smoky scents; Not sure; Skip | Optional. Unless FR02 = I prefer no fragrance. |

## Feminine styling

| # | ID | Before payment | After payment | Question (helper in italics) | Options | Shown when |
|---|---|:-:|:-:|---|---|---|
| 1 | S01 | ☑ | ☐ | Which styling feels most like you?<br>_Choose the style you most identify with._ | Masculine styling; Feminine styling | Everyone. Selects the men’s or women’s question, garment, length and accessory sets. |
| 2 | AGE01 | ☑ | ☐ | How old are you?<br>_Styling should fit your stage of life and your preferences._ | _Whole number, age in years_ | Everyone. Required whole number of years. |
| 3 | C01 | ☑ | ☐ | How much change would you feel comfortable with?<br>_Your pace shapes the suggestions across your whole look._ | Small refresh; Noticeable change, still me; Open to a big change; Not sure | Everyone. |
| 4 | C04 | ☑ | ☐ | Which of these are part of your life?<br>_Choose all that are part of your life._ | Everyday casual: friends, lunch and errands; At home; Work or formal occasions; Evenings, outings or parties; Gym or exercise | Everyone. Work → O01. Evenings → E01 (and E02 later). Gym → X01, X02 later. |
| 5 | O01 | ☑ | ☐ | Does your workplace or formal occasion have a dress code?<br>_The dress code sets the boundaries; the details make it yours._ | No special rules; Casual; Business casual; Formal; Uniform or specific rules; Not sure | Only when C04 includes “Work or formal occasions”. |
| 6 | E01 | ☑ | ☐ | When you go out, what would you feel comfortable in?<br>_Choose the levels of dressiness you would enjoy._ | My usual casual clothes; A little more dressed up; A dressier evening outfit; Depends on the occasion | Only when C04 includes “Evenings, outings or parties”. |
| 7 | C02 | ☑ | ☐ | What weather should these outfits work in?<br>_This shapes fabrics and layers for the conditions you dress in._ | Hot and humid; Hot and dry; Mild; Cold; Mixed seasons; Not sure | Everyone. |
| 8 | B04 | ☑ | ☐ | Where do your clothes tend to miss the fit?<br>_Think about the clothes—not anything you need to change about your body._ | Shoulders; Chest; Waist; Hips or seat; Thighs; Sleeve length; Trouser length; Nothing in particular; Not sure | Everyone. Women’s path shows “Chest/bust” instead of “Chest”. |
| 9 | C05 | ☑ | ☐ | How close or loose would you be comfortable wearing clothes?<br>_Choose the amount of room that feels comfortable. We’ll work out the cuts and combinations._ | Close to the body; A little room; Loose; Very loose; Different for different clothes; Not sure | Everyone. |
| 10 | C06W | ☑ | ☐ | Which of these do you NOT feel comfortable wearing?<br>_Select only sleeves, necklines or lengths you do NOT feel comfortable wearing. Unselected does not mean preferred._ | **Sleeves:** Sleeveless, Short sleeves, Elbow-length sleeves, Long sleeves / **Necklines:** Higher neck, Open neck, Deeper neckline / **Lengths:** Above-knee, Knee-length, Below-knee, Full length | Women’s path only. Exclusions only. |
| 11 | C07 | ☑ | ☐ | Anything you find uncomfortable in clothes?<br>_Choose what you’d like us to avoid._ | Clingy fabric; See-through fabric; Scratchy fabric; Heavy layers; Tight waistbands; Restrictive sleeves or legs; Not sure | Everyone. Exclusions only. |
| 12 | C08 | ☑ | ☐ | Which of these do you NOT feel comfortable wearing?<br>_Select colours or patterns you do NOT feel comfortable wearing._ | Plain colours; Subtle patterns; Bright colours; Large prints; Not sure | Everyone. Exclusions only. |
| 13 | G01W | ☑ | ☐ | Anything you NEVER wear?<br>_Tap to EXCLUDE. Untapped pieces stay available to consider._ | Tees; Shirts; Blouses; Knitted tops; Camisoles or sleeveless tops; Longer tops or tunics; Cardigans; Sweatshirts or hoodies; Jackets or blazers | Women’s path only. Shown on one screen together with G02W. |
| 13b | G02W | ☑ | ☐ | _Second group on the same screen_ | Jeans; Trousers; Shorts; Skirts; Dresses; Jumpsuits | Same screen as G01W |
| 14 | G03W | ☑ | ☐ | Anything here you WOULDN’T wear?<br>_Tap to EXCLUDE any footwear you wouldn’t wear._ | Trainers; Flats; Loafers; Flat sandals; Ankle boots; Tall boots; Low or block heels; Higher heels | Women’s path only. Exclusions only. |
| 15 | H01 | ☑ | ☐ | Is there anything about your hair coverage we might miss in a photo?<br>_Share anything a photograph might not make clear._ | Nothing in particular; Thinner areas; Patches with less hair; Hairline moving back; Shaved head; No hair; Not sure | Everyone. “No hair” skips H04M/H04W, HCOL, H06, H07, H02 and H03. |
| 16 | H04W | ☑ | ☐ | What changes to your hair would you be comfortable with?<br>_Tell us what you’re open to—and what you want to keep._ | Only a small trim; Noticeably shorter; Keep roughly this length; Grow longer; Open to shorter or longer; Keep enough length to tie back; Not sure | Women’s path, unless H01 = No hair. |
| 17 | HCOL | ☑ | ☐ | Would you consider changing your hair colour?<br>_This is openness to a suggestion, not a commitment to colouring._ | Keep my current colour; Open to a subtle change; Open to a noticeable change; Not sure | Both paths, unless H01 = No hair. |
| 18 | H06 | ☑ | ☐ | How much time would you realistically spend styling your hair?<br>_The routine matters as much as the reference photo._ | Almost none; A few minutes; Happy to spend more time; Depends on the day | Unless H01 = No hair. |
| 19 | H07 | ☑ | ☐ | How often would you be happy to visit a barber or salon?<br>_Your visit preference helps keep the suggestions practical._ | Every 2–3 weeks; About monthly; Every 2–3 months; As rarely as possible; Not sure | Unless H01 = No hair. |
| 20 | A01W | ☑ | ☐ | Which accessories would you be happy for us to suggest?<br>_Tap what you’re open to wearing. You don’t need to own it._ | Earrings; Necklaces; Rings; Bracelets or bangles; Watch; Smartwatch; Glasses; Sunglasses; None; Not sure | Women’s path only. Any accessory → A02, A03. Glasses/Sunglasses → A04A, A04. |
| 21 | FR02 | ☑ | ☐ | Which kinds of fragrance would you enjoy?<br>_Choose any that sound pleasant. We’ll explain what to sample._ | Fresh citrus; Clean and airy; Green or herbal; Soft flowers; Warm wood; Spicy; Sweet or vanilla; Not sure; I prefer no fragrance | Both paths. “I prefer no fragrance” skips FR03 and FR04. |
| — | Contact | | | Where should we send your style guide? | First name; Email address | Between phases |
| — | Offer | | | The best version of you awaits. | Checkout | Between phases |
| — | Photos | | ☑ | Seven guided photos (below) | JPEG, PNG, WebP | After payment, before the questions below |
| 22 | B01 | ☐ | ☑ | How tall are you?<br>_Your approximate height helps give those proportions context._ | _cm · in · feet + inches_ | Everyone. cm or in (or feet + inches). |
| 23 | B02 | ☐ | ☑ | What is your current weight?<br>_Enter your current weight. This gives the fit guidance context, without a body score._ | _kg · lb_ | Everyone. kg or lb. |
| 24 | B03 | ☐ | ☑ | What would you like us to keep in mind about your build?<br>_Choose more than one if it fits. Not sure is welcome._ | Narrower frame; Broader shoulders; Fuller waist or sides; Fuller hips or thighs; Waist narrower than shoulders or hips; Not sure | Everyone. |
| 25 | C03 | ☐ | ☑ | Where do you spend most of your day?<br>_This helps decide when a layer earns its place._ | Mostly indoors; Air-conditioned indoors; Mostly outdoors; A mix | Everyone. |
| 26 | E02 | ☐ | ☑ | How noticeable would you feel comfortable looking?<br>_This is about noticeability, not how formally you dress._ | Keep it subtle; One bold colour or detail; Bold overall; Not sure | Only when C04 includes “Evenings, outings or parties”. |
| 27 | X01 | ☐ | ☑ | What activity do you mainly do?<br>_Choose your activities. Technical footwear needs activity-specific context._ | Mixed gym; Weight training; Running; Yoga or studio; Walking or hiking; Other; Not sure | Only when C04 includes “Gym or exercise”. |
| 28 | X02 | ☐ | ☑ | Is your exercise usually indoors or outdoors?<br>_Your exercise setting can differ from the rest of your day._ | Indoors; Outdoors; Both | Only when C04 includes “Gym or exercise”. |
| 29 | H02 | ☐ | ☑ | How does your hair naturally dry?<br>_Think about how it dries without heat styling._ | Straight; Wavy; Curly; Coily; Not sure | Unless H01 = No hair. |
| 30 | H03 | ☐ | ☑ | How full does your hair usually look?<br>_Think overall coverage, not the thickness of each strand._ | Thick and full; Somewhere in between; Thin or sparse; Not sure | Unless H01 = No hair. |
| 31 | R01 | ☐ | ☑ | What changes to your brows would you be comfortable with?<br>_Your comfort decides how much brow grooming belongs in the guide._ | Leave them alone; Tidy a few stray hairs; Open to a subtle change; Not sure | Both paths. |
| 32 | K01 | ☐ | ☑ | How does your skin usually feel?<br>_Your skin’s everyday feel helps shape nonmedical care guidance._ | Comfortable; Oily or shiny; Dry or tight; Mixed; Not sure | Everyone. Mixed → K02. |
| 33 | K02 | ☐ | ☑ | Which areas feel oily or dry?<br>_Mark only the areas you know. Unmarked stays unknown._ | Areas: Nose, Forehead, Cheeks, Chin. Each: Leave unspecified; Oily; Dry; Comfortable; Not sure | Only when K01 = Mixed. Regions: Nose, Forehead, Cheeks, Chin. |
| 34 | A02 | ☐ | ☑ | How noticeable would you be comfortable with your accessories being?<br>_Accessory impact is its own choice, separate from outfit boldness._ | Subtle; Noticeable but simple; Bold; Not sure | Only when an accessory (not None/Not sure) was selected in A01M/A01W. |
| 35 | A03 | ☐ | ☑ | Any accessory materials or sensations you avoid?<br>_Choose materials or sensations you want to avoid._ | Heavy pieces; Tight bands; Leather; Certain metals; Sweaty straps; Not sure | Only when an accessory was selected. Strap options appear only for watches/bracelets. |
| 36 | A04A | ☐ | ☑ | Do you wear prescription glasses?<br>_No prescription numbers needed._ | Daily; Sometimes; No | Only when Glasses or Sunglasses was selected in A01M/A01W. |
| 37 | A04 | ☐ | ☑ | What would you like us to suggest for eyewear?<br>_Choose what you’d like suggestions for._ | Everyday frame styles; Sunglasses styles; Both; Neither; Not sure | After A04A, on the eyewear branch. |
| 38 | FR03 | ☐ | ☑ | How noticeable would you like your fragrance to be?<br>_This guides what to sample, not a promise about projection._ | Only up close; Noticeable nearby; More noticeable for evenings; Not sure | Unless FR02 = I prefer no fragrance. |
| 39 | FR04 | ☐ | ☑ | Which fragrances would you AVOID?<br>_Select only the scents you don’t want._ | Strong scents; Very sweet scents; Floral scents; Smoky scents; Not sure; Skip | Optional. Unless FR02 = I prefer no fragrance. |

## Seven guided photos (after payment)

| # | Prompt | Instruction |
|---|---|---|
| 01 | Face close-up, from the front | Face forward, keeping your hairline and chin in frame. |
| 02 | Head, left profile | Turn your head fully left side-on, keeping your hairline, ear and chin visible. |
| 03 | Head, right profile | Turn your head fully right side-on, keeping your opposite profile and ear visible. |
| 04 | Hair & crown, from rear | Turn away from the camera so the crown and texture of your hair are clear. |
| 05 | Full body, from the front | Face forward, with your whole body in frame from head to toe. |
| 06 | Full body, from the side | Stand side-on in your natural posture, with your whole body in frame. |
| 07 | Wrist & hand undertone | Hold your inner wrist and back of hand in natural light to capture skin undertone. |

## Not connected yet

- **Checkout:** no payment gateway exists. The offer screen's Pay button is disabled; a clearly labelled *Preview the next steps (no payment taken)* link opens the after-payment phase for testing. It never marks anything as paid.
- **Photos:** kept in the browser tab only (never stored or uploaded); a page reload asks for them again.
- **Submit for review:** shows a preview confirmation that says nothing was sent. Connect it to the backend (`src/services/aatheiaApi.ts`) before launch.
