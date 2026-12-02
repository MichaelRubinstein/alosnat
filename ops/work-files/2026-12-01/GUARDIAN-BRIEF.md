# Guardian brief: Alosnat silo pages (1.12.2026)

What you review: one silo of alosnat.com (a pillar page and 5 spoke pages), as the visible page text in page order:
`ops/work-files/2026-12-01/silo-N.md`. The source of truth is `silo-N.json` in the same folder (same text). The
section "Writer notes" at the end is not on the page: don't review it as page copy, but use it.

- Client: Osnat Shemesh Schur (אסנת שמש שור), an independent Forever Living Products distributor in Israel; her
  organisation "נשרים עפים גבוה" was founded in 2005. Private client. The site sends buyers to the official Forever
  Israel store and questions to her WhatsApp; it does not sell or deliver anything itself.
- Audience: Israeli Hebrew readers, plain-language level. Silo 1 addresses a woman in feminine singular; the other
  silos use plural.
- The writer's full brief, including the Israeli compliance lines for food supplements, cosmetics, health content
  and direct-sales income claims: `ops/work-files/2026-12-01/WRITER-BRIEF.md`. Hold the text to those lines.
- Client facts, the only testimonials that may be used (verbatim), Osnat's About text and the product list:
  `ops/work-files/2026-12-01/site-reference.md`. Product usage wording must match the product's page text in
  `src/data/pages.json` (field `text`, matched by `path`).
- Governing skill: `bmf-site-build` (C:\Users\ADMIN\.claude\skills\bmf-site-build\SKILL.md) with its
  content-standards reference. House formats that are not issues: the "בקצרה:" label, the numbered routine steps,
  the fixed note under each article, the FAQ on every page.
- Michael's sitemap and the structure every spoke must follow: `ops/work-files/2026-12-01/content-plan-dump.txt`
  (Tab "Global Structure & E-E-A-T" lines 10-17; Tab "Silo Architecture Plan").

Return APPROVED or REJECTED, then every issue as: page slug, the exact sentence, BLOCKING or MINOR, the reason,
and the replacement text. Write your full report to `ops/work-files/2026-12-01/review-silo-N-<your role>.md`
(role: fact, native, slop) and reply in at most 5 lines: verdict, number of BLOCKING and MINOR issues, report path.
