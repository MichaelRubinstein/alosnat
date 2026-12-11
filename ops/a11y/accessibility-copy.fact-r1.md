GUARDIAN: fact-checker
VERDICT: REJECTED

Governing skill: content-guardians (SKILL.md read). It fixes no wording, so nothing here is excused as mandated. No CLIENT.md exists, so the brief is the facts file. The brief is not a basis for own-work claims, so those were checked in the repo.

1. [BLOCKING] own-work claim, UNVERIFIED and contradicted by the audit
   Quote: "ניגודיות הצבעים בין הטקסט לרקע עומדת ביחס הנדרש ברמה AA."
   Problem: The only audit outputs in the repo show contrast failures. a11y-r1.txt: "FAIL /postpartum-recovery/ ... axe 390/1024/1440: color-contrast x5: li:nth-child(1) > .pillar-map-num". The r1 run then crashed ("Execution context was destroyed") after 6 pages. a11y-r2.txt (the latest) has no contrast result at all.
   Evidence: C:\Users\ADMIN\Documents\projects\Alosnat New Website\ops\work-files\2026-12-09\a11y-r1.txt and a11y-r2.txt. The audit is incomplete, and the pages it covered did not all pass. Nothing in the repo shows a fix.
   Fix: Re-run scripts/qa/a11y.mjs to completion with 0 failures on every page, give me the output file, then re-submit. Until then, soften to: "בדקנו את ניגודיות הצבעים באופן אוטומטי, ואם מצאתם טקסט שקשה לקרוא, ספרו לנו."

2. [BLOCKING] own-work claim, contradicted by the audit
   Quote: "הטקסט נשאר קריא כשמגדילים אותו עד פי שניים, והעמודים מתאימים את עצמם לכל רוחב מסך, מטלפון קטן ועד מסך רחב, בלי גלילה הצידה."
   Problem: a11y-r2.txt reports "FAIL / (4) text200 390: cut off: a.topic-tile" on 4 home-page tiles (טיפוח העור, עיכול ותזונה, תזונה וחיוניות, טיפוח יומיומי). The r1 file shows the same failure. Text cut off at 200% on a phone is the opposite of "remains readable". The r2 run is still in progress (the file holds only the home page), and the reflow-at-320 check has no result for any page.
   Evidence: a11y-r2.txt lines 1-5. scripts/qa/a11y.mjs checks "text200" (1.4.4) and "reflow 320" (1.4.10).
   Fix: Fix the topic-tile clipping and re-run the audit to completion. Then re-submit. Alternatively, move this to the known-gaps list: "בהגדלת טקסט לפי שניים בטלפון, חלק מהכרטיסים בעמוד הבית עלולים להיחתך."

3. [BLOCKING] overstated, own-work claim, no audit basis
   Quote: "האתר נבנה מחדש בדצמבר 2026 לפי התקן הישראלי ת"י 5568 ברמה AA, ונבדק מול הנחיות WCAG 2.2 ברמה AA של ארגון W3C."
   Problem: The check is automated (axe) only. It is incomplete and has open failures (items 1 and 2). Legal research D8 forbids claiming "AA compliant" without an audit and says to word it as "adjusted per ת"י 5568 where reasonably possible". "נבנה ... לפי ... ברמה AA" plus "נבדק מול WCAG 2.2 AA" reads as a conformance claim. The research also says no official source requires WCAG 2.2 (D4), so naming it as the benchmark is an extra, unneeded claim.
   Evidence: a11y-legal-research.md D8, D4, H2. The audit script header says it is "the automated part".
   Fix: "האתר נבנה מחדש בדצמבר 2026 במטרה להתאים לתקן הישראלי ת"י 5568 ברמה AA, והותאם באופן סביר לדרישותיו. הבדיקה כללה כלי בדיקה אוטומטי (axe) מול הנחיות WCAG 2.2 AA של W3C. בדיקה אוטומטית אינה מכסה הכול, ולכן ייתכן שנמצא עמוד או רכיב שלא הונגש כמו שצריך." Use it only after the audit passes. Do not add any "complies" wording.

4. [BLOCKING] own-work claim, UNVERIFIED (no check in repo)
   Quote: "כל עמוד בנוי בכותרות מסודרות, כך שקוראי מסך יכולים לדלג בין חלקי העמוד."
   Problem: The audit's axe tags are wcag2a/2aa/21a/21aa/22aa. The heading-order rule is a best-practice rule and is not in those tags. No check of heading structure on all pages exists. I did not verify it.
   Evidence: scripts/qa/a11y.mjs line 21 (TAGS); no heading check in the script.
   Fix: Add a heading-structure check (one h1, no skipped levels) to the audit and run it. Until then: "העמודים בנויים עם כותרות, כדי שקוראי מסך יוכלו לדלג בין חלקי העמוד."

