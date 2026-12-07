# AATHEIA questionnaire: question inventory

Generated from the live quiz data (`src/data/questionnaire/catalog.ts` and `sequences.ts`), the single source the quiz renders from. Question wording and answer options are shown exactly as stored. This content was verified word-for-word against the live aatheia.com questionnaire in an earlier phase.

- Catalogue: **49 questions** in total (shared + men's-only + women's-only).
- Men's path: **42 possible screens** (22 before checkout + 20 "remaining details"). A visitor sees **22–42**, depending on conditional answers.
- Women's path: **39 possible screens** (21 + 18). A visitor sees **21–39**.
- G01M/G02M and G01W/G02W (tops + bottoms exclusions) appear together on one screen.

Columns: order on the path · ID · audience · question (helper line in italics) · answer options · when it is shown.

## Men's path

### Before checkout

| # | ID | Audience | Question | Options | Shown when |
|---|---|---|---|---|---|
| 1 | S01 | both | Which styling feels most like you?<br>_Choose the style you most identify with._ | Masculine styling; Feminine styling | Everyone. Selects the men’s or women’s question, garment, length and accessory sets. |
| 2 | AGE01 | both | How old are you?<br>_Styling should fit your stage of life and your preferences._ | _age input_ | Everyone. Required whole number of years. |
| 3 | C01 | both | How much change would you feel comfortable with?<br>_Your pace shapes the suggestions across your whole look._ | Small refresh; Noticeable change, still me; Open to a big change; Not sure | Everyone. |
| 4 | C04 | both | Which of these are part of your life?<br>_Choose all that are part of your life._ | Everyday casual: friends, lunch and errands; At home; Work or formal occasions; Evenings, outings or parties; Gym or exercise | Everyone. Work → O01. Evenings → E01 (and E02 later). Gym → X01, X02 later. |
| 5 | O01 | both | Does your workplace or formal occasion have a dress code?<br>_The dress code sets the boundaries; the details make it yours._ | No special rules; Casual; Business casual; Formal; Uniform or specific rules; Not sure | Only when C04 includes “Work or formal occasions”. |
| 6 | E01 | both | When you go out, what would you feel comfortable in?<br>_Choose the levels of dressiness you would enjoy._ | My usual casual clothes; A little more dressed up; A dressier evening outfit; Depends on the occasion | Only when C04 includes “Evenings, outings or parties”. |
| 7 | C02 | both | What weather should these outfits work in?<br>_This shapes fabrics and layers for the conditions you dress in._ | Hot and humid; Hot and dry; Mild; Cold; Mixed seasons; Not sure | Everyone. |
| 8 | B04 | both | Where do your clothes tend to miss the fit?<br>_Think about the clothes—not anything you need to change about your body._ | Shoulders; Chest; Waist; Hips or seat; Thighs; Sleeve length; Trouser length; Nothing in particular; Not sure | Everyone. Women’s path shows “Chest/bust” instead of “Chest”. |
| 9 | C05 | both | How close or loose would you be comfortable wearing clothes?<br>_Choose the amount of room that feels comfortable. We’ll work out the cuts and combinations._ | Close to the body; A little room; Loose; Very loose; Different for different clothes; Not sure | Everyone. |
| 10 | C06M | men | Which of these do you NOT feel comfortable wearing?<br>_Select only sleeves, necklines or lengths you do NOT feel comfortable wearing. Unselected does not mean preferred._ | **sleeves:** Sleeveless, Short sleeves, Long sleeves / **neck:** Closed neck, Open collar / **length:** Shorter shorts, Longer shorts, Full trousers | Men’s path only. Exclusions only. |
| 11 | C07 | both | Anything you find uncomfortable in clothes?<br>_Choose what you’d like us to avoid._ | Clingy fabric; See-through fabric; Scratchy fabric; Heavy layers; Tight waistbands; Restrictive sleeves or legs; None; Not sure | Everyone. Exclusions only. |
| 12 | C08 | both | Which of these do you NOT feel comfortable wearing?<br>_Select colours or patterns you do NOT feel comfortable wearing._ | Plain colours; Subtle patterns; Bright colours; Large prints; Not sure; Nothing to rule out | Everyone. Exclusions only. |
| 13 | G01M | men | Anything you NEVER wear?<br>_Tap to EXCLUDE. Untapped pieces stay available to consider._ | Plain tees; Printed tees; Polos; Casual shirts; Knitted tops; Overshirts; Sweatshirts or hoodies; Jackets or blazers | Men’s path only. Shown on one screen together with G02M. |
| 13b | G02M | men | Anything here you wouldn’t wear?<br>_Tap to EXCLUDE. This is not a shopping list._ | Jeans; Chinos; Tailored trousers; Relaxed trousers; Shorts | Same screen as G01M. Men’s path only. Never a screen of its own: rendered inside G01M. |
| 14 | G03M | men | Anything here you WOULDN’T wear?<br>_Tap to EXCLUDE any footwear you wouldn’t wear._ | Trainers; Loafers; Lace-up formal shoes; Boots; Sandals | Men’s path only. Exclusions only. |
| 15 | H01 | both | Is there anything about your hair coverage we might miss in a photo?<br>_Share anything a photograph might not make clear._ | Nothing in particular; Thinner areas; Patches with less hair; Hairline moving back; Shaved head; No hair; Not sure | Everyone. “No hair” skips H04M/H04W, HCOL, H06, H07, H02 and H03. |
| 16 | H04M | men | What changes to your hair would you be comfortable with?<br>_Tell us your length boundaries. You don’t need to choose the haircut._ | Going shorter; Keeping roughly this length; Growing it longer; Open to either shorter or longer; Not sure | Men’s path, unless H01 = No hair. |
| 17 | HCOL | both | Would you consider changing your hair colour?<br>_This is openness to a suggestion, not a commitment to colouring._ | Keep my current colour; Open to a subtle change; Open to a noticeable change; Not sure | Both paths, unless H01 = No hair. |
| 18 | H06 | both | How much time would you realistically spend styling your hair?<br>_The routine matters as much as the reference photo._ | Almost none; A few minutes; Happy to spend more time; Depends on the day | Unless H01 = No hair. |
| 19 | H07 | both | How often would you be happy to visit a barber or salon?<br>_Your visit preference helps keep the suggestions practical._ | Every 2–3 weeks; About monthly; Every 2–3 months; As rarely as possible; Not sure | Unless H01 = No hair. |
| 20 | F01M | men | What facial hair do you have now?<br>_Start with what you have now. Permission to change it comes later._ | Clean-shaven; Stubble; Beard; Moustache; A combination; No facial-hair advice | Men’s path only. “No facial-hair advice” skips F02 and F03. |
| 21 | A01M | men | Which accessories would you be happy for us to suggest?<br>_Tap what you’re open to wearing. You don’t need to own it._ | Watch; Smartwatch; Necklace or chain; Rings; Bracelet; Earrings; Glasses; Sunglasses; None; Not sure | Men’s path only. Any accessory → A02, A03. Glasses/Sunglasses → A04A, A04. |
| 22 | FR02 | both | Which kinds of fragrance would you enjoy?<br>_Choose any that sound pleasant. We’ll explain what to sample._ | Fresh citrus; Clean and airy; Green or herbal; Soft flowers; Warm wood; Spicy; Sweet or vanilla; Not sure; I prefer no fragrance | Both paths. “I prefer no fragrance” skips FR03 and FR04. |

