# Saved verbatim by the main session from the guardian's message.

GUARDIAN: fact-checker
Silo 6 (round 1), alosnat.com. Governing skill: bmf-site-build, with GUARDIAN-BRIEF.md and WRITER-BRIEF.md as the house rules. House formats were not flagged.
VERDICT: REJECTED

How I checked: I read silo-6.md, GUARDIAN-BRIEF.md and WRITER-BRIEF.md. I fetched all 7 ida.org.il articles, both NHS pages and the Clalit page. They all opened. I read the `text` field in src/data/pages.json for all 8 products used (toothgel, Aloe Lips, 12-pack, deodorant, liquid soap, body wash, body lotion, moisturizing lotion). I compared Osnat's testimonial to the pages.json record and to site-reference.md.

What holds up:
- The Ofra Shalit testimonial is verbatim.
- All product usage lines match their pages. That covers the pea-size amount and brushing after every meal for the toothgel, the lips line, the deodorant, the soap (measured amount, lather, rinse) and the body wash (sponge or loofah, circular motions).
- Product facts match: 130 g, 92 g, 4 g, mint, the three waxes, and no sulfates.
- The IDA statements on fluoride, child brushing stages, brushing time, brush replacement, the 3-month visit group, pregnancy scaling, the ~1% pregnancy bump, the periodontist and herpes triggers all match.
- The NHS thresholds (1 week for swollen glands, 6 months or weekly or night for sweating) and Clalit (Prof. Arnon Cohen, bathe once a day, baby soap or low pH, moisturise while damp) match.

BLOCKING ISSUES

1. [BLOCKING] sensitive-skin-cleansing, invented or wrong medical term
   Quote: "מי שיש לו מחלת עור מאובחנת, כמו אטופיק דרמטיטיס (אסטמה של העור) או אקזמה, מתאים את המוצרים עם הרופא."
   Problem: "אסטמה של העור" is not a medical definition of atopic dermatitis. It looks copied from a client testimonial that the brief bans, and no source supports it. The same sentence then lists אקזמה as a separate condition.
   Evidence: neither the Clalit page nor any other fetched source uses the phrase. The writer copied the wording from the Etti Friedlander testimonial in site-reference.md. WRITER-BRIEF rule 5 bans that testimonial.
   Fix: "מי שיש לו מחלת עור מאובחנת, כמו אטופיק דרמטיטיס (אקזמה אטופית, מחלת עור שבה העור יבש ומגרד) או פסוריאזיס, מתאים את המוצרים עם הרופא." Add an official source, for example a Clalit or Ministry of Health page on atopic dermatitis. NEEDS SOURCE if the explanation is kept.

2. [BLOCKING] sensitive-skin-cleansing, unsupported claim about Forever products
   Quote: "המאמר מדבר על סוג הסבון ולא על מותג מסוים. כל מוצר שעומד בכללים האלה מתאים לשגרה כזו, כולל מוצרי Forever."
   Problem: the sentence tells the reader that Forever products meet Clalit's criteria (baby soap or low-pH soap). Neither product page says anything about pH or about being a baby soap.
   Evidence: pages.json for alo-liquid-soap and aloe-body-wash has no pH figure. The manufacturer text says "מתאים לכל הגיל" and "לרחיצת תינוקות" for the soap only. Clalit names no brands.
   Fix: "המאמר מדבר על סוג הסבון ולא על מותג מסוים. דפי המוצר של Forever לא מציינים pH, ולכן בודקים את התווית או שואלים רוקח. לפי היצרן, סבון האלוורה הנוזלי מתאים גם לרחצת תינוקות ולעור רגיש." Also ASK MICHAEL / CLIENT: does Osnat have a manufacturer statement on the pH of the liquid soap or the body wash? If so, it can be cited.

3. [BLOCKING] chapped-lips-and-cold-sores, overstated against the source
   Quote: "ההסתדרות מזהירה גם מקרמים עם סטרואידים (תכשירים נגד דלקת), כי הם עלולים לגרום לסיבוכים חמורים."
   Problem: the IDA warning is narrow. It says not to apply on a herpes sore a paste meant for aphthous ulcers that contains steroids (Oracort is named). The draft turns it into a general warning against all steroid creams. That is stronger than the source and could affect a reader who has been prescribed one.
   Evidence: the IDA herpes article says (Hebrew): "לא לנסות למרוח על ההרפס משחת אוראקורט שמיועדת לטיפול באפטות ומכילה סטרואידים". It adds that in rare cases serious complications can occur.
   Fix: "ההסתדרות מזהירה לא למרוח על פצע הרפס משחה שמיועדת לאפטות (פצעי פה לא מדבקים) ומכילה סטרואידים, כי במקרים נדירים עלולים להיווצר סיבוכים קשים. אם אתם לא בטוחים איזו משחה מתאימה, שואלים רוקח."

MINOR ISSUES

