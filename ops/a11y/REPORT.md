# Alosnat accessibility project: compliance report

Date: 9.12.2026. Site: alosnat.com (Astro, Hebrew RTL), tested locally on the production build (`npm run build`, served on localhost:4400). Nothing here is deployed yet: no commit, no push.

Not legal advice. Legal basis: `ops/work-files/2026-12-09/a11y-legal-research.md` (secondary sources; several gov.il pages refused automated reads).

## 1. What the law asks, and where the site stands

| Requirement | Source | Status |
|---|---|---|
| Site conforms to ת"י 5568 part 1 at level AA (reg. 35א(א)) | research V2, V3, V13 | Built and tested against WCAG 2.2 AA, which includes every 2.0 and 2.1 AA criterion (research H2). Automated audit results in section 3; manual checks in section 4. |
| Accessibility statement in a prominent place (reg. 35ה): the adjustments made, contact details for reporting a problem | V7 | Rewritten: `/accessibility/` (`src/pages/accessibility.astro`). Linked from the footer of every page and from the accessibility menu. One client fact still missing (section 6). |
| Accessibility coordinator | V8 | Not required: fewer than 25 employees. The statement gives Osnat's phone, WhatsApp and email instead. |
| Captions for pre-recorded video (reg. 35ד) | V9, V10, D5 | The product videos are Forever's, embedded from Vimeo: third-party content (reg. 35ב). Named as such in the statement. Each frame now has a descriptive title. |
| PDF documents (ת"י 5568 part 2) | V11 | The site links no PDF documents (checked: `grep .pdf` in the page data finds none). |
| Breach clock: 60 days to fix after notice (reg. 35א(ד)) | V12 | Process note for the client in section 6. |
| Exemption | V4, H1 | Open question: if Osnat is an עוסק פטור, or average turnover is at most about 100,000 to 120,000 ILS, the law exempts her. Being exempt doesn't stop us publishing an accessible site and a statement. |

What we did not do, on purpose: no third-party accessibility overlay (research D2: no official source says one protects), and the statement claims no full compliance (D8).

## 2. What was built

**Side rail** (`src/components/SideRail.astro`), the house pattern from OOS, Tahun and Skyward:
- Desktop with a mouse, from 1024px: icons against the left edge (contact form, WhatsApp, accessibility). Each name shows on hover and on keyboard focus, stays while the pointer is on it, and Escape hides it (WCAG 1.4.13).
- Phones, tablets and touch screens: a bar of four 44px+ cells across the bottom (contact form, WhatsApp, call, accessibility). The call cell exists on touch devices only (house rule).
- The visible name is the accessible name (2.5.3). The old floating contact pill, whose screen-reader names didn't match its visible labels, is gone.
- `scroll-padding-bottom` keeps keyboard focus above the bar (2.4.11).

**Accessibility menu** (`src/components/A11yMenu.astro`, `src/styles/a11y.css`), our own code, not a plugin, part of every page:
- Text size 100% to 200% in 20% steps (1.4.4, technique G178). Every absolute font size multiplies `--a11y-text` (`scripts/postcss-proportional.mjs`).
- Text spacing (the 1.4.12 values), readable font, high contrast on dark and on light (a palette swap, so photos stay photos), grayscale, link highlight, strong keyboard focus, large cursor, reading guide, stop animations, reset.
- Links to the statement and to its report section.
- A native `<dialog>`: focus moves into it, stays in it, Escape closes it, focus returns to the button that opened it. Toggles report their state (`aria-pressed`) and changes are announced (`role=status`).
- Settings are applied before the first paint (inline script in `Layout.astro`) and stored in localStorage only.
- The menu's own colours and size are fixed, so no setting can make it unreadable.

**Fixes found by the audit** (each one rechecked in the next round):
- Yellow buttons inherited their text colour from the surrounding section (white or brown on yellow, 1.59:1 and 4.44:1). They now always use dark text.
- Gold step numbers on topic pages: #a9780d on cream failed 4.5:1; now #70540d.
- Buttons could not wrap (`flex-shrink:0`), so at 200% text they pushed the page sideways. `max-width:100%` lets them wrap only when needed.
- Openings are exactly one screen tall (Michael's proportions rule). With the menu's bigger text or text spacing on, they grow to fit (`a11y.css`). The shop openings (`.commerce-hero`), the only ones that cut off text spaced out by a browser tool in round 2, use a minimum height instead: still one screen at normal text (proportions QA, section 3). Making every opening a minimum height was tried and reverted: it broke the fold on the home page and on product pages.
- Home-page topic tiles at 200% on phones: one column, and the round arrow grows with its text.
- Long words (domains, addresses) break instead of pushing the page sideways.
- Product gallery button: its spoken name now contains the image's alt text (2.5.3).
- An empty link (`<a href="/join#team"><figure></figure></a>`) on the business page, left over from WordPress, removed.
- The 404 page was a design export of fixed-position boxes (contrast, target size, clipped text, an empty link). Rebuilt in flow with the same message and destinations.
- The phone menu now closes with Escape and returns focus to its button.
- The home H1 read as one word to screen readers ("שלפוראוור") because of a `<br>` without a space.
- Video frames all had the title "vimeo נגן וידאו"; each now says "סרטון: <page title>".
- 33 empty headings (H3/H4 with no text, left over from WordPress) removed from 13 pages; screen readers announced them as blank headings.
- 23 headings that skipped a level (H5 straight after H3) re-levelled on 20 pages, so the heading outline has no gaps (1.3.1). Text unchanged.
- Articles shown with a stock photo used the alt text of a different image; that photo is now decorative (`alt=""`).
- Alt text: see section 5.

## 3. Automated audit

Script: `scripts/qa/a11y.mjs` (Playwright + axe-core 4.x). 22 pages covering every template (home, topic hub, guide, blog index, article, catalog, product, category, about, contact, signup, business, product list, single testimonial (/recommendations-/ itself redirects to the about page, so its row re-tests that template), thank-you, 404, statement, privacy, terms). For every page:

| Check | What | WCAG |
|---|---|---|
| axe | tags wcag2a, wcag2aa, wcag21a, wcag21aa, wcag22aa at 390×844, 1024×768, 1440×900 | all automatable A/AA |
| dialogs | axe inside the open contact drawer and the open accessibility menu | 4.1.2, 1.4.3 |
| contrast | colour contrast with the menu's dark and light high-contrast modes on | 1.4.3 |
| keyboard | Tab from the top at 390 and 1440: skip link first, every stop visible, never hidden under the header or bar, no trap | 2.1.1, 2.1.2, 2.4.3, 2.4.7, 2.4.11 |
| reflow | 320px wide, no sideways scroll | 1.4.10 |
| text200 | menu text size 200% at 390 and 1440: no sideways scroll, no text cut off | 1.4.4 |
| spacing | the 1.4.12 values injected at 320 and 1440: no text cut off | 1.4.12 |
| headings | one H1, no skipped level, no empty heading | 1.3.1, 2.4.6 |

Rounds:
- r1 (dev server): stopped after 6 pages when the dev server reloaded mid-run. Since then every round runs on the production build.
- r2: 28 issues on 20 pages, all fixed (section 2).
- r3: stopped at 18 of 20 pages, once it had shown what was left: H5 straight after H3 on the home page, 10 empty headings on one article, two focus stops on the phone product page hidden behind the purchase bar. All fixed (section 2; the purchase bar now reserves scroll space so focused items stop above it).
- r4 (build of 9.12.2026): **0 issues on 20 pages** (`ops/a11y/audit-r4.txt`). The rebuilt 404 page was re-checked alone after its last spacing change: 0 issues.
- r5 (final, build of 9.12.2026 after the alt-text and wording fixes): **0 issues on 22 pages** (`ops/a11y/audit-r5.txt`). Two pages added after the fact checker found the single-testimonial template untested: `/recommendations-/אתי-פרידלנדר/` (one of only 2 testimonial URLs that render a testimonial; the other 12 redirect to guides) and the guide `/build-a-wellness-business-from-home/join-osnats-team/`. Adding them found one real problem: that guide's portrait photo stretched the opening past the screen, pushing the text and the author link below the fold, under the next section. Fixed in `ReadingOpening.astro` (the opening has one full-height row; the photo is cropped to it).

Proportions QA (`scripts/qa/proportions.mjs`, 17 pages × 11 sizes from 360×640 to 2560×1440): **all pages OK**, re-run on the final build: 0 failing rows (`ops/a11y/proportions-r5.txt`; earlier run `proportions-r4.txt`; the 404 re-run alone after its fix, 0 failing rows). Two QA bugs fixed on the way: it looked for the old floating bar (`.floating-contact`), so every phone size reported the bottom bar as overflow, and it did not know the new 404 section.

## 4. Manual checks

Done (local build):
- Keyboard: Enter opens the menu, Tab moves through it, Enter on "+" took text to 120%, Escape closed it, focus returned to the opener. Same for the contact drawer and search (code: native dialog, `opener.focus()` on close). The phone menu closes with Escape.
- Rail names on hover and focus; Escape hides them.
- Phone bar: four cells of 90×56px at 375px wide; the menu opens above the bar.
- 200% text: H1 87.84px to 175.68px, body text 23px to 46px, no sideways scroll.

Not done, and why:
- **Screen reader (NVDA, VoiceOver, TalkBack):** none is installed on this machine. The structure a screen reader relies on (names, roles, states, headings, landmarks, alt, live regions) is covered by axe and the checks above, but spoken output was not heard. Recommended before launch: 20 minutes with NVDA (free) on home, a product page, the contact drawer and the menu.
- **Browser zoom at 200% and 400%:** covered by the 320px reflow check (400% of 1280 = 320). Caveat: the site's proportional sizing (`--px`) scales with the window width, so desktop browser zoom between 110% and 125% enlarges the layout less than a normal site does. From 150% the breakpoints take over and text grows. The menu's text control (100% to 200%) is the guaranteed route for 1.4.4.
- **Captions:** Vimeo refused automated reads, so whether Forever's videos carry Hebrew captions is unknown. The statement makes no claim either way.
- **Cross-browser:** tested in Chrome only. `scripts/qa/a11y-browsers.mjs` (axe, the menu by keyboard, 200% text, on 4 key pages in Firefox and WebKit, the engine of Safari) is ready but not run. The Firefox and WebKit builds on this machine are older than the project's Playwright, and updating them means downloading them (`npx playwright install firefox webkit`, roughly 150 MB from Playwright's servers). Waiting for Michael's OK to download.

## 5. Alt text

`scripts/qa/alt-inventory.mjs` lists every image and its alt in the build (`ops/a11y/alt-inventory.md`): 307 image/alt pairs on 192 pages, 197 of them decorative (empty alt, correct), 0 missing alt, 0 linked images without a name.
The 110 alts with text came from WordPress, and many were keyword strings rather than descriptions ("פוראוור ישראל, forever living products" on different photos), had typos ("םוראוור", "קרם עניים") or began "תמונה של". An agent opened every image and proposed an alt (`ops/a11y/alt-proposals.json`); I reviewed the list.
- Applied to the page data: 95 alts, in 105 places (85 rewritten, 10 made decorative, such as team photos whose name is already the caption, and atmospheric slider images).
- Kept: 3 that were already accurate.
- Not applied, in template files another session is editing today (Osnat's photos on the home, about and contact pages, and the header and footer logos, which sit in links that already have names): 8 template images (home photo, about photos 1 and 2, contact portrait, author avatars, logos). Their current alt "אסנת שמש שור" is accurate, if short.
- Needs Osnat: 2 team photos on `/the-business-opportunity/` with no name. Their visible caption is the leftover "פוראוור ישראל, forever living products". They need the person's name (section 6).
- Worth a look: the Alpha-E Factor page shows a bottle labelled "Replenishing Skin Oil", and the gift-boxes page shows a strip of certification logos instead of a product photo. These may be correct (renamed product), or a wrong image from WordPress.

## 6. Needs Michael or Osnat before launch

1. **Premises** (blocks launch: the statement shows a yellow placeholder): does Osnat have a place that receives the public (shop, office, pickup point)? If not, the placeholder becomes "אין לנו מקום שמקבל קהל. השירות ניתן בטלפון, בוואטסאפ ובמייל, והרכישה נעשית באתר החנות של פוראוור ישראל".
2. **Exemption** (doesn't block): is she an עוסק פטור, or is her average annual turnover under about 100,000 to 120,000 ILS? If yes she is legally exempt; the site stays as built.
3. **Two team members' names** for the photos on `/the-business-opportunity/` (their captions currently read "פוראוור ישראל, forever living products").
4. **Her part of the process:** a report about accessibility gets fixed within 60 days (reg. 35א(ד)). She should know to forward any such message to you.

## 7. Raised, outside accessibility

- Security headers: the site sends 3 (`X-Content-Type-Options`, `Referrer-Policy`, `X-Frame-Options`). Missing: `Strict-Transport-Security`, `Content-Security-Policy`, `Permissions-Policy`. House rule says every build includes security headers. Separate change; it affects hosting config.
- Another session changed `CallToAction.astro`, `Category.astro`, `commerce.css` and added two photos in `public/design/` at 17:10 to 17:12 today. Not part of this work; they keep their alt text.
