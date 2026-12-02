# Saved verbatim by the main session from the guardian's message.

GUARDIAN: fact-checker (silo 3, round 2)
VERDICT: REJECTED
Governing skill: bmf-site-build, per GUARDIAN-BRIEF. House formats (בקצרה, numbered steps, fixed note, FAQ, template card names) were not flagged. The Writer notes section was not reviewed as page copy.

Previous issues: 13 items from round 1 (B1-B4, M5-M13) plus the "חלב/סבום" note. 11 fixed, 2 partly fixed (M9, M13, now minor #9 and #10). Round 1's blocking items B1-B4 are all fixed and verified. I re-fetched the Clalit (dry skin, atopic, acne), AAD, FDA and both MedlinePlus pages, and compared every product line with the product `text` in pages.json.

- B1 (atopic lotion step): fixed. The lotion text says "בעל מרכיבי לחות רבים יותר מאשר ה-אלו לושן", and the draft attributes it to the manufacturer.
- B2 (expensive brand / glycerin, lactic acid, urea, Vaseline): fixed. Clalit says "אין שום צורך רפואי להשתמש דווקא במותג יקר" and names those ingredients.
- B3 (melasma, pregnancy, pills): fixed and matches the AAD page.
- B4 (burns FAQ, oil/butter): fixed and matches MedlinePlus.
- M5, M6, M7, M8, M10 (FDA source added, wording matches), M11, M12: fixed.
- The "חלב" note: "שומן בעור (חלב)" is acceptable, because Clalit itself uses "חלב" for sebum.
- M9 (Aloe First testimonial label): partly open, see #9.
- M13 (warning signs of a changing spot): partly open, see #10. The AAD attribution is gone, but the sentence is still unsourced.

NEW OR REMAINING ISSUES

1. [BLOCKING] overstated / misattributed (pillar, "ערב חורף אחד")
Quote: "חימום דלוק, מקלחת של רבע שעה במים חמים עם סבון רגיל, ואז מגבת וספה. הלחות נמרחת בבוקר, אם בכלל. כל פרט כאן מופיע ברשימת הגורמים של כללית."
Problem: Clalit's lists have no "hot water". The atopic page recommends lukewarm water, and the dry-skin page warns against "רחצות מרובות וממושכות" and soap. Towel, couch and morning cream are not on any list.
Evidence: https://www.clalit.co.il/he/your_health/family/Pages/dry_skin.aspx. The summary says it "never mentions hot water", and says heating and air conditioning "מחמיר" the dryness. https://www.clalit.co.il/he/your_health/family/Pages/atopic_dermatitis.aspx recommends "מים פושרים... 5 עד 7 דקות".
Fix: "חימום דלוק, מקלחת של רבע שעה עם סבון רגיל, ואז מגבת וספה. הלחות נמרחת בבוקר, אם בכלל. לפי כללית, חימום, רחצה ממושכת וסבון רגיל מחמירים יובש."
Alternative: delete "במים חמים", and also delete "כל פרט כאן מופיע ברשימת הגורמים של כללית".

2. [BLOCKING] misattribution (pillar "ערב חורף" and pillar FAQ "איך בודקים אם מוצר חדש מתאים?")
Quote: "כללית ממליצה גם לנסות כל קרם חדש על אזור קטן, כי אנשים מגיבים אחרת למוצרים שונים."
Problem: Clalit says to try a sample before buying, and doesn't say "small area". The pillar also contradicts its own FAQ, which says the page doesn't specify where to apply.
Evidence: atopic page: "מומלץ להתנסות בדוגמית טרם הרכישה". The dry-skin page says nothing about trying a product on a small area.
Fix (body): "כללית ממליצה להתנסות בדוגמית של קרם לפני הרכישה, כי אנשים מגיבים אחרת למוצרים שונים."
Fix (FAQ): "כללית כותבת שמומלץ להתנסות בדוגמית לפני רכישת קרם לחות, כי אנשים מגיבים אחרת. העמוד לא מפרט איפה למרוח וכמה זמן לחכות, ולכן את הפרטים שואלים רוקח."

3. [BLOCKING] false statement (pillar, "איפה המידע נגמר")
Quote: "כללית לא ממליצה על מוצר מסוים או על מותג."
Problem: The dry-skin page names several moisturizers sold in Clalit pharmacies: Dermacol, Dermasilk, Aqua Cream, Aquasilk, Aquasome and Refrigerans.
Evidence: https://www.clalit.co.il/he/your_health/family/Pages/dry_skin.aspx. The same page says "אין שום צורך רפואי להשתמש דווקא במותג יקר".
Fix: "כללית כותבת שאין צורך רפואי במותג יקר, והיא לא מזכירה מוצרי Forever."

4. [BLOCKING] misattribution (atopic spoke, "דוגמה: מקלחת הערב של ילד")
Quote: "ארבע נקודות כאן מופיעות ברשימה של כללית: מקלחת ארוכה, מים חמים, סבון רגיל וצמר."
Problem: "מים חמים" is not on Clalit's list. The atopic page recommends lukewarm water but does not list hot water as a trigger.
Evidence: the atopic page, triggers: dry skin, soap and detergents, long baths, cold dry weather, wool and synthetics.
Fix: "ילד חוזר מהחוג ומתקלח רבע שעה עם סבון רגיל. אחר כך הוא מתלבש בפיג'מת צמר. שלוש נקודות כאן מופיעות ברשימה של כללית: מקלחת ארוכה, סבון רגיל וצמר. השינוי הראשון הוא מקלחת של חמש עד שבע דקות במים פושרים, וקרם לחות מיד אחרי הרחצה."

5. [BLOCKING] overstated (dry-cracked spoke, "למה העור מתייבש ונסדק")
Quote: "סיבות נוספות הן גיל, מקלחות תכופות, ארוכות או חמות, סבון חזק..."
Problem: This sits inside a "לפי כללית" passage, but Clalit says "רחצות מרובות וממושכות" and says nothing about hot showers.
Evidence: the dry-skin page (see #1).
Fix: "סיבות נוספות הן גיל, מקלחות תכופות וארוכות, שימוש ממושך בסבון, ומצבי עור כמו דלקת עור אטופית."

6. [BLOCKING] misattributed mechanism (dry-cracked spoke, first paragraph; pillar, "מה קורה כשהמחסום נפגע")
Quote: "יובש בעור נפוץ במיוחד בחורף, כשהלחות באוויר נמוכה והחימום מפחית את השומנים הטבעיים של העור." Pillar: "בחורף מצטרפים אוויר יבש וחימום, שמפחית את השומנים הטבעיים."
Problem: Clalit says the winter air is drier and that heating and air conditioning worsen the dryness. It does not say heating reduces the skin's oils. (It does say oil levels fall with age.)
Evidence: the dry-skin page: "בעונה הזאת האוויר יבש יותר", "היובש מחמיר כתוצאה משימוש במזגנים לחימום".
Fix (spoke): "לפי כללית, יובש בעור נפוץ במיוחד בחורף, כשהאוויר יבש יותר, ושימוש במזגן לחימום מחמיר אותו."
Fix (pillar): "בחורף מצטרפים אוויר יבש ושימוש בחימום, שמחמירים את היובש."

7. [BLOCKING] overstated (hormonal-acne FAQ, "איזה תכשיר אפשר לקנות לאקנה בלי מרשם?")
Quote: "בנזואיל פראוקסיד, שזמין בלי מרשם בריכוזים נמוכים."
Problem: Clalit says only that benzoyl peroxide can be bought without a prescription for mild acne. It says nothing about low concentrations.
Evidence: https://www.clalit.co.il/he/your_health/family/Pages/acne.aspx: "ניתן לרכוש אותו ללא מרשם רופא".
Fix: "לפי כללית, באקנה קל משתמשים בתכשירים כמו בנזואיל פראוקסיד, שאפשר לקנות בלי מרשם. לשחורים כללית מציינת רטינואידים, תכשירים שנקבעים עם רופא. רוקח יכול להסביר את ההבדלים."

8. [BLOCKING] overstated attribution (hyperpigmentation, "מתי פונים לרופא עור")
Quote: "האקדמיה ממליצה לטפל במלזמה מוקדם, כי טיפול עובד טוב יותר על כתמים חדשים."
Problem: The AAD says to treat sooner rather than later because results are hard to get after many years. It doesn't mention new patches or that treatment works better on them.
Evidence: https://www.aad.org/public/diseases/a-z/melasma-overview: "treating melasma sooner rather than later". The reason given is that it can be hard to get noticeable results after many years.
Fix: "האקדמיה ממליצה לטפל במלזמה מוקדם ולא לחכות, כי אחרי שנים קשה להגיע לתוצאה ניכרת."

9. [MINOR] open, was M9 (burns spoke, testimonial)
Quote: "את האלופירסט פגשתי בפעם הראשונה לאחר שנעקצתי..."
Problem: The testimonial is about an insect sting, on a burns page, and the label "על עקיצת חרק" isn't in the draft. The writer notes already flag that the template must show it.
Fix: confirm that the rendered page shows "על עקיצת חרק" next to the quote, or move the quote.

10. [MINOR] open, was M13 (hyperpigmentation FAQ "איך יודעים שכתם דורש בדיקה?")
Quote: "כשיש שינוי בצבע, בצורה או בגודל, או כשהכתם מדמם או מגרד."
Problem: These warning signs are unsourced. They are standard medical knowledge, but this is health content.
Fix: NEEDS SOURCE: Israeli Cancer Association or Clalit page on changing moles and spots, or soften to "כתם שמשתנה או מדמם נבדק אצל רופא עור."

11. [MINOR] overstated (hormonal-acne spoke, "למה צריך סבלנות")
Quote: "שטיפה בבוקר ובערב מספיקות לפי ההמלצה."
Problem: Clalit sets a maximum: "עד פעמיים ביום (ולא יותר)". It doesn't say two washes are enough.
Fix: "כללית ממליצה לשטוף לא יותר מפעמיים ביום."

12. [MINOR] unsupported timeframe (pillar, "ערב חורף")
Quote: "אם אחרי כמה ימים העור עדיין אדום, מגרד או נסדק, זה הזמן לפנות לרופא."
Problem: "אחרי כמה ימים" has no source. The atopic page says to see a doctor when basic moisturizing doesn't help.
Fix: "אם העור ממשיך להיות אדום, מגרד או נסדק למרות לחות יומית, זה הזמן לפנות לרופא."

13. [MINOR] product wording (burns bluf, "בקצרה")
Quote: "הם מוצרי טיפוח שמרגיעים תחושת חום ויובש."
Problem: The Aloe First page says "להרגיע ולהוסיף לחות". The gel page says nothing about heat.
Fix: "הם מוצרי טיפוח שמרגיעים את העור ומוסיפים לו לחות."

14. [MINOR] source attribution (hyperpigmentation step 2)
Quote: "מחזור התחדשות העור הוא 21 עד 28 ימים, ולכן ממתינים תקופה דומה לפני שמעריכים."
Problem: The figure comes from the R3 product page. It is stated as fact, not as the manufacturer's.
Fix: "לפי עמוד המוצר, מחזור התחדשות העור הוא 21 עד 28 ימים, ולכן ממתינים תקופה דומה לפני שמעריכים."

15. [MINOR] no basis (hyperpigmentation, "אלו אקטיבטור")
Quote: "אבקת המסכה נמכרת בנפרד."
Problem: The activator page says nothing about the mask powder being sold separately, and the powder is not in the site's product list.
Fix: delete the sentence, or "ASK OSNAT: is the mask powder sold in the Forever Israel store?"

16. [MINOR] generalising (pillar, "איפה המידע נגמר")
Quote: "בחורף היובש שכיח יותר, ויש אנשים שהמצב אצלם מחמיר גם בקיץ, בגלל חום וזיעה."
Problem: The summer flare-ups come from the atopic page, but the sentence reads as if it applies to dry skin in general.
Fix: "בחורף היובש שכיח יותר, ואצל חלק מהאנשים עם אקזמה המצב מחמיר דווקא בקיץ, בגלל חום וזיעה."

Verified without issue (not a full list). Details checked against the live pages:
- Clalit atopic, dry-skin and acne items: 5-7 minute lukewarm shower; fragrance-free soap; steroids more than a week a month; blisters or fever; biopsy rarely needed; thyroid, isotretinoin and statins; blood tests (CBC, TSH, liver, kidney); no scientific evidence for natural remedies; coconut oil and apple cider vinegar; babies and continuous moisturizing; itch over age 60.
- Acne: no clear hormonal disorder in most people; "לא קומדוגני"; diet alone is not enough; the antibiotic is time-limited; urgent reactions.
- MedlinePlus: burn degrees; palm size; the 2-3 inch (5-7.5 cm) rule; second-degree burns on hands, face, groin and joints; shock from cold water on severe burns; 48 hours; SPF 30; every 2 hours; 10:00-14:00.
- AAD: pregnancy mask; pills; fades or lasts for years; wait until after pregnancy; darker skin irritation; a dermatologist to confirm; daily sunscreen; 3-6 months.
- FDA: AHA sun sensitivity is reversible and shows no significant difference one week after stopping.
- Product claims match the pages.json `text`: lotion, body lotion, wash, soap, propolis cream (113 g), gel, Aloe First (473 ml, 11 extracts), R3 (56 g), serum, exfoliator (2-3 times a week), SPF 30 (80 minutes, 15 minutes before sun), activator, Alpha-E (face and neck only).
- Compliance: no ייעוץ and no "מומחה" in the text; disclaimers present; no income or price figures; no BMF360 mention. The Osnat claims are limited to the WhatsApp contact and her role as an independent distributor.

Claims checked: ~160 (client 12 / official 74 / data 0 / common knowledge 18 / manufacturer text 44 / example 12)
Totals: 8 blocking, 8 minor