### Your remaining details (after the summary)

| # | ID | Audience | Question | Options | Shown when |
|---|---|---|---|---|---|
| 1 | B01 | both | How tall are you?<br>_Your approximate height helps give those proportions context._ | _measurement input_ | Everyone. cm or in (or feet + inches). |
| 2 | B02 | both | What is your current weight?<br>_Enter your current weight. This gives the fit guidance context, without a body score._ | _measurement input_ | Everyone. kg or lb. |
| 3 | B03 | both | What would you like us to keep in mind about your build?<br>_Choose more than one if it fits. Not sure is welcome._ | Narrower frame; Broader shoulders; Fuller waist or sides; Fuller hips or thighs; Waist narrower than shoulders or hips; Not sure | Everyone. |
| 4 | C03 | both | Where do you spend most of your day?<br>_This helps decide when a layer earns its place._ | Mostly indoors; Air-conditioned indoors; Mostly outdoors; A mix | Everyone. |
| 5 | E02 | both | How noticeable would you feel comfortable looking?<br>_This is about noticeability, not how formally you dress._ | Keep it subtle; One bold colour or detail; Bold overall; Not sure | Only when C04 includes “Evenings, outings or parties”. |
| 6 | X01 | both | What activity do you mainly do?<br>_Choose your activities. Technical footwear needs activity-specific context._ | Mixed gym; Weight training; Running; Yoga or studio; Walking or hiking; Other; Not sure | Only when C04 includes “Gym or exercise”. |
| 7 | X02 | both | Is your exercise usually indoors or outdoors?<br>_Your exercise setting can differ from the rest of your day._ | Indoors; Outdoors; Both | Only when C04 includes “Gym or exercise”. |
| 8 | H02 | both | How does your hair naturally dry?<br>_Think about how it dries without heat styling._ | Straight; Wavy; Curly; Coily; Not sure | Unless H01 = No hair. |
| 9 | H03 | both | How full does your hair usually look?<br>_Think overall coverage, not the thickness of each strand._ | Thick and full; Somewhere in between; Thin or sparse; Not sure | Unless H01 = No hair. |
| 10 | F02 | men | How does your facial hair usually grow?<br>_Use what you know from current or past facial hair._ | Fairly evenly; Patchy in places; Not sure | Men’s path only, unless F01M = No facial-hair advice. |
| 11 | F03 | men | What would you be comfortable trying?<br>_Choose only changes you’d be happy to consider._ | Clean-shaven; Stubble; A beard; A moustache; Only neaten what I have; No changes | Men’s path only, unless F01M = No facial-hair advice. |
| 12 | R01 | both | What changes to your brows would you be comfortable with?<br>_Your comfort decides how much brow grooming belongs in the guide._ | Leave them alone; Tidy a few stray hairs; Open to a subtle change; Not sure | Both paths. |
| 13 | K01 | both | How does your skin usually feel?<br>_Your skin’s everyday feel helps shape nonmedical care guidance._ | Comfortable; Oily or shiny; Dry or tight; Mixed; Not sure | Everyone. Mixed → K02. |
| 14 | K02 | both | Which areas feel oily or dry?<br>_Mark only the areas you know. Unmarked stays unknown._ | Oily; Dry; Comfortable; Not sure | Only when K01 = Mixed. Regions: Nose, Forehead, Cheeks, Chin. |
| 15 | A02 | both | How noticeable would you be comfortable with your accessories being?<br>_Accessory impact is its own choice, separate from outfit boldness._ | Subtle; Noticeable but simple; Bold; Not sure | Only when an accessory (not None/Not sure) was selected in A01M/A01W. |
| 16 | A03 | both | Any accessory materials or sensations you avoid?<br>_Choose materials or sensations you want to avoid._ | Heavy pieces; Tight bands; Leather; Certain metals; Sweaty straps; None; Not sure | Only when an accessory was selected. Strap options appear only for watches/bracelets. |
| 17 | A04A | both | Do you wear prescription glasses?<br>_No prescription numbers needed._ | Daily; Sometimes; No | Only when Glasses or Sunglasses was selected in A01M/A01W. |
| 18 | A04 | both | What would you like us to suggest for eyewear?<br>_Choose what you’d like suggestions for._ | Everyday frame styles; Sunglasses styles; Both; Neither; Not sure | After A04A, on the eyewear branch. |
| 19 | FR03 | both | How noticeable would you like your fragrance to be?<br>_This guides what to sample, not a promise about projection._ | Only up close; Noticeable nearby; More noticeable for evenings; Not sure | Unless FR02 = I prefer no fragrance. |
| 20 | FR04 | both | Which fragrances would you AVOID?<br>_Select only the scents you don’t want._ | Strong scents; Very sweet scents; Floral scents; Smoky scents; None; Not sure; Skip | Optional. Unless FR02 = I prefer no fragrance. |

