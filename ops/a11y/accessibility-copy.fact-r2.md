GUARDIAN: fact-checker (round 2)
VERDICT: REJECTED

Of the 12 round-1 issues, all 12 are fixed (blocking #1-#7, minor #8-#12). This round has 2 blocking issues and 1 minor.

1. [BLOCKING] Coverage is overstated.
   - "אפשר לגלוש בכל האתר עם המקלדת בלבד." The keyboard walk ran on 20 representative pages, not all of the site's ~192 pages.
   - The reflow and heading claims have the same problem, more mildly.
   - Fix: "אפשר לגלוש באתר עם המקלדת בלבד.", and state the scope once in "רמת הנגישות": "הבדיקה כיסתה את כל סוגי העמודים באתר (20 עמודים מייצגים), ולא כל עמוד בנפרד."
2. [BLOCKING] The placeholder would ship. The mark.todo paragraph under "נגישות פיזית" is a visible note to the team. Ask Michael or the client whether Osnat has premises that receive the public. The verdict stays REJECTED until it is replaced, or until Michael accepts that the file is not final.
3. [MINOR] Precision. The menu intro says "(בגלישה פרטית, רק עד סוף הביקור)" as a certainty; the FAQ says "ייתכן". Use "ייתכן שרק" in the menu too.

Also noted: REPORT.md section 3 still read "RESULT PENDING" when I read it (internal draft).

Claims checked: ~34 (22 about our own work). Every claim about our own work is sourced to repo files (audit-r4.txt, REPORT.md, alt-inventory.md, A11yMenu.astro, SideRail.astro, pages.json). No commit hashes were given.

## Not checked
- I did not re-run the audit.
- I did not open a11y-r4.json.
- ~170 unaudited pages.
- Screen readers; cross-browser; Vimeo captions.
- The legal research was not re-verified.
- Language and slop (left to the other guardians).
- Commit hashes.
