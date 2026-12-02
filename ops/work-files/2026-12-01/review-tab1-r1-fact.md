# Saved verbatim by the main session from the guardian's message.

GUARDIAN: fact-checker
  VERDICT: REJECTED
  Governing skill: none named. I used the header of tab1-ui-review.md and WRITER-BRIEF.md as the house rules.
  Totals: 5 blocking, 7 minor
  
  How I verified
  - NCCIH page (https://www.nccih.nih.gov/health/aloe-vera) opened. It says: gel from the inner leaf, latex from the outer layer. Oral latex can cause abdominal pain, cramps and diarrhea. Oral aloe in any form "may be unsafe" in pregnancy and breastfeeding. Talk to a provider before using it, and stop topical aloe if there is burning, itching or rash. It does not mention acemannan.
  - PubMed 15531291 was blocked (cookie wall). I read it through Europe PMC and eutils instead. It is Ni Y et al., Int Immunopharmacol 2004;4(14):1745-55, "Isolation and characterization of structural components of Aloe vera L. leaf pulp". The pulp separates into cell walls, microparticles and a liquid gel. The liquid gel is mainly mannan, the cell walls have a high galacturonic acid content, and the same three components appear in "Acemannan Hydrogel". The article's description of the study (mannose-rich gel, cell walls with a different composition) is supported. UNVERIFIED: that acemannan is "found in the gel", because neither source says it.
  - Mentorship quotes: the three quotes in topics.json (build-a-wellness-business-from-home, "quotes" array) and the three in section A match the testimonial text in site-reference.md verbatim, including the Nitzan, Esnat Harel and Hagar Marcus wording.
  - Source counts: the medlineplus (30) and clalit (23) counts in the header match topics.json. All 7 topic pages and all 35 guides carry a "sources" list. The statement that guides cite MedlinePlus, NCCIH and Clalit is true. The NLM and NIH attributions are correct.
  - Shipping: "הזמנות לכל הארץ" appears in the delivery section of the old product pages in pages.json. The text there was last modified 2022 and 2024. The flpil.co.il home page does not state nationwide coverage. It states home delivery or pickup-point delivery within 6 business days, and 30-day refund wording.
  - 5% preferred-customer discount: the old pages and the store home page both say 5%. The About FAQ 04 says "לפי תנאי החנות" with no number, which is safe.
  - Phone, email, 2005 founding of the organisation and the free introductory call are all in client materials. The testimonials are in the allowed list.
  
  BLOCKING
  
  1. Section A, "איך נכתב המידע באתר"
     Sentence: "את הפרטים על כל מוצר לקחנו מעמודי המוצר של היצרן."
     BLOCKING (unsupported statement about how the content is made).
     Reason: the product text on the site (pages.json) is Osnat's old site copy. It is not shown to be the manufacturer's text, and it includes disease-type wording ("אנטיביוטי", "מפחית סיכון למחלות לב", and others). WRITER-BRIEF only allows usage directions from the site's own pages or an official Forever page that was fetched.
     Fix: "הוראות השימוש בעמודי המוצר לקוחות מתיאורי המוצרים באתר. לפני שימוש כדאי לקרוא גם את התווית שעל האריזה. כשלא מצאנו מחקר שתומך בשימוש מסוים, כתבנו את זה במפורש."
     Also ASK MICHAEL: should the old product-page health wording be rewritten before this sentence goes live? It is outside this review, but it is a regulator risk.
  
  2. Section A, "את האתר בניתי כדי שתוכלו לבחור בלי לחץ. בכל עמוד מוצר כתוב מה היצרן אומר על המוצר ואיך משתמשים בו."
     BLOCKING.
     Reason, part 1: "את האתר בניתי" says Osnat built the site herself. Nothing supports that, and the brief forbids describing how the site was made.
     Reason, part 2: "מה היצרן אומר" is not supported (see #1), and "בכל עמוד" is false. Forever Kids, Fiber and the moisturizing lotion have no buy link, and not every page has usage directions.
     Fix: "האתר נועד לעזור לכם לבחור בלי לחץ. בעמודי המוצרים תמצאו תיאור של המוצר ואת אופן השימוש שמופיע עליו, וקישור להזמנה בחנות הרשמית. במדריכים לפי נושא תמצאו מה ידוע על הנושא ממקורות רפואיים, ומתי צריך לפנות לרופא."
  
  3. Section A, intro paragraph, FAQ 02 and Section C author box. Quotes:
     - "משווקת עצמאית של מוצרי פוראוור משנת 2005."
     - "02 ממתי את עובדת עם מוצרי Forever?" answered "משנת 2005, השנה שבה הקמתי את הארגון העסקי ״נשרים עפים גבוה״."
     - Section C: "מלווה אנשים בהיכרות עם מוצרי אלוורה של פוראוור משנת 2005."
     BLOCKING (client claim).
     Reason: the only verified fact is that the organisation was founded in 2005. Her old About page says nothing about when she started as a distributor. "Since 2005" as her start date is an inference, and the FAQ asks specifically when she began.
     Fix, intro: "אני אסנת שמש שור, משווקת עצמאית של מוצרי פוראוור. בשנת 2005 הקמתי את הארגון העסקי ״נשרים עפים גבוה״. אני עוזרת ללקוחות להבין מה יש במוצרים, להשוות ביניהם ולהזמין מהחנות הרשמית."
     Fix, FAQ 02 answer: "בשנת 2005 הקמתי את הארגון העסקי ״נשרים עפים גבוה״ בתוך Forever, ומאז אני משווקת עצמאית של המוצרים."
     Fix, section C: "מלווה אנשים בהיכרות עם מוצרי אלוורה של פוראוור. הקימה בשנת 2005 את הארגון העסקי ״נשרים עפים גבוה״."
     Alternative: ASK OSNAT for the year she joined Forever.
  
  4. Section C, FAQ 02
     Quote: "אצמנן (Acemannan) הוא רב־סוכר, כלומר שרשרת ארוכה של יחידות סוכר, שנמצא בג׳ל של עלה האלוורה ועשיר בסוכר מנוז."
     Related body sentence: "אחד הרב־סוכרים המוכרים של האלוורה הוא אצמנן, שרשרת שעשירה במנוז."
     BLOCKING (UNVERIFIED).
     Reason: NCCIH does not mention acemannan. The PubMed study says the liquid gel is mainly mannan and names only a product, "Acemannan Hydrogel". Neither source says acemannan is a polysaccharide of the gel that is rich in mannose.
     Fix (tied to the study): "במחקר מ-2004 על רקמת העלה, הג׳ל הנוזלי היה עשיר במנאן, רב־סוכר שבנוי בעיקר מסוכר מנוז. אצמנן (Acemannan) הוא שם של רב־סוכר מסוג זה שמקורו באלוורה. הימצאות רכיב כזה במוצר אינה מעידה על השפעה בריאותית של המוצר."
     The sentence naming acemannan as a known aloe polysaccharide also needs NEEDS SOURCE: a fetchable source that defines acemannan. Otherwise drop the acemannan name and keep only the mannan finding.
  
  5. Section C, FAQ 04 and the section "מה בודקים לפני שימוש במוצר?"
     Quote: "בהיריון, בהנקה או כשנוטלים תרופות, שאלו רופא או רוקח לפני נטילת אלוורה." and FAQ 04 "שאלו רופא או רוקח לפני כן."
     BLOCKING (weaker than the source, on a safety point).
     Reason: NCCIH says oral aloe "may be unsafe" in pregnancy and breastfeeding. The FAQ asks "can I drink aloe in pregnancy" and the answer leaves out that official warning.
     Fix, FAQ 04: "לפי NCCIH, אלוורה בבליעה עלולה להיות לא בטוחה בהיריון ובהנקה, ולכן שאלו רופא או רוקח לפני כן. אותו דבר נכון למי שנוטל תרופות באופן קבוע."
     Fix, body: "בהיריון ובהנקה, לפי NCCIH, אלוורה בבליעה עלולה להיות לא בטוחה. גם למי שנוטל תרופות, שאלו רופא או רוקח לפני נטילת אלוורה."
  
  MINOR
  
  6. Section A, "במדריכים לפי נושא תמצאו מה ידוע על כל תסמין ממקורות רפואיים, ומתי צריך לפנות לרופא."
     MINOR (overstated).
     Reason: "כל תסמין" is broader than the guides cover.
     Fix: "במדריכים לפי נושא תמצאו מה ידוע על הנושא ממקורות רפואיים, ומתי צריך לפנות לרופא."
     If #2 is applied, this is already covered there.
  
  7. Section A, "שבעה מדריכים לפי נושא. בכל אחד יש הסבר על הנושא, רשימת מקורות ושאלות נפוצות."
     MINOR (imprecise).
     Reason: there are 7 topics, each with a main page and 5 guides (35 guides). All 7 topic pages have sources and questions.
     Fix: "שבעה נושאים. בכל נושא יש עמוד מרכזי ומדריכים, ובכל אחד מהם הסבר, רשימת מקורות ושאלות נפוצות."
  
  8. Section B, "משלוחים: ההזמנות נשלחות לכל הארץ דרך החנות הרשמית של Forever ישראל."
     MINOR (stale basis).
     Reason: the basis is the old product-page text from 2022 and 2024 ("הזמנות לכל הארץ"). The store home page does not state nationwide coverage.
     Fix: "משלוחים: ההזמנה והמשלוח מתבצעים בחנות הרשמית של Forever ישראל, לפי תנאי המשלוח המופיעים שם."
     Optional: "לכל הארץ" can stay if Osnat or the store's shipping page confirms it.
  
  9. Section C, "מה ההבדל בין הג׳ל למוהל הצהוב?" and "מהם הרב־סוכרים שבאלוורה?"
     Quote: "זיהוי הרכיב מסביר את הרכב העלה, אך אינו מעיד שמנה של משקה תטפל במחלה."
     MINOR (compliance wording).
     Reason: this denies a treatment effect, but it plants "משקה ... תטפל במחלה" next to a drink. The brief bans that phrasing for supplements and drinks.
     Fix: "זיהוי הרכיב מסביר את הרכב העלה, ואינו מעיד על השפעה בריאותית של מוצר שמכיל אותו."
     Apply the same change to the last sentence of FAQ 02.
  
  10. Section C, the list "מוצרים שהוזכרו במאמר": "תרסיס אלו פירסט"
      MINOR.
      Reason: the article body never mentions Aloe First, so the heading "הוזכרו" is inaccurate. The linked product page also carries treatment-type wording ("לריפוי מהיר", "לעצירת דימום").
      Fix: rename the heading to "מוצרים קשורים באתר", and drop the card until the product page is rewritten.
  
  11. Section C, the author line "אסנת שמש שור" under the H1
      MINOR.
      Reason: it attributes the text to Osnat as author. Nothing in client materials says she wrote or approved it.
      Fix: ASK MICHAEL / CLIENT: "האם אסנת מאשרת שהמאמר מופיע בשמה? אחרת: ׳נכתב על בסיס מקורות ציבוריים׳." Note that the About page already says she is not a doctor.
  
  12. Section C, "לצמח האלוורה מסורת ארוכה של שימוש על העור ובבליעה."
      MINOR.
      Reason: it is common knowledge with no figure, so it is acceptable, but no cited source states it.
      Fix: optionally add a source, for example "לפי מכוני הבריאות הלאומיים בארה״ב, יש שימושים מסורתיים באלוורה." Do not add this unless the NCCIH page says it. I did not find that sentence on the page I opened.
  
  Checked and fine
  - Section A: the three quotes with names.
  - Section A: "שיוך אליי כמשווקת" (the link carries ?agent=38376), phone, email, FAQ 03 (free WhatsApp questions), and FAQ 04 (price per the store, 5% preferred discount).
  - Section A: the "אני לא רופאה" lines, and the guides citing MedlinePlus, NCCIH and Clalit with source lists.
  - Section B, FAQ 01 and 03.
  - Section D.
  - Section E: the 42 card names are correct in number. The medical note and the direct-sales note carry no income figures.
  - Section C, the NCCIH-backed statements on latex side effects and on stopping a topical product that irritates.
  
  Claims checked: 63 (client 22 / official 12 / data 4 / common knowledge 15 / example-reasoning 10)
  Totals: 5 blocking, 7 minor
  
  Files: C:\Users\ADMIN\Documents\projects\Alosnat New Website\ops\work-files\2026-12-01\tab1-ui-review.md
