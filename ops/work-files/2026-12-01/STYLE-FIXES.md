# Round-1 lessons for every silo (apply before and during every revision)

The guardians rejected every silo for the same reasons. Fix these everywhere, not only where a report names them.

1. Register: never "אינו / אינה / אינם". Write "לא" / "אין" ("המוצר לא מחליף", "קרם יקר הוא לא עדיף").
2. Sentence length: one idea per sentence, about 20 words at most. Every "בקצרה" bullet is 1-2 short sentences.
   No two stacked "ש" clauses. No comma before "ו" in a list.
3. Agreement: "מי שנוטל..., מי שבהריון או מניקה ומי שסובל מ... שואלים רופא או רוקח". Never "מניק".
   One address form per page (impersonal "שואלים, פונים" OR plural "פנו" - not both).
4. Terms: explain every medical or drug term in the same sentence, on first use ("סטטינים (תרופות להורדת כולסטרול)").
   On first mention of MedlinePlus/NCCIH: "MedlinePlus, אתר המידע של הספרייה הלאומית לרפואה בארצות הברית".
5. Name the source every time. Never "המקורות הרפואיים" or "המקורות". "לפי כללית", "לפי MedlinePlus". Vary where
   the attribution sits; don't open five sentences in a row with "כללית".
6. No "X, ולא Y" tails and no polished one-line endings ("ולא רק עוד קרם", "כדאי לבדוק ולא לנחש", "אין מוצר שמקדים
   את הקירור"). State each rule once, plainly, and end each section on its last fact.
7. Say "not a substitute" ONCE per page where products are discussed (plus the fixed template note). Don't talk
   about the page's own compliance ("אין כאן טענה ש...", "לא מוצג כאן מקור"). Say it directly once: "לא מצאנו
   מחקר שמראה ש... מה שכן עוזר לפי כללית: ...".
8. FAQ: keep 3-5 questions, but EVERY answer adds something the body doesn't say (a number, a case, a rule, what to
   bring to the doctor). If a question only repeats the body, replace it with a real question a buyer asks that the
   body doesn't answer (e.g. "אפשר למרוח את זה מעל קרם שהרופא רשם?" -> ask the doctor about the order).
9. "מה יש במוצרים": each entry adds a fact that is NOT already in the body. Each figure (99.7%, 5 g, 55 nutrients)
   appears once on the page. Cut the duplicate from the body.
10. No announcing ("בכל עמוד יש הסבר על...", "המדריך מסביר...", "מי ש... מכיר את התחושה"). No textbook openers.
11. Pillars: the map is a decision rule, symptom -> page -> first step (e.g. "נוקשות בבוקר או כאב שחוזר בכל
    תנועה: עמוד הסחוס"). Pillars must reach 700-1000 words with substance: a worked example from the reader's day,
    "what to bring to the doctor / pharmacist" (list of medicines and supplements incl. Forever products, when it
    started, what makes it worse), and where the evidence ends.
12. Spokes: each spoke gets ONE worked example from the reader's day, built only from the cited rule (e.g. "ארוחה
    ב-22:30 ושינה ב-23:30 לא משאירות את שעתיים-שלוש השעות שכללית ממליצה; הזזת הארוחה ל-20:30 היא השינוי הראשון").
    Education ("sections") stays 300-500 words. An H1 promise (e.g. "שינה") must be answered by a section.
13. Products: a product only appears on a page if the page says, from its product page, what it is and how it fits.
    Never place a product where a cited source advises against that use (e.g. Clalit advises against aloe
    preparations for constipation). If its link to the topic is weak, drop it from that spoke.
14. Osnat: NEVER invent her words, method, years or habits. Where the reports ask for "Osnat's voice", do two
    things only: (a) make the WhatsApp line specific to the page, e.g. "שלחו לאסנת בוואטסאפ את שם המוצר שיש לכם
    בבית, והיא תסביר איך הוא משתלב לפי עמוד המוצר"; (b) add to `needsOsnat` the exact question to ask her for that
    page. Her quotes are added later, after she answers.
15. Product card names are fixed by the main session in the template (clean names). Don't edit pages.json.
16. Plain hyphen only; Hebrew gershayim ״ inside text; keep the JSON valid.
17. Layout inside `sections` (the template now renders it): a blank line (\n\n) starts a new paragraph; keep paragraphs to 5 sentences or fewer.
    Lines that start with "- " (each on its own line, after a lead line ending in ":") render as a bulleted list. Use lists for
    symptom-to-page maps, warning-sign lists and checklists. Never write a list as a run of fragments in one paragraph.
18. The fixed note under every article now reads "...ולא מחליף... כדאי לפנות לגורם רפואי." (neutral, fits every silo).