5. [BLOCKING] own-work claim, UNVERIFIED (alt text)
   Quote: "לתמונות שמוסרות מידע יש תיאור טקסט חלופי. תמונות לקישוט בלבד מוסתרות מקוראי מסך."
   Problem: axe checks only that an alt attribute exists (image-alt). It does not check that alt text is meaningful or that decorative images are hidden. The brief itself says the audit cannot check "meaning of alt text". The second sentence has no evidence at all. I did not check every template.
   Evidence: scripts/qa/a11y.mjs header ("What it cannot check ... meaning of alt text"). The ops/a11y/ folder holds only the brief, with no manual review notes.
   Fix: Do a manual review of alt text, with a file saved in ops/a11y/, or use: "לתמונות באתר יש תיאור טקסט חלופי. אם תיאור חסר או לא ברור, נשמח לדעת."

6. [BLOCKING] unverified claim about third-party content
   Quote: "הסרטונים אינם שלנו ואין בהם כתוביות בעברית." (also FAQ: "אין לנו אפשרות להוסיף להם כתוביות")
   Problem: The Vimeo embeds do exist in src/data/pages.json (player.vimeo.com, for example video/595779700). I could not check whether they have Hebrew captions: Vimeo returned HTTP 403 to WebFetch. That part is UNVERIFIED. "No ability to add captions" is also unsupported. Third-party content is correctly framed under reg 35ב (V9, D5). The unverified part is the factual statement about the videos.
   Evidence: pages.json (167 Vimeo and purchaseUrl matches). Vimeo 403. The research file does not address the videos' caption state.
   Fix: "הסרטונים הם תוכן של חברת פוראוור ולא שלנו, ולא בכולם יש כתוביות בעברית." In the FAQ: "חלק מעמודי המוצרים מציגים סרטונים של חברת פוראוור, שאינם שלנו, ולא בכולם יש כתוביות." Or ASK MICHAEL: have someone open each video and check for the CC button.

7. [BLOCKING] client claim, a service not in the facts
   Quote: "אם נתקלתם שם בקושי, אסנת תשמח לעזור לכם להזמין בטלפון או בוואטסאפ."
   Problem: The brief says only that contact is by phone, WhatsApp and email. It does not say Osnat takes or places orders for customers. This is a promise made in the client's name.
   Evidence: Not found in client materials (brief lines 3, 17).
   Fix: ASK MICHAEL / CLIENT: "Does Osnat help a customer place an order on the Forever Israel store by phone or WhatsApp?" If yes, keep the sentence. If not: "אם נתקלתם שם בקושי, אפשר לפנות לאסנת בטלפון או בוואטסאפ ולספר לה, ונעביר את הפנייה הלאה."

8. [MINOR] placeholder wording (the mark.todo paragraph, not rewritten)
   Quote: "כל השירות ניתן בטלפון, בוואטסאפ ובמשלוח עד הבית"
   Problem: Purchases and shipping are done by Forever Israel's store (purchaseUrl points to flpil.co.il), not by Osnat. The sentence would also contradict the "החנות הרשמית" item. It is a placeholder, but it should be fixed before launch. Also, the page cannot ship with this visible yellow paragraph.
   Evidence: pages.json purchaseUrl "https://flpil.co.il/shop/drinks/aloe-vera-gel/?agent=38376"; Osnat's own shipping is not found in client materials.
   Fix: "אין לנו מקום שמקבל קהל. השירות ניתן בטלפון, בוואטסאפ ובמייל, והרכישה נעשית באתר החנות של פוראוור ישראל."

9. [MINOR] consistency, statement against menu label
   Quote: statement: "להגדיל את הריווח בין שורות, מילים ואותיות"; menu label: "ריווח שורות ואותיות".
   Problem: The CSS does change word spacing (a11y.css line 39), so the statement is right and the menu label is less complete.
   Fix: Menu label "ריווח שורות, מילים ואותיות".

10. [MINOR] consistency, WhatsApp spelling
   Quote: SideRail "WhatsApp"; statement and FAQ "וואטסאפ".
   Problem: The same name is written two ways. The mandated brief label is "WhatsApp", so this is not blocking.
   Fix: Keep the Latin spelling on the rail if the house pattern requires it. Otherwise "וואטסאפ" everywhere.

11. [MINOR] precision
   Quote: "ההגדרות נשמרות בדפדפן הזה." / FAQ "כן, בדפדפן שבו בחרתם אותן."
   Problem: In private browsing localStorage may fail (the code comment says the choice then lasts only for that visit), so "always saved" is slightly too strong.
   Fix: "ההגדרות נשמרות בדפדפן הזה (בגלישה פרטית הן עשויות להישמר רק לביקור הנוכחי)."

12. [MINOR] precision
   Quote: "הוא לא משנה את התוכן ולא את האופן שבו קוראי מסך קוראים אותו."
   Problem: The menu does announce status messages through a live region, and the "גופן קריא" toggle changes font. The statement is true about content and ARIA (per code comment and CSS read), but "does not change how screen readers read" is stronger than the code review supports.
   Fix: "הוא משנה את התצוגה בלבד ולא את תוכן העמודים."