4. [MINOR, overstated by omission] bad-breath
   Quote: "לפי ההסתדרות, ריח רע כרוני לא נגרם ממאכלים חזקים כמו בצל או שום."
   Problem: the source adds "אלא אם יש בעיות בדרכי העיכול". Without that qualifier the line reads absolute. This is not blocking because it is close to the source's own wording.
   Fix: "...לא נגרם בדרך כלל ממאכלים חזקים כמו בצל או שום, אלא אם יש בעיות עיכול."

5. [MINOR, precision] bad-breath bluf
   Quote: "רוב הבעיות נגרמות בגלל חיידקים בשיניים, בחניכיים או על הלשון."
   Problem: the IDA text says "חיידקים", with teeth and gums among the places. It does not say "tongue" in that sentence.
   Fix: "רוב הבעיות נגרמות בגלל חיידקים בפה, למשל בשיניים ובחניכיים."

6. [MINOR, precision] bleeding-gums
   Quote: "ההסתדרות מציינת שלושה צחצוחים ביום, ולכן את המספר מתאמים עם רופא השיניים."
   Problem: the IDA article names three brushing times (after breakfast, after lunch, before sleep), not a count. Its bad-breath article says no more than 2-3 times a day. The writer's wording is close, but "מציינת שלושה צחצוחים" is slightly stronger than the source.
   Fix: "ההסתדרות ממליצה לצחצח אחרי ארוחת הבוקר, אחרי ארוחת הצהריים ובעיקר לפני השינה, ולא יותר משתיים עד שלוש פעמים ביום, ולכן את המספר מתאמים עם רופא השיניים."

7. [MINOR, no basis] bleeding-gums
   Quote: "ההסתדרות מציינת שהטיפול בבית וביקורת אצל איש מקצוע משלימים זה את זה."
   Problem: not found in the fetched gum article. It is plausible but attributed to IDA.
   Fix: "הטיפול בבית וביקורת אצל איש מקצוע משלימים זה את זה." Or cite the exact IDA line.

8. [MINOR, no basis] bleeding-gums ingredients
   Quote: "ג'ל האלוורה לקוח מעלה הצמח ועבר תהליך לשימור הרכיבים שלו."
   Problem: the product page says only "ג'ל אלוורה מיוצב". Nothing in it says "from the leaf" or describes a process.
   Fix: "לפי היצרן, הנוסחה מבוססת על ג'ל אלוורה מיוצב." Or keep the leaf and process wording only with a manufacturer source.

9. [MINOR, compliance wording] bleeding-gums meta description
   Quote: "בינתיים אפשר לצחצח בעדינות, לנקות בין השיניים ולבחור ג'ל צחצוח עדין, כמו פוראוור ברייט."
   Problem: on a bleeding-gums page, "עדין" points the reader to the gel as part of the answer. The page does hedge and refer to the dentist. The product text says "עדינה לחניכיים", so it is the manufacturer's wording, but it is the page's only product mention in the lead.
   Fix: "בינתיים אפשר לצחצח בעדינות ולנקות בין השיניים. לפי היצרן, פוראוור ברייט הוא ג'ל לצחצוח בלי פלואוריד שמשתלב בשגרה." Check the length, 120-155 characters.

10. [MINOR, precision] pillar FAQ and body
    Quote: "ההסתדרות קובעת שהתדירות נקבעת על ידי רופא השיניים."
    Problem: the IDA text gives a default of at least twice a year, and every 3 months for pregnancy, diabetes and chronic gum disease. The draft leaves out the default.
    Fix: "לפי ההסתדרות, בדרך כלל לפחות פעמיים בשנה. אצל מי שבהריון, חולי סוכרת או מי שיש לו בעיות חניכיים כרוניות, בערך אחת לשלושה חודשים. את התדירות קובע רופא השיניים."

11. [MINOR, precision] pillar FAQ on fluoride drops
    Quote: "ההסתדרות לרפואת שיניים מזהירה מהוספת טיפות פלואוריד למים בלי הוראת רופא ובלי מינון מדויק."
    Problem: the source says not to add fluoride drops without a doctor's instruction and an exact dose. It does not say "למים". The answer also does not answer the question the heading asks.
    Fix: "ההסתדרות מזהירה מהוספת טיפות פלואוריד בלי הוראת רופא ובלי מינון מדויק. עודף פלואוריד עלול לגרום לפלואורוזיס, כתמים כהים על השיניים שלא יורדים בצחצוח. את ההחלטה על פלואוריד לילד מקבלים עם רופא השיניים."

12. [MINOR, process leak] pillar "איפה המידע מסתיים"
    Quote: "דף משרד הבריאות בנושא פלואוריד לא נפתח לנו, ולכן הוא לא מצוטט."
    Problem: this is a writer's note about the work process. The brief says never mention how the page was made. It also contradicts the IDA article, which itself refers readers to Ministry of Health guidance.
    Fix: delete the sentence. Or ASK MICHAEL / CLIENT: does Osnat have a Ministry of Health fluoride link to cite?