## Women's path

### Before checkout

| # | ID | Audience | Question | Options | Shown when |
|---|---|---|---|---|---|
| 1 | S01 | both | Which styling feels most like you?<br>_Choose the style you most identify with._ | Masculine styling; Feminine styling | Everyone. Selects the men’s or women’s question, garment, length and accessory sets. |
| 2 | AGE01 | both | How old are you?<br>_Styling should fit your stage of life and your preferences._ | _age input_ | Everyone. Required whole number of years. |
| 3 | C01 | both | How much change would you feel comfortable with?<br>_Your pace shapes the suggestions across your whole look._ | Small refresh; Noticeable change, still me; Open to a big change; Not sure | Everyone. |
| 4 | C04 | both | Which of these are part of your life?<br>_Choose all that are part of your life._ | Everyday casual: friends, lunch and errands; At home; Work or formal occasions; Evenings, outings or parties; Gym or exercise | Everyone. Work → O01. Evenings → E01 (and E02 later). Gym → X01, X02 later. |
| 5 | O01 | both | Does your workplace or formal occasion have a dress code?<br>_The dress code sets the boundaries; the details make it yours._ | No special rules; Casual; Business casual; Formal; Uniform or specific rules; Not sure | Only when C04 includes “Work or formal occasions”. |
| 6 | E01 | both | When you go out, what would you feel comfortable in?<br>_Choose the levels of dressiness you would enjoy._ | My usual casual clothes; A little more dressed up; A dressier evening outfit; Depends on the occasion | Only when C04 includes “Evenings, outings or parties”. |
| 7 | C02 | both | What weather should these outfits work in?<br>_This shapes fabrics and layers for the conditions you dress in._ | Hot and humid; Hot and dry; Mild; Cold; Mixed seasons; Not sure | Everyone. |
| 8 | B04 | both | Where do your clothes tend to miss the fit?<br>_Think about the clothes—not anything you need to change about your body._ | Shoulders; Chest; Waist; Hips or seat; Thighs; Sleeve length; Trouser length; Nothing in particular; Not sure | Everyone. Women’s path shows “Chest/bust” instead of “Chest”. |
| 9 | C05 | both | How close or loose would you be comfortable wearing clothes?<br>_Choose the amount of room that feels comfortable. We’ll work out the cuts and combinations._ | Close to the body; A little room; Loose; Very loose; Different for different clothes; Not sure | Everyone. |
| 10 | C06W | women | Which of these do you NOT feel comfortable wearing?<br>_Select only sleeves, necklines or lengths you do NOT feel comfortable wearing. Unselected does not mean preferred._ | **sleeves:** Sleeveless, Short sleeves, Elbow-length sleeves, Long sleeves / **neck:** Higher neck, Open neck, Deeper neckline / **length:** Above-knee, Knee-length, Below-knee, Full length | Women’s path only. Exclusions only. |
| 11 | C07 | both | Anything you find uncomfortable in clothes?<br>_Choose what you’d like us to avoid._ | Clingy fabric; See-through fabric; Scratchy fabric; Heavy layers; Tight waistbands; Restrictive sleeves or legs; None; Not sure | Everyone. Exclusions only. |
| 12 | C08 | both | Which of these do you NOT feel comfortable wearing?<br>_Select colours or patterns you do NOT feel comfortable wearing._ | Plain colours; Subtle patterns; Bright colours; Large prints; Not sure; Nothing to rule out | Everyone. Exclusions only. |
| 13 | G01W | women | Anything you NEVER wear?<br>_Tap to EXCLUDE. Untapped pieces stay available to consider._ | Tees; Shirts; Blouses; Knitted tops; Camisoles or sleeveless tops; Longer tops or tunics; Cardigans; Sweatshirts or hoodies; Jackets or blazers | Women’s path only. Shown on one screen together with G02W. |
| 13b | G02W | women | Anything here you wouldn’t wear?<br>_Tap to EXCLUDE. This is not a shopping list._ | Jeans; Trousers; Shorts; Skirts; Dresses; Jumpsuits | Same screen as G01W. Women’s path only. Never a screen of its own: rendered inside G01W. |
| 14 | G03W | women | Anything here you WOULDN’T wear?<br>_Tap to EXCLUDE any footwear you wouldn’t wear._ | Trainers; Flats; Loafers; Flat sandals; Ankle boots; Tall boots; Low or block heels; Higher heels | Women’s path only. Exclusions only. |
| 15 | H01 | both | Is there anything about your hair coverage we might miss in a photo?<br>_Share anything a photograph might not make clear._ | Nothing in particular; Thinner areas; Patches with less hair; Hairline moving back; Shaved head; No hair; Not sure | Everyone. “No hair” skips H04M/H04W, HCOL, H06, H07, H02 and H03. |
| 16 | H04W | women | What changes to your hair would you be comfortable with?<br>_Tell us what you’re open to—and what you want to keep._ | Only a small trim; Noticeably shorter; Keep roughly this length; Grow longer; Open to shorter or longer; Keep enough length to tie back; Not sure | Women’s path, unless H01 = No hair. |
| 17 | HCOL | both | Would you consider changing your hair colour?<br>_This is openness to a suggestion, not a commitment to colouring._ | Keep my current colour; Open to a subtle change; Open to a noticeable change; Not sure | Both paths, unless H01 = No hair. |
| 18 | H06 | both | How much time would you realistically spend styling your hair?<br>_The routine matters as much as the reference photo._ | Almost none; A few minutes; Happy to spend more time; Depends on the day | Unless H01 = No hair. |
| 19 | H07 | both | How often would you be happy to visit a barber or salon?<br>_Your visit preference helps keep the suggestions practical._ | Every 2–3 weeks; About monthly; Every 2–3 months; As rarely as possible; Not sure | Unless H01 = No hair. |
| 20 | A01W | women | Which accessories would you be happy for us to suggest?<br>_Tap what you’re open to wearing. You don’t need to own it._ | Earrings; Necklaces; Rings; Bracelets or bangles; Watch; Smartwatch; Glasses; Sunglasses; None; Not sure | Women’s path only. Any accessory → A02, A03. Glasses/Sunglasses → A04A, A04. |
| 21 | FR02 | both | Which kinds of fragrance would you enjoy?<br>_Choose any that sound pleasant. We’ll explain what to sample._ | Fresh citrus; Clean and airy; Green or herbal; Soft flowers; Warm wood; Spicy; Sweet or vanilla; Not sure; I prefer no fragrance | Both paths. “I prefer no fragrance” skips FR03 and FR04. |

