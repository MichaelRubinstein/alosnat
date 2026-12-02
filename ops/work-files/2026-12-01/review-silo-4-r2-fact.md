# Saved verbatim by the main session from the guardian's message.

GUARDIAN: fact-checker (silo 4, round 2 of max 3, alosnat.com)
VERDICT: REJECTED
Governing skill: bmf-site-build with GUARDIAN-BRIEF.md. House formats (the "בקצרה:" label, numbered routine steps, the fixed note under each article, the FAQ on every page) are not treated as issues. Card names are not flagged, as instructed.

Previous issues: 7 of 7 BLOCKING fixed, and the MINORs are mostly fixed. Items marked partial below remain open as MINOR. New BLOCKING issues: 4.

## Round-1 issues, one by one
- B1 (garlic and cholesterol, body and FAQ): FIXED. The text now matches NCCIH exactly ("small extent" for cholesterol, limited evidence for blood pressure). It also states that this is general garlic information and that the product is not sold as a cholesterol drug. I re-fetched NCCIH to confirm.
- B2 (chest pain, Clalit attribution): FIXED. The false Clalit claim is gone. The emergency symptom list is now attributed to the Clalit blood-pressure page. That page lists chest or shoulder pain, shortness of breath, weakness, vision disturbance and difficulty speaking, and it is in the cardiovascular sources. I fetched the page. See #6 for a remaining MINOR in the pillar.
- B3 (children's medicines attributed to Clalit): FIXED. The Clalit sentence is separate from the sentence on medicines for children.
- B4 (infant fever): FIXED. The sentence has no attribution and is logged in needsSource. Left as writer-notes only. Acceptable, see #7.
- B5 (chronic-fatigue red flags): FIXED. The MedlinePlus sentence is kept. "מעבר לכך, עייפות עם כאב בחזה..." follows with no source cue. I confirmed MedlinePlus does not address chest pain.
- B7 (pillar FAQ on children): FIXED.
- B6 and M17 (card names): out of scope.
- M8 (rhinovirus): PARTIAL. The sentence is now circular, see #8.
- M9, M10, M11, M13, M14, M16: FIXED. I checked the propolis, pollen and aloe peach wording against pages.json.
- M12: FIXED. "נשאר בבית כל עוד יש חום" and the kindergarten line are gone.
- M15 (emergency lists unsourced): PARTIAL. The cardiovascular list is now sourced. The bones list and the pillar chest-pain line are still unsourced, see #6 and #7.

## New issues

1. [BLOCKING] false gloss
Pages: cardiovascular-health (section "סופר אומגה 3") and senior-bone-health (section "אומגה 3 (סופר אומגה 3)")
Quote: "שמן קלמרי (שמן מסרטנים קטנים בים)"
Problem: The product page says "שמן קלמרי". Calamari oil is squid oil, not oil from small crustaceans (that is krill oil), so the gloss is a wrong product claim. It appears twice.
Evidence: The pages.json omega page (/products/forever-artic-see/, "Forever Arctic Sea") says "שמן קלמרי העשיר בחומצות שומן מסוג DHA". It gives no crustacean description. Calamari is squid, and I did not verify this against Forever's own ingredient sheet. NEEDS SOURCE: Forever's ingredient label for Arctic Sea, or ASK MICHAEL / CLIENT.
Fix: "לפי היצרן, התערובת כוללת שמן קלמרי (שמן מדיונון) העשיר ב-DHA, שמן דגים טהור ושמן זית." If the ingredient cannot be confirmed, use only "שמן קלמרי העשיר ב-DHA", as the product page does.

2. [BLOCKING] client and product claim
Pages: frequent-colds-and-infections (routine step 5) and childrens-immunity (routine step 3)
Quote: "**משקה ג׳ל אלוורה אורגני** עד שלוש מנות ביום..." and "**משקה ג׳ל אלוורה אפרסק או אורגני**"
Problem: The word "אורגני" is not on the drink page. The page says "99.7% ג'ל אלוורה טהור" and never "organic". The step labels name the product as organic.
Evidence: pages.json, /products/feel-alert-with-forever-natural-aloe-vera-drinking-gel/, text: no "אורגני". The product-names.json name is "ג׳ל אלוורה לשתייה". Only the propolis (organic propolis) and Royal Jelly pages use the word.
Fix: "**משקה ג׳ל אלוורה לשתייה** עד שלוש מנות ביום..." and "**משקה ג׳ל אלוורה בטעם אפרסק או ג׳ל אלוורה לשתייה**".

3. [BLOCKING] overstated threshold
Page: cardiovascular-health, section "מתי פונים לרופא"
Quote: "מעל 180 בערך העליון ומעל 120 בערך התחתון"
Problem: Clalit says 180 and above, and 120 and above, in two or more repeat measurements. "מעל" leaves out the 180/120 readings themselves, which is a safety threshold.
Evidence: https://www.clalit.co.il/he/your_health/family/heart/Pages/blood_pressure_measurement.aspx says "לחץ דם של 180 ומעלה (סיסטולי) או 120 ומעלה (דיאסטולי) בשתי מדידות חוזרות או יותר". Note "או": either value triggers it.
Fix: "לחץ דם של 180 ומעלה בערך העליון או 120 ומעלה בערך התחתון, בשתי מדידות חוזרות או יותר, דורש גם הוא טיפול דחוף."

4. [BLOCKING] overstated
Page: senior-bone-health, section "מה קורה בעצמות"
Quote: "אין סימנים מוקדמים שאפשר לחוש בהם, ולכן הבדיקה היא הדרך לדעת."
Problem: MedlinePlus says the disease "usually doesn't cause symptoms". The draft makes it absolute, and it contradicts the line before it ("בדרך כלל לא גורמת לתסמינים").
Evidence: https://medlineplus.gov/osteoporosis.html: "Osteoporosis usually doesn't cause symptoms." Most people learn they have it after a fracture.
Fix: "בדרך כלל אין סימנים מוקדמים שאפשר לחוש בהם, ולכן הבדיקה היא הדרך לדעת."

5. [MINOR] unsourced
Page: senior-bone-health, same paragraph
Quote: "אצל נשים הסיכון עולה אחרי גיל המעבר, והנושא עולה לרוב בגיל השלישי."
Problem: MedlinePlus says risk rises with age, "most commonly after 50". "בגיל השלישי" is the writer's addition, and the first half repeats the earlier sentence.
Fix: "הסיכון עולה עם הגיל, ולפי MedlinePlus המחלה שכיחה במיוחד אחרי גיל 50."

6. [MINOR] unsourced
Page: boosting-immunity-naturally-guide, section "מאיזה סימן להתחיל"
Quote: "כאב בחזה עם קוצר נשימה הוא מצב דחוף, ופונים מיד למיון או לאמבולנס בלי לקרוא קודם."
Problem: Safe general advice, but the Clalit blood-pressure page that supports it is not in this page's sources. The wording "מיון או אמבולנס" is stronger than "טיפול דחוף" on that page.
Fix: Add "כללית - מדידת לחץ דם בבית" to the pillar sources and write "כאב בחזה עם קוצר נשימה מחייב טיפול רפואי דחוף." Alternatively add an MoH or MDA source.

7. [MINOR] unsourced
Pages: senior-bone-health ("נפילה או מכה עם כאב חד... כאב גב חדש ופתאומי"), childrens-immunity ("אם מדובר בתינוק, פונים לרופא הילדים כבר בתחילת מחלה עם חום")
Problem: Sensible safety advice with no source cue, already logged in needsSource. It is acceptable as common knowledge but not verified. The final delivery needs to say the needsSource items are still open.
Fix: NEEDS SOURCE: Ministry of Health or MDA for falls and sudden back pain, and MoH or the Israeli Pediatric Association for fever in infants.

8. [MINOR] imprecise
Page: frequent-colds-and-infections, section "מה קורה בצינון"
Quote: "הנגיף השכיח ביותר הוא רינו-וירוס, הנגיף הנפוץ של הצטננות."
Problem: The sentence is circular. Clalit says rhinovirus belongs to "משפחת הנגיפים השכיחה ביותר".
Fix: "רינו-וירוס הוא משפחת הנגיפים השכיחה ביותר שגורמת להצטננות."

9. [MINOR] overstated
Page: frequent-colds-and-infections, section "מה קורה בצינון"
Quote: "שיעול עשוי להימשך אף יותר."
Problem: Clalit gives about 20% of recovered patients still coughing at about two weeks, not "more".
Fix: "כ-20 אחוז מהמחלימים ממשיכים להשתעל כשבועיים."

10. [MINOR] garbled attribution
Page: cardiovascular-health, section "הרגלים ביום יום"
Quote: "במאמר על תזונה כללית כותבת שיש מחקרים סותרים על התועלת של תוספי תזונה"
Problem: The sentence has no subject, and the source is the Clalit diet page.
Fix: "במדריך התזונה לבריאות הלב כללית כותבת שהמחקרים על תוספי תזונה סותרים, ולכן מתייעצים עם הרופא לפני שמתחילים."

11. [MINOR] imprecise
Page: cardiovascular-health, section "מה בודקים ולמה"
Quote: "כולסטרול הוא חומר שומני שמיוצר בכל תאי הגוף, בעיקר בכבד."
Problem: The Clalit cholesterol page says about 75% is made in the liver. "בכל תאי הגוף" was not confirmed on the page I fetched.
Fix: "כולסטרול הוא חומר שומני שמיוצר בגוף, בעיקר בכבד."

12. [MINOR] interpretation presented as the page's wording
Pages: childrens-immunity (routine step 2 and FAQ "אפשר לתת לילד פוראוור דיילי...")
Quote: "ההוראות בעמודי המוצרים נכתבו באופן כללי" / "נכתבה באופן כללי"
Problem: The Daily and Absorbent C pages give no age group at all. "Written generally" is the writer's reading, not the page's.
Fix: "ההוראה בעמוד דיילי, שתי טבליות ביום, אינה מציינת גיל, ולכן אין בה מינון לילד."

## Verified
- Clalit cold page: 7 to 10 days; 25% of patients up to two weeks, mainly smokers; incubation of one to three days; contagious in the first three days; rest, fluids, saline, acamol; nasal drops for three days only; no sufficient evidence for natural remedies, vitamins or honey; antibiotics and the misuse point; all doctor triggers; masks and alcogel; adults 2 to 3 colds a year and children more.
- Clalit cholesterol page: ages and frequency; 75% / 25% split; 12-hour fast; LDL, HDL and triglyceride definitions.
- Clalit blood-pressure page: measurement procedure and 110/70 (threshold wording is issue #3).
- Clalit diet page: 5 servings, 4 g salt, fish 2 to 3 servings a week, unsaturated fats, sugary drinks, supplement studies are conflicting.
- Clalit DXA page: age 60 every five years; age-50 criteria; BMI under 19; steroids for three months; referral; health basket; quarterly fee.
- NCCIH garlic: cholesterol, blood pressure, bleeding risk, surgery, side effects, drug interactions.
- MedlinePlus fatigue: causes, ME/CFS, tips, diary, "several weeks".
- MedlinePlus osteoporosis: risk factors, fracture sites, men's screening unclear, diet.
- pages.json product pages: dosages; kosher status for garlic and omega; propolis 500 mg organic, desert, no preservatives or colouring, under one year; pollen 250 substances, 35% protein, patent trap; royal jelly vitamins, 8 amino acids, freeze-dried; B12 slow release; calcium 100% RDA, di-calcium malate, D; Argi 5 g L-arginine, 10 g serving, 240 ml; Absorbent C 60 mg and what it lacks; Daily 55 nutrients; aloe peach 84.3%, no child dose; Fields of Green dose.
- Links: all 7 Clalit, NCCIH and MedlinePlus source URLs I opened resolved and support their sentences. I did not separately open the Clalit DXA, cholesterol and diet URLs beyond the fetches above; all three resolved in those fetches.
- Compliance: no ייעוץ in the body. The only ייעוץ occurrences are inside the site-template note under each article, which is a mandated house format. There is no diagnosis, guaranteed outcome or promise of results. Product claims are limited to the manufacturer's composition and usage lines. Internal numbers are consistent between pillar, spokes and FAQ.

Claims checked: about 190 (client 6 / official 105 / data 0 / common knowledge 25 / example 54 / product-page 26 inside official)
Totals: 4 blocking (#1 to #4), 8 minor (#5 to #12)

The files I read are in C:\Users\ADMIN\Documents\projects\Alosnat New Website\ops\work-files\2026-12-01\ (silo-4.md, GUARDIAN-BRIEF.md, review-silo-4-fact-native.md), plus C:\Users\ADMIN\Documents\projects\Alosnat New Website\src\data\pages.json.