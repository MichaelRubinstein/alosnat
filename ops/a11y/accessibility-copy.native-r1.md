GUARDIAN: native-reader
LANGUAGE: Hebrew
VERDICT: REJECTED

Governing skill: content-guardians (SKILL.md). It sets no voice rules, so I used the brief: plain, warm Hebrew, אתם form, readable by someone using a screen reader. Round 1. The marked `<mark class="todo">` paragraph is left as is. Dashes: none found. Overall the Hebrew is clean and mostly natural.

1. [BLOCKING] grammar / second read
   Quote: "ייתכן שנמצא עמוד או רכיב שלא הונגש כמו שצריך"
   Problem: "שנמצא" reads as "that we will find". The passive "שיימצא" is stiff, and the reader is the one who finds the problem.
   Fix: "עשינו מאמץ סביר לעמוד בדרישות, ובכל זאת ייתכן שיש עמוד או רכיב שלא הונגש כמו שצריך."

2. [BLOCKING] translated / second read
   Quote: "עשינו כל מה שאפשר באופן סביר כדי לעמוד בדרישות"
   Problem: "כל מה שאפשר" and "באופן סביר" contradict each other, and the phrase is a legal calque. The legal hedge belongs in "מאמץ סביר". This is the same sentence as #1, so fix it once.
   Fix: see #1.

3. [BLOCKING] flow (heading)
   Quote: "<h2>הסדרי נגישות במקום</h2>"
   Problem: "במקום" reads as "instead of" or "on the spot". The heading does not say this is about a physical place that receives the public. (Placeholder wording inside the mark is fine: "מקום שמקבל קהל" is natural.)
   Fix: "<h2>נגישות פיזית</h2>"

4. [BLOCKING] register / inconsistency
   Quote: "WhatsApp" (SideRail, rail name and sr-only text)
   Problem: The rest of the site, including the accessibility page and FAQ, writes "וואטסאפ" (164 hits in src). The rail is the only place with Latin letters. The statement says "כפתורי הוואטסאפ", but no button is called that. It also reads badly in a Hebrew screen reader.
   Fix: `<span class="rail-name">וואטסאפ<span class="sr-only"> (נפתח בחלון חדש)</span></span>`

5. [MINOR] consistency
   Quote: menu label "ריווח שורות ואותיות" against the statement "להגדיל את הריווח בין שורות, מילים ואותיות"
   Problem: The CSS (a11y.css:39) does widen word spacing, so the statement is right and the label leaves words out.
   Fix: label "ריווח טקסט". This is also shorter as a button name.

6. [MINOR] term
   Quote: "באיזה מכשיר, דפדפן או טכנולוגיה מסייעת השתמשתם"
   Problem: "טכנולוגיה מסייעת" is unexplained. Also "כתבו" excludes people who call by phone.
   Fix: "כדי שנוכל לטפל בפנייה, ספרו באיזה עמוד הבעיה, מה ניסיתם לעשות ובאיזה מכשיר, דפדפן או טכנולוגיה מסייעת (למשל קורא מסך) השתמשתם."

7. [MINOR] translated
   Quote: "לתמונות שמוסרות מידע יש תיאור טקסט חלופי."
   Problem: "מוסרות מידע" is stiff for images.
   Fix: "לתמונות שמעבירות מידע יש טקסט חלופי, כלומר תיאור שקוראי מסך מקריאים."

8. [MINOR] second read
   Quote: "והרכיב שעליו עומדים מסומן במסגרת בולטת"
   Problem: "שעליו עומדים" is unclear.
   Fix: "והרכיב שהמקלדת נמצאת עליו מסומן במסגרת בולטת."

9. [MINOR] translated
   Quote: "כל עמוד בנוי בכותרות מסודרות"
   Problem: Wrong preposition.
   Fix: "כל עמוד בנוי מכותרות מסודרות, כך שקוראי מסך יכולים לדלג בין חלקי העמוד."

10. [MINOR] register
    Quote: "מי שהגדיר במכשיר שהוא מעדיף פחות תנועה, האתר מכבה עבורו את האנימציות."
    Problem: Two stacked "ש" clauses, and it switches to third person while the page addresses אתם.
    Fix: "אם הגדרתם במכשיר פחות תנועה, האתר מכבה את האנימציות."

11. [MINOR] rhythm / wording
    Quote: "אפשר להגדיל עד פי שניים. אפשר גם להגדיל עם הדפדפן"
    Problem: "אפשר" is repeated, and "עם הדפדפן" is loose.
    Fix: "אפשר להגדיל עד פי שניים. אפשר גם להשתמש בדפדפן: Ctrl ו־+ במחשב, או צביטה במסך בטלפון."

12. [MINOR] wording
    Quote: "בפסקה "דיווח על בעיית נגישות" בעמוד הזה"
    Problem: It is a section with a heading, not a paragraph.
    Fix: "הפרטים מופיעים בחלק "דיווח על בעיית נגישות" בעמוד הזה."

13. [MINOR] term
    Quote: "ונבדק מול הנחיות WCAG 2.2 ברמה AA של ארגון W3C"
    Problem: Acronyms with no plain-word gloss for a lay visitor.
    Fix: "ונבדק מול הנחיות הנגישות הבינלאומיות WCAG 2.2 ברמה AA."

14. [MINOR] voice
    Quote: "נשמח לדעת" and "אסנת תשמח לעזור לכם"
    Problem: The page alternates between "we" and "Osnat" in the third person. It is understandable, but a native editor would pick one.
    Fix: "אם נתקלתם שם בקושי, נשמח לעזור לכם להזמין בטלפון או בוואטסאפ."

15. [MINOR] house-rule note
    Quote: menu title "תפריט נגישות" against "סגירת תפריט הנגישות"
    Problem: Definite and indefinite forms are mixed.
    Fix: "<h2>תפריט הנגישות</h2>" or leave it. This is not important.

Approved without change:
- Menu toggle names, group headings, size buttons and aria-labels.
- "איפוס כל ההגדרות", "פעיל" / "כבוי", "גודל טקסט N%" and "כל ההגדרות אופסו".
- Rail names "יצירת קשר", "התקשרו", "נגישות" and the nav label "פעולות מהירות".
- FAQ question wording and the contact list.

Overall read: Plain, warm and well structured, with button names short and clear. The most damaging problems are the "שנמצא" slip in the key legal sentence (#1, #2), the ambiguous heading "במקום" (#3), and the "WhatsApp" Latin label that breaks the site's spelling (#4).
Totals: 4 blocking, 11 minor

## Not checked
- Facts (guardian 1): the skip-link wording "דילוג לתוכן הראשי" in Layout.astro, the claims about contrast, alt text and reflow, and whether the audit file a11y-r2.txt is finished.
- AI patterns (guardian 3).
- Visual layout and CSS: whether the long label "ניגודיות גבוהה (רקע כהה)" fits the tile, or whether bottom-bar names wrap.
- Page meta rendering and the FAQ component's schema output.
- The todo placeholder's content (an open client fact, not mine to judge). The site cannot launch with it visible.