Legal statements checked against a11y-legal-research.md:
- Standard name and AA level: V2, V3, V13. OK.
- The statement makes no claim about exemption, a coordinator, turnover or lawsuits. D1 to D8 are respected except D8 (see 3).
- The statement does not call the menu legally required or protective (D2, D3). It says "תוספת ... לא תחליף". OK.
- Contact route exists (V7). The physical-premises item is the placeholder (H8). The "דיווח" section has phone, WhatsApp and email, matching Footer facts in the brief.
- Date of last update is present (H4).
- Open for Michael, not blocking: the exemption question (VAT status and turnover, research headline 1) was not answered. If she is exempt, the statement is still fine to publish.

Claims checked: 40 (client 5 / official 4 / data 0 / common knowledge 5 / own-work 26)
Totals: 7 blocking, 5 minor

## Own-work claims
- "הלחיצה הראשונה על Tab מציגה קישור "דילוג לתוכן הראשי"" | source: repo src/layouts/Layout.astro line 32 (skip-link as the first element in body, text "דילוג לתוכן הראשי"), src/styles/global.css line 2 (hidden by transform, shown on :focus) | OK (not a git-hash check; no commit hash supplied, so UNVERIFIED for HQ purposes)
- "המקלדת בלבד / הרכיב ... מסומן במסגרת בולטת" | source: repo src/styles/a11y.css line 64 (menu option) and src/components/SideRail.astro (focus-visible) | the page-wide default focus style was not read (global.css line 2 is too long to read); partly checked
- "חלונות קופצים ... נסגרים ב-Escape, והמיקוד חוזר" | source: repo src/scripts/site.ts lines 11, 18, 55, 56 (native dialog showModal, `close` listener calling opener.focus) and src/components/A11yMenu.astro (close listener, opener.focus) | OK
- "מכבה את האנימציות למי שהעדיף פחות תנועה" | source: repo src/styles/global.css lines 13 and 18, src/components/FAQ.astro lines 71 and 78, src/styles/a11y.css line 74 | OK (all keyframe animations found are disabled under reduced motion; transitions are too)
- "הגדלה עד פי שניים" | source: repo A11yMenu.astro (TEXT=[1..2]) and scripts/postcss-proportional.mjs (--a11y-text multiplier) | OK as a feature. The "stays readable" part is contradicted (item 2)
- "לכל שדה בטופס יצירת הקשר יש תווית, והטופס מסמן שדה חובה" | source: repo src/components/ContactForm.astro (labels wrap inputs, required on name and phone), src/scripts/site.ts line 7 (reportValidity) | OK
- "ההגדרות נשמרות במכשיר ולא נשלחות" | source: repo A11yMenu.astro (STORE in localStorage only, no fetch) | OK
- "סרטוני Vimeo של פוראוור" | source: repo src/data/pages.json (player.vimeo.com) | OK. The caption claim is UNVERIFIED (item 6)
- "הרכישה באתר החנות של פוראוור ישראל" | source: repo pages.json (purchaseUrl https://flpil.co.il/...agent=38376) | OK
- Accessibility button on the rail (left on desktop, bottom bar on phone) and on every page | source: repo SideRail.astro CSS (left edge from 1024px with a mouse, bottom bar otherwise), Layout.astro lines 33-34 | OK
- The menu list in the statement (spacing, font, dark/light/gray, links, focus, cursor, guide, still) | source: repo A11yMenu.astro toggles and src/styles/a11y.css | OK
- Menu footer links /accessibility/ and /accessibility/#report | source: repo A11yMenu.astro, pages.json has "/accessibility/", accessibility.astro id="report" | OK
- Contrast claim | source: repo ops/work-files/2026-12-09/a11y-r1.txt and a11y-r2.txt | BLOCKING (item 1)
- Reflow and 200% text claim | source: same files | BLOCKING (item 2)
- WCAG 2.2 AA check ("נבדק") | source: scripts/qa/a11y.mjs (automated axe only, run incomplete) | BLOCKING (item 3)
- Headings claim | source: not found in repo | BLOCKING (item 4)
- Alt text claim | source: not found in repo (manual review) | BLOCKING (item 5)
- "אסנת תשמח לעזור להזמין" | source: brief only, not in client facts | BLOCKING (item 7)
- The audit is still running or crashed. a11y-r1.txt ends in a crash after 6 pages. a11y-r2.txt held only the home page when I read it, so it is incomplete.
- No commit hashes were supplied for any repo file, so "repo ... @ commit" is UNVERIFIED for all of the above (working tree files read; git status shows these files as modified or untracked).

## Not checked
- Complete audit results for all pages (the audit is incomplete); manual screen-reader behaviour; alt-text meaning; heading order on every page.
- Whether the Vimeo videos have captions (Vimeo returned HTTP 403).
- The default (non-menu) focus-outline style in global.css (line too long to read) and that every dialog traps and returns focus in every browser.
- The legal research itself (read, not re-verified; the gov.il pages are 403). Current in-force status of ת"י 5568 (H3), the exemption turnover figure (H1), and the client's VAT status. No legal claim in the text depends on them.
- The old WordPress statement and Footer.astro/Contact.astro facts were taken from the brief. The phone and email in the text match the brief's facts. Footer.astro was only grepped for a link to the statement (line too long to read fully).
- Native-language quality and AI patterns (other guardians' job).