13. [MINOR, sources list] pillar
    Quote: "גם המאמר על ריח הפה מתמקד בחיידקים ובטיפול בשיניים."
    Problem: the bad-breath IDA article is cited in the pillar text but is not in the pillar's Sources list.
    Fix: add it to the pillar Sources: https://www.ida.org.il/articles/%d7%a8%d7%99%d7%97-%d7%a8%d7%a2-%d7%9e%d7%94%d7%a4%d7%94-%d7%a1%d7%99%d7%91%d7%95%d7%aa-%d7%a4%d7%aa%d7%a8%d7%95%d7%a0%d7%95%d7%aa-%d7%95%d7%aa%d7%a8%d7%95%d7%a4%d7%95%d7%aa-%d7%a1%d7%91%d7%aa/

14. [MINOR, precision] chapped-lips-and-cold-sores
    Quote: "מבוגרים נעזרים לפי ההסתדרות במשחה נגד הנגיף מבית מרקחת. היא עובדת הכי טוב כשמתחילים בעקצוץ הראשון."
    Problem: IDA says to apply the antiviral ointment (Zovirax) before the sore appears, when itching starts. It does not say "works best".
    Fix: "לפי ההסתדרות מורחים משחה נגד הנגיף מבית מרקחת כבר כשמופיע העקצוץ או הגרד הראשון, עוד לפני שהפצע נראה."

15. [MINOR, no basis] chapped-lips-and-cold-sores
    Quote: "ההסתדרות מציעה לטפל בחום ובכאב, לעודד שתייה ומנוחה ולמנוע גרד."
    Problem: "למנוע גרד" was not confirmed in the fetched text, which lists fever and pain relief, fluids and rest. The warning-sign list (eye, infant, spreading) is reasonable common knowledge. It is not tied to a source.
    Fix: remove "ולמנוע גרד", or add the IDA wording if it is there. Add a source line for the warning signs, or word them as general guidance.

16. [MINOR, stale and jurisdiction] aluminum-free-odor-protection
    Quote: "לפי שירות הבריאות הבריטי (NHS), אפשר לקנות בבית מרקחת תכשירים חזקים יותר נגד הזעה." And: "לפי ה-NHS, גם מי שמחפש תחליפי סבון עדינים לעור מוצא אותם בבית מרקחת."
    Problem: the NHS describes UK pharmacy options. The NHS line on soap substitutes is listed under sweating treatment, and the page uses it in the "why choose this deodorant" section. Israeli availability is not stated.
    Fix: "בבריטניה, לפי ה-NHS, אפשר לקבל בבית מרקחת תכשירים חזקים יותר נגד הזעה. בישראל שואלים רוקח." Delete the second NHS soap sentence, or move it next to the sweating advice.

17. [MINOR, sourcing of a negative] aluminum-free-odor-protection
    Quote: "דאודורנט בלי מלחי אלומיניום הוא העדפה אישית ותחושת עור. לא מצאנו מקור שקושר אותו לבריאות." And: "לא מצאנו מקור שמראה ששימוש בדאודורנט עם מלחי אלומיניום או בלעדיהם משפיע על הבריאות."
    Problem: a negative claim based on our own search, with no named source. A reader who has heard worries about aluminum gets no source.
    Fix: NEEDS SOURCE: a public statement on antiperspirants, aluminum and cancer or health from a body such as the US National Cancer Institute or the Israeli Ministry of Health, quoted exactly. Until then keep the sentence but attribute it to what was checked, naming the sources.

18. [MINOR, kept as ASK] pillar and bleeding-gums
    Quote: "פוראוור ברייט הוא ג'ל לצחצוח שלפי היצרן לא מכיל פלואוריד."
    Problem: this rests on the product page only, and Osnat's current label is not confirmed (it is in the writer notes). The line is hedged with "לפי היצרן", so it is not blocking.
    Fix: ASK MICHAEL / CLIENT: does the current Forever Bright label still say it contains no fluoride? Check the official Forever Israel product page (flpil.co.il) before publishing.

Other notes (not issues):
- Product card names are fine. product-names.json renders the clean names, for example "משחת שיניים פוראוור ברייט". The longer disease-style names in silo-6.md are not rendered.
- The testimonial is verbatim and allowed under rule 5. It describes ordering by phone, so it needs no change.
- The FAQ and the "when to see a doctor" lines are present on every page.
- No disease claims for topicals were found beyond the items above.
- Hebrew style is for the native reader. I noticed that "סיבון" looks like a typo for "סבון" in sensitive-skin-cleansing, and that "לא מצאנו" appears often in the copy.

Claims checked: about 160 (client/product page 45 / official 95 / data 0 / common knowledge 12 / example 8)
Totals: 3 blocking, 15 minor