### Your remaining details (after the summary)

| # | ID | Audience | Question | Options | Shown when |
|---|---|---|---|---|---|
| 1 | B01 | both | How tall are you?<br>_Your approximate height helps give those proportions context._ | _measurement input_ | Everyone. cm or in (or feet + inches). |
| 2 | B02 | both | What is your current weight?<br>_Enter your current weight. This gives the fit guidance context, without a body score._ | _measurement input_ | Everyone. kg or lb. |
| 3 | B03 | both | What would you like us to keep in mind about your build?<br>_Choose more than one if it fits. Not sure is welcome._ | Narrower frame; Broader shoulders; Fuller waist or sides; Fuller hips or thighs; Waist narrower than shoulders or hips; Not sure | Everyone. |
| 4 | C03 | both | Where do you spend most of your day?<br>_This helps decide when a layer earns its place._ | Mostly indoors; Air-conditioned indoors; Mostly outdoors; A mix | Everyone. |
| 5 | E02 | both | How noticeable would you feel comfortable looking?<br>_This is about noticeability, not how formally you dress._ | Keep it subtle; One bold colour or detail; Bold overall; Not sure | Only when C04 includes “Evenings, outings or parties”. |
| 6 | X01 | both | What activity do you mainly do?<br>_Choose your activities. Technical footwear needs activity-specific context._ | Mixed gym; Weight training; Running; Yoga or studio; Walking or hiking; Other; Not sure | Only when C04 includes “Gym or exercise”. |
| 7 | X02 | both | Is your exercise usually indoors or outdoors?<br>_Your exercise setting can differ from the rest of your day._ | Indoors; Outdoors; Both | Only when C04 includes “Gym or exercise”. |
| 8 | H02 | both | How does your hair naturally dry?<br>_Think about how it dries without heat styling._ | Straight; Wavy; Curly; Coily; Not sure | Unless H01 = No hair. |
| 9 | H03 | both | How full does your hair usually look?<br>_Think overall coverage, not the thickness of each strand._ | Thick and full; Somewhere in between; Thin or sparse; Not sure | Unless H01 = No hair. |
| 10 | R01 | both | What changes to your brows would you be comfortable with?<br>_Your comfort decides how much brow grooming belongs in the guide._ | Leave them alone; Tidy a few stray hairs; Open to a subtle change; Not sure | Both paths. |
| 11 | K01 | both | How does your skin usually feel?<br>_Your skin’s everyday feel helps shape nonmedical care guidance._ | Comfortable; Oily or shiny; Dry or tight; Mixed; Not sure | Everyone. Mixed → K02. |
| 12 | K02 | both | Which areas feel oily or dry?<br>_Mark only the areas you know. Unmarked stays unknown._ | Oily; Dry; Comfortable; Not sure | Only when K01 = Mixed. Regions: Nose, Forehead, Cheeks, Chin. |
| 13 | A02 | both | How noticeable would you be comfortable with your accessories being?<br>_Accessory impact is its own choice, separate from outfit boldness._ | Subtle; Noticeable but simple; Bold; Not sure | Only when an accessory (not None/Not sure) was selected in A01M/A01W. |
| 14 | A03 | both | Any accessory materials or sensations you avoid?<br>_Choose materials or sensations you want to avoid._ | Heavy pieces; Tight bands; Leather; Certain metals; Sweaty straps; None; Not sure | Only when an accessory was selected. Strap options appear only for watches/bracelets. |
| 15 | A04A | both | Do you wear prescription glasses?<br>_No prescription numbers needed._ | Daily; Sometimes; No | Only when Glasses or Sunglasses was selected in A01M/A01W. |
| 16 | A04 | both | What would you like us to suggest for eyewear?<br>_Choose what you’d like suggestions for._ | Everyday frame styles; Sunglasses styles; Both; Neither; Not sure | After A04A, on the eyewear branch. |
| 17 | FR03 | both | How noticeable would you like your fragrance to be?<br>_This guides what to sample, not a promise about projection._ | Only up close; Noticeable nearby; More noticeable for evenings; Not sure | Unless FR02 = I prefer no fragrance. |
| 18 | FR04 | both | Which fragrances would you AVOID?<br>_Select only the scents you don’t want._ | Strong scents; Very sweet scents; Floral scents; Smoky scents; None; Not sure; Skip | Optional. Unless FR02 = I prefer no fragrance. |
