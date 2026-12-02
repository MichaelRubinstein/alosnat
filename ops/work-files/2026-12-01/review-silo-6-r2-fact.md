# Saved verbatim by the main session from the guardian's message.

GUARDIAN: fact-checker
VERDICT: APPROVED
(Round 2 of max 3. Governing rules: GUARDIAN-BRIEF.md and WRITER-BRIEF.md. The "בקצרה" label, numbered steps, the fixed note and the FAQ on every page were not flagged. Card names and Writer notes were not reviewed, as you asked.)

How I checked: I read silo-6.md in full, then my round-1 report and the guardian brief. I re-fetched all 7 IDA articles, both NHS pages and the Clalit page. All of them opened. For wording that changed, I fetched the quoted lines again. I checked product facts against the `bodyHtml` of the toothgel, Aloe Lips, deodorant, liquid soap and the other products in src/data/pages.json. Per your instruction, fact #17 (aluminum and health) and #18 (no-fluoride label) were not re-flagged. I confirmed the hedges are still in the text.

STATUS OF ROUND-1 ITEMS: 18 of 18 handled. 3 blocking fixed, 13 minor fixed, 2 minor deliberately left hedged (#17, #18, per your decision). Some partial residue is raised below as new minors (#2, #4).
- #1 BLOCKING (atopic "אסטמה של העור"): fixed. It now reads "אקזמה אטופית" with no gloss. The Clalit page describes atopic dermatitis as a chronic inflammatory skin disease, so the term is supported.
- #2 BLOCKING (Forever meets Clalit criteria): fixed. The text now says the product pages give no pH and sends the reader to the label or a pharmacist. See new minor #10 on one detail.
- #3 BLOCKING (steroid warning too broad): fixed. It now matches IDA: do not apply an aphtha ointment with steroids (Oracort) to a herpes sore. IDA says "במקרים נדירים עלולים להיווצר סיבוכים קשים".
- #4 fixed ("אלא אם יש בעיות עיכול"). #5 fixed in the BLUF; the meta description still has the tongue wording, see new #4. #6 fixed. #7 fixed: IDA says "ואח"כ להמשיך בבית את ההוראות". #8 fixed. #9 fixed: the meta now says "לפי היצרן בלי פלואוריד". #10 fixed. #11 fixed. #12 fixed: the process-leak sentence is gone. #13 fixed: the bad-breath article is no longer cited in the pillar. #14 fixed. #15 fixed for "ולמנוע גרד" (removed); the warning-sign list is still unsourced, see #9. #16 fixed: the NHS lines are now framed as UK guidance.
- #17 and #18: left hedged, as decided.

NEW OR REMAINING ISSUES (none blocking)

1. [MINOR] bad-breath, attribution "במים"
   Quote: "ולכן אחרי ארוחות נוספות מספיק חוט דנטלי ושטיפת הפה במים." / "ושוטף את הפה במים." / FAQ: "לפי ההסתדרות מספיק להשתמש בחוט דנטלי או בקיסם ולשטוף את הפה במים."
   Problem: IDA says "מספיק לצחצח שיניים או להשתמש בחוט דנטלי או בקיסמים מיוחדים לאחר הארוחה, ואז לבצע שטיפת פה". It does not say "במים". The FAQ attributes the water detail to IDA.
   Evidence: https://www.ida.org.il/articles/ריח-רע-מהפה-סיבות-פתרונות-ותרופות-סבתא/
   Fix (FAQ): "לפי ההסתדרות מספיק להשתמש בחוט דנטלי או בקיסם ואז לשטוף את הפה." In the routine step and the example, drop "במים", or leave it as the page's own suggestion without "לפי ההסתדרות".

2. [MINOR] bleeding-gums, source list
   Quote: "ולא יותר משתיים עד שלוש פעמים ביום" (routine step 1, attributed to IDA)
   Problem: this line comes only from the bad-breath IDA article ("לא כדאי לצחצח יותר מ2-3 פעמים בכל יום"). The brushing article, which is in this spoke's Sources, gives no number.
   Fix: add the bad-breath article to the bleeding-gums Sources: https://www.ida.org.il/articles/%d7%a8%d7%99%d7%97-%d7%a8%d7%a2-%d7%9e%d7%94%d7%a4%d7%94-%d7%a1%d7%99%d7%91%d7%95%d7%aa-%d7%a4%d7%aa%d7%a8%d7%95%d7%a0%d7%95%d7%aa-%d7%95%d7%aa%d7%a8%d7%95%d7%a4%d7%95%d7%aa-%d7%a1%d7%91%d7%aa/

3. [MINOR] bleeding-gums, pain claim
   Quote: "מחלות חניכיים כואבות בדרך כלל רק בשלב מתקדם, ולכן דימום הוא סימן שכדאי לשים אליו לב."
   Problem: IDA does not state this. It lists red and swollen gums and bleeding as early signs, and "יותר כאבים, דימומים" as the condition worsens. The sentence is plausible but unsourced and sits inside an IDA paragraph.
   Fix: "לפי ההסתדרות, הסימנים הראשונים הם חניכיים אדומות ונפוחות ודימום, וכשהדלקת נמשכת מתווספים כאבים. לכן דימום הוא סימן שכדאי לשים אליו לב."

4. [MINOR] bad-breath, meta description
   Quote: "רוב הריח הרע מהפה נובע מחיידקים בפה, בחניכיים ועל הלשון."
   Problem: IDA says "רוב הבעיות נגרמות בגלל חיידקים". It names teeth and gums, and the tongue only as a place where nasal mucus collects. Round-1 fix #5 was applied to the BLUF but not to the meta.
   Fix: "רוב הריח הרע מהפה נובע מחיידקים בפה, למשל בשיניים ובחניכיים. ניקוי יסודי ובדיקה אצל רופא שיניים הם הצעד הראשון, ופוראוור ברייט יכול להשתלב בשגרה." Check the length against 120-155 characters.

5. [MINOR] bad-breath, source list
   Quote: "ריח שמלווה חניכיים אדומות ודימום עשוי לסמן דלקת חניכיים, לפי ההסתדרות."
   Problem: the bad-breath article says gum inflammation "מלווה לפעמים בדימומים ורגישות". The red-gums detail is from the gum article, which is not in this spoke's Sources.
   Fix: add the gum article (the same URL already used in the pillar) to the bad-breath Sources, or write "דלקת חניכיים מלווה לפעמים בדימום ובריח רע".

6. [MINOR] pillar, 4-year-old example
   Quote: "לפי ההסתדרות לרפואת שיניים, בגיל הזה מצחצחים במשחת ילדים בכמות של גרגר אפונה, וההורה עוזר עד גיל 7-8."
   Problem: IDA gives the tiny amount from age 2-2.5 and parent help to 7-8. It gives no amount for age four, so "בגיל הזה" is an extrapolation.
   Fix: "לפי ההסתדרות לרפואת שיניים, מגיל שנתיים-שנתיים וחצי מוסיפים כמות זעירה של משחת ילדים, וההורה עוזר בצחצוח עד גיל 7-8. את הכמות המתאימה לגיל ארבע שואלים את רופא השיניים."

7. [MINOR] pillar FAQ, check-up frequency
   Quote: "בהריון, בסוכרת ובבעיות חניכיים כרוניות בערך אחת לשלושה חודשים."
   Problem: IDA says "לפחות כל 3 חודשים". "בערך" changes the minimum into an approximation.
   Fix: "בהריון, בסוכרת ובבעיות חניכיים כרוניות, לפחות אחת לשלושה חודשים."

8. [MINOR] aluminum-free, NHS sweating threshold
   Quote: "ההזעה נמשכת חצי שנה"
   Problem: the NHS says "at least six months".
   Fix: "ההזעה נמשכת לפחות חצי שנה"

9. [MINOR] chapped-lips, unsourced distinction and warning list
   Quote: "סדק מיובש קורה בלי עקצוץ ולא מדבק." (FAQ) and the list "הפצע מתפשט / יש כאב או אדמומיות בעין / יש חום / הפצע אצל תינוק / הפצע לא נסגר"
   Problem: IDA does not discuss dry cracked lips, and does not list these warning signs. The FAQ sentence is absolute, while the body says "בדרך כלל". The list follows an IDA sentence and could be read as IDA's own.
   Fix (FAQ): "סדק מיובש קורה בדרך כלל בלי עקצוץ ואינו מדבק. פצע קור מתחיל לעיתים בעקצוץ או בגרד." Before the list: "כלל אצבע כללי: פונים לרופא במקרים האלה:"

10. [MINOR] sensitive-skin, pH wording
   Quote: "סבון בעל pH נמוך, כלומר מדד חומציות נמוך" and "דפי המוצר של Forever לא מציינים pH."
   Problem: a low pH means higher acidity, so "מדד חומציות נמוך" misleads a lay reader. Clalit describes it as close to the skin's own pH. Also, the moisturizing lotion page mentions "ייצוב ה-pH הטבעי של העור", so "לא מציינים pH" is accurate only about a pH value of the soap and body wash.
   Fix: "סבון תינוקות או סבון בעל pH נמוך, קרוב ל-pH של העור" and "דפי המוצר של סבון האלוורה הנוזלי ושל תחליב הרחצה לא מציינים ערך pH."

Verified and holding (examples):
- IDA: the fluoride stance and the child stages, drops and fluorosis, the whitening and enamel line, mouthwash "אפשר וכדאי", "לפחות פעמיים בשנה", Oracort, the antiviral ointment (Zovirax) before the sore appears, "תזונה לקויה או דיאטה חריפה", delaying dental treatment, gum-chewing "מפרק הלסת", the second trimester, ~1% bump and 3-4 month gum visits.
- NHS: swollen glands and sweating thresholds, stronger products from the pharmacist.
- Clalit: Prof. Arnon Cohen, bathe once a day, baby soap or low pH, moisturise while skin is damp.
- Products against pages.json: toothgel (no fluoride, mint, vegetarian, 130 g, pea-size amount, after every meal, small amount lasts), deodorant (92 g, no aluminum or alcohol, "אלכוהול עלול לגרום לגירויים", children included, no stains, after shower and shaving), Aloe Lips (4 g, three waxes, children and adults, usage line), soap ("לרחיצת תינוקות", argan, arnica, "הזהב הנוזלי"), body wash ("ללא סולפטים"), moisturizing lotion (collagen, elastin).
- The Ofra Shalit testimonial is verbatim.
- Disclaimer, FAQ on every page, and the no-diagnosis lines are present. There are no "ייעוץ" or "מומחה" violations.

Claims checked: about 170 (client/product page 48 / official 100 / data 0 / common knowledge 14 / example 8)
Totals: 0 blocking, 10 minor