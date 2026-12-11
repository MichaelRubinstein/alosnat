# Brief: Hebrew accessibility copy for alosnat.com (9.12.2026)

**Client:** Osnat Shemesh Schur (אסנת שמש שור), an independent Forever Living distributor in Israel. One-person business. Site: alosnat.com, Hebrew, RTL, informational (guides on aloe vera products, product pages linking to the official Forever Israel store, contact by phone, WhatsApp and email). No CLIENT.md exists for this client; the facts below are the facts file.

**Michael's request:** a side rail like his other sites (contact form, WhatsApp, call on phones, accessibility), and a complete accessibility project so the client cannot get into legal trouble. Israeli law: accessibility regulations 2013, reg. 35, standard ת"י 5568 at level AA.

**Text to review (final files, the Hebrew strings inside them):**
1. `src/pages/accessibility.astro`: the accessibility statement page, with its FAQ (4 questions). Replaces an old WordPress statement that credited an outside company ("Vee") and JAWS/NVDA tests the new site never had.
2. `src/components/A11yMenu.astro`: labels of the accessibility menu (title, intro line, group headings, 10 toggle names, size buttons, reset, links, status messages in the script: "פעיל", "כבוי", "גודל טקסט N%", "כל ההגדרות אופסו").
3. `src/components/SideRail.astro`: the rail's visible names and its nav label ("פעולות מהירות", "יצירת קשר", "WhatsApp", "התקשרו", "נגישות", "(נפתח בחלון חדש)").

Ignore code, CSS and comments; review only the Hebrew a visitor sees or hears.

**Audience:** visitors of all ages, including people using screen readers, magnification or keyboard only. Plain, warm, direct Hebrew; second person plural (אתם) as on the rest of the site.

**Facts and sources:**
- Contact: phone 054-670-7001 (`tel:+972546707001`), WhatsApp wa.me/972546707001, email aloeosnat@gmail.com. Source: `src/components/Footer.astro`, `src/templates/Contact.astro` (repo).
- Legal research (what the statement may and may not say): `ops/work-files/2026-12-09/a11y-legal-research.md`. Do not claim full compliance (its D8). The manufacturer videos are third-party content (V9, D5). No coordinator duty for a one-person business (V8), but a contact route is required (V7).
- What the site does (own-work claims; check them in the repo):
  - skip link, first Tab: `src/layouts/Layout.astro` (class skip-link)
  - dialogs close with Escape and return focus: contact drawer and search in `src/scripts/site.ts` (native `<dialog>` showModal, `close` listeners calling `opener.focus()`); the accessibility menu in `src/components/A11yMenu.astro`
  - reduced motion: `src/styles/global.css` (prefers-reduced-motion rule) and the menu's "עצירת אנימציות"
  - text up to 200%: `scripts/postcss-proportional.mjs` (--a11y-text) and the menu's TEXT array 1 to 2
  - form labels and required fields: `src/components/ContactForm.astro` (labels wrap inputs, `required`), validation by `form.reportValidity()` in `src/scripts/site.ts`
  - the menu settings are stored in localStorage only (`A11yMenu.astro`, STORE), nothing sent
  - product videos are Vimeo embeds of Forever's videos: `src/data/pages.json` (player.vimeo.com)
  - purchases happen on Forever Israel's store, an outside site: product pages' purchase links in `src/data/pages.json` (purchaseUrl)
  - contrast, alt text and reflow claims are backed by the automated audit `scripts/qa/a11y.mjs`; its latest output is `ops/work-files/2026-12-09/a11y-r2.txt` (running now; may not be complete when you read it; say so if so)
- The marked `<mark class="todo">` paragraph (premises) is a deliberate placeholder for a client fact we don't have yet. Don't rewrite it; do flag if its wording is wrong.
- Dates: the site was rebuilt and audited in December 2026; statement date 9 December 2026.
