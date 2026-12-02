# Saved verbatim by the main session from the guardian's message.

GUARDIAN: fact-checker
VERDICT: APPROVED
Governing skill: bmf-site-build, per GUARDIAN-BRIEF. House formats (בקצרה label, numbered routine steps, fixed note under each article, FAQ on every page) and the Writer notes were not flagged.

Previous issues: 9 fixed, 0 still open

Status of round-2 items (A-E7)
- A (bloating FAQ "מה לשאול את הרופא"): fixed. It now says to ask about warning signs, celiac or IBD, tests and a dietitian, with no invented claim.
- B (gut-flora, probiotic): fixed. The text is as recommended: Clalit says it can be added as capsules or tablets, and the reader asks the family doctor first. The bluf matches.
- C (reflux, bluf and body): fixed. Both match Clalit heartburn: head-of-bed raise with a block, 2-3 hours before sleep, avoid large meals and lying down after eating.
- D (gut-flora, "מי שחוזר וחולה בזיהומים"): fixed. It is now a standalone line outside the Clalit-attributed list.
- E1 (NCCIH, oral gel up to 42 days): fixed. NCCIH aloe-vera: "short-term use of oral aloe gel up to 42 days is safe". The draft's hedge "כנראה בטוח" is not stronger than the source.
- E2 (Ella Messler quote): fixed. It was removed from the page and kept in Needs Osnat.
- E3 (family history of GI tumors or IBD): fixed. Clalit constipation: the doctor asks about relatives with GI tumors or inflammatory bowel disease. The pillar attributes it to Clalit. The constipation FAQ gives it as advice to the reader, which is fine.
- E4 ("הוראות מלאות שמגיעות עם הערכה"): fixed. The Clean 9 page says "הערכה מגיעה עם הוראות מלאות".
- E5 (NCCIH, colon cleansing in GI disease, plus ask-a-doctor line): fixed. NCCIH: harm is more likely with a history of GI disease. The ask-a-doctor line is general guidance, not attributed to NCCIH.
- E6 (bloating, bloody diarrhea and vomiting blood): fixed.
- E7 (food sensitivity vs digestion problems): fixed.

New and changed claims checked
- sluggish-metabolism, FDA and FTC: NCCIH detoxes page says the agencies acted against companies whose products "contained hidden ingredients" or were "marketed using false claims that they could treat serious diseases". The draft is accurate.
- sluggish-metabolism, unpasteurized juice: NCCIH says illness "can be serious in children, elderly people, and those with weakened immune systems". The draft is accurate.
- sluggish-metabolism, fasting with large amounts of water and tea: NCCIH says "dangerous electrolyte imbalances". Accurate.
- sluggish-metabolism, 2015 review (no compelling research on weight management) and 2017 review (initial loss, then regain): both confirmed on the NCCIH page. The FAQ's "שמצוטטת ב-NCCIH" is correct.
- sluggish-metabolism, diabetes, colon cleansing, laxatives (dehydration and malabsorption) and "no long-term studies": all confirmed on the NCCIH page.
- reflux additions, all confirmed on the Clalit heartburn page: GERD definition, most people with heartburn do not have GERD, weak sphincter, hiatal hernia, excess weight, pregnancy and progesterone, esophageal hypersensitivity, antacids relieve fast but do not treat esophageal damage, "not conclusive" food research, the doctor-visit list and the chest-pain warning.
- The reflux 22:30 / 23:30 / 20:30 example is arithmetically right. Moving the meal to 20:30 leaves 3 hours before 23:30.
- Pillar NCCIH aloe line (latex causes pain, cramps and diarrhea; digoxin; pregnancy and breastfeeding; ask a doctor if on medication): confirmed.
- The new line "לפי עמוד התוכנית, אפשר להחליף את ג'ל האלוורה הטבעי בטעם אפרסק או חמוציות": supported. The Clean 9 page in pages.json (path /products/lean-9-to-detoxify-.../) says "תוכלו להחליפו במשקה אלוורה ואפרסקים או משקה אלוורה עם חמוציות". The first-person recommendation of the natural gel was not carried over, which is correct pending Osnat.
- Clean 9 kit contents (four products), "ליווי... דרך הטלפון או הוואטסאפ" and the planning board, recipes and training plans are all on the page. The price of 649 is not used in the draft.
- Constipation Clalit figures: 25% of the time for three months, about 20% prevalence, women 2 to 3 times, colonoscopy at 50 or with warning signs, avoid aloe and senna. All confirmed.

Issues (all MINOR)

1. [MINOR] precision
   Quote: "תוכנית... לפי עמוד התוכנית, אפשר להחליף את ג'ל האלוורה הטבעי בטעם אפרסק או חמוציות."
   Problem: "בטעם חמוציות" is not a product name. The page says "משקה אלוורה ואפרסקים" or "משקה אלוורה עם חמוציות".
   Evidence: the Clean 9 page text in pages.json, as quoted above.
   Fix: "לפי עמוד התוכנית, אפשר להחליף את ג'ל האלוורה הטבעי במשקה אלוורה עם אפרסקים או במשקה אלוורה עם חמוציות."

2. [MINOR] overstated
   Quote: "משקה האלוורה הוא תוסף תזונה לשגרה. אין עדות שהוא מטפל בצרבת." (reflux bluf)
   Problem: this is an absolute claim. The body says only "לא מצאנו מחקר", which is the safer wording.
   Evidence: not found in client or official materials either way. The body wording is consistent.
   Fix: "משקה האלוורה הוא תוסף תזונה לשגרה. לא מצאנו עדות שהוא מטפל בצרבת."

3. [MINOR] precision
   Quote: "בדף על עצירות כללית מפנה לייעוץ ולבירור אצל גסטרואנטרולוג (מומחה למערכת העיכול)."
   Problem: Clalit gives the gastroenterology referral as the step when the new treatments do not help, not as a general first step.
   Evidence: Clalit constipation: "אם התרופות החדשות לא עוזרות, יש לפנות לייעוץ ולבירור גסטרואנטרולוגיים".
   Fix: "בדף על עצירות כללית מפנה לייעוץ ולבירור אצל גסטרואנטרולוג (מומחה למערכת העיכול) כששינויי ההרגלים והטיפול הראשוני לא עוזרים."

4. [MINOR] attribution
   Quote: "לפי NCCIH, צום ודיאטות מגבילות עלולים לגרום לכאבי ראש, התעלפות, חולשה והתייבשות." (sluggish FAQ)
   Problem: NCCIH ties headaches, fainting, weakness and dehydration to fasting. For restrictive diets it says only that they may lack nutrients.
   Evidence: NCCIH: "fasting can cause headaches, fainting, weakness, and dehydration" and restrictive diets "may not provide all the nutrients you need".
   Fix: "לפי NCCIH, צום עלול לגרום לכאבי ראש, התעלפות, חולשה והתייבשות, ודיאטות מגבילות מאוד עלולות להחסיר רכיבים תזונתיים."

5. [MINOR] precision
   Quote: "תוכניות שמוצגות כניקוי רעלים נפוצות, והמחקר עליהן דל."
   Problem: NCCIH does not say "נפוצות". It says the programs are advertised and offered commercially, and that only a small number of human studies exist.
   Evidence: NCCIH detoxes page, as quoted above.
   Fix: "תוכניות שמוצגות כניקוי רעלים מפורסמות ונמכרות בהרחבה, והמחקר עליהן דל."

Claims checked: about 120 (client/product pages 38 / official 62 / data 6 / common knowledge 8 / example 6)
Totals: 0 blocking, 5 minor