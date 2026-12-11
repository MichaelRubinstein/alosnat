GUARDIAN: fact-checker (round 4)
VERDICT: REJECTED

The only blocker left is the premises placeholder (#2). Everything else is fixed.

1. [FIXED] Keyboard line scoped.
2. [BLOCKING, open] Premises placeholder (accessibility.astro line 75). ASK MICHAEL / CLIENT: "Does Osnat have a place that receives the public?" If no, use the prepared sentence. If yes, we need the address and the arrangements.
3. [FIXED] The menu says "ייתכן שרק".
4. [FIXED] "(22 עמודים מייצגים)" covers all 12 templates that render (mapping verified). The Testimonials index renders nowhere: /recommendations-/ redirects to About. Only 2 of the 14 single-testimonial URLs render.
5. [MINOR] REPORT.md lists "testimonials" among the templates, but /recommendations-/ is a redirect to About.

Confirmed: the Gentleman's Pride "ללא אלכוהול" is backed by the page itself (pages.json 3212-3213).

## Own-work claims
All are sourced to the repo working tree (a11y.mjs, audit-r5.txt, PageContent.astro, pages.json, redirects.json, [...slug].astro, dist). No commit hash. The keyboard check is scripted Tab, plus the manual checks in REPORT.md section 4.

## Not checked
- I did not re-run the audit.
- a11y-r5.json and the rows of proportions-r5.txt.
- ~170 unaudited pages.
- Screen readers, cross-browser, Vimeo captions.
- The legal basis.
- The live site (not published).
