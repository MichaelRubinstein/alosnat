# Changes since round 1 (accessibility copy, 9.12.2026)

Files: `src/pages/accessibility.astro`, `src/components/A11yMenu.astro`, `src/components/SideRail.astro`.

## Fact checker r1
1. Contrast claim. Now: "בדקנו את ניגודיות הצבעים בין הטקסט לרקע מול הדרישה של רמה AA." (a check, not a result). Evidence: audit round 4, `ops/work-files/2026-12-09/ops/a11y/audit-r4.txt` (axe color-contrast at 3 sizes plus both high-contrast modes, 20 pages). The two contrast failures of r1/r2 were fixed (yellow buttons text colour in `src/styles/global.css` `.button.yellow`; `.pillar-map-num` in `src/pages/[topic].astro`).
2. 200% / reflow claim. Now: "אפשר להגדיל את הטקסט עד פי שניים, והעמודים מתאימים את עצמם לרוחב המסך, מטלפון קטן ועד מסך רחב, בלי גלילה הצידה." The home tiles were fixed (`src/styles/a11y.css`, round arrow and one column). Evidence: ops/a11y/audit-r4.txt, checks "text200" and "reflow 320".
3. Conformance wording. Now: "האתר נבנה מחדש בדצמבר 2026 במטרה להתאים לתקן הישראלי ת"י 5568 ברמה AA, ועשינו מאמץ סביר לעמוד בדרישותיו. בדקנו אותו בכלי בדיקה אוטומטי מול הנחיות הנגישות הבינלאומיות WCAG 2.2 ברמה AA, וגם ידנית עם המקלדת. בדיקה כזאת לא מגלה הכול..." Manual keyboard checks: `ops/a11y/REPORT.md` section 4.
4. Headings. Now: "העמודים בנויים עם כותרות, כדי שקוראי מסך יוכלו לדלג בין חלקי העמוד." A heading check was added to the audit (one H1, no skipped level, no empty heading); 33 empty headings removed and 23 skipped levels fixed in `src/data/pages.json`. Evidence: ops/a11y/audit-r4.txt "headings".
5. Alt text. Kept the claim, now backed by a manual review: `ops/a11y/alt-inventory.md` (every image in the build), `ops/a11y/alt-proposals.json` (each image opened and described), applied to `src/data/pages.json`; REPORT.md section 5 lists what was not changed and why. Decorative images: see the "(empty: decorative)" rows in the inventory.
6. Videos. Now: "הם אינם שלנו, ואין לנו שליטה על הכתוביות שלהם." No claim on whether captions exist. FAQ the same.
7. "אסנת תשמח לעזור להזמין" removed. Now: "אם נתקלתם שם בקושי, ספרו לנו בטלפון או בוואטסאפ."
8. Placeholder wording: your suggested text is now the "if not" option inside the placeholder.
9. Spacing label: menu tile renamed "ריווח טקסט" (native reader's choice, short as a button); the statement keeps the full description.
10. WhatsApp: the rail now says "וואטסאפ" like the rest of the site (native reader, blocking).
11. Private browsing: menu intro and FAQ now say settings may last only to the end of the visit in private browsing.
12. Now: "הוא משנה את התצוגה בלבד ולא את תוכן העמודים."

## Native reader r1
1-2. Rewritten (see fact 3): "ועשינו מאמץ סביר לעמוד בדרישותיו ... ולכן ייתכן שיש עמוד או רכיב שלא הונגש כמו שצריך."
3. Heading now "נגישות פיזית".
4. Rail: "וואטסאפ".
5. "ריווח טקסט".
6. "ספרו ... טכנולוגיה מסייעת (למשל קורא מסך)".
7. "לתמונות שמעבירות מידע יש טקסט חלופי, כלומר תיאור שקוראי מסך מקריאים."
8. "והרכיב שהמקלדת נמצאת עליו מסומן במסגרת בולטת."
9. "העמודים בנויים עם כותרות" (fact 4 wording, preposition fixed).
10. "אם הגדרתם במכשיר פחות תנועה, האתר מכבה את האנימציות."
11. "אפשר גם להשתמש בדפדפן: ..."
12. "בחלק "דיווח על בעיית נגישות""
13. "הנחיות הנגישות הבינלאומיות WCAG 2.2"
14. Voice: "we" throughout the body; Osnat named only as the contact person.
15. Menu title "תפריט הנגישות".
Also changed: the Escape line now ends "והמקלדת חוזרת לכפתור שפתח אותם".

## Slop detector r1 (approved, minors applied)
1. Meta description: "מה הונגש באתר של אסנת שמש שור, מה עדיין לא נגיש במלואו (סרטוני פוראוור והחנות של פוראוור), ואיך מדווחים על בעיה."
2. Video FAQ now adds something new: "ואם משהו בסרטון לא ברור, אפשר לשאול אותנו."
3. "וואטסאפ" everywhere.
4. See fact 9.
6. Opener now starts with the tasks: "אנחנו רוצים שכל אחד יוכל לקרוא באתר את המדריכים, למצוא מוצרים וליצור קשר בלי עזרה מאחרים, גם עם מוגבלות."
