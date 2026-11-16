# Alosnat — Astro

A static Astro website for Osnat Shemesh Schur. Hebrew content uses right-to-left layouts, locally hosted Assistant and Secular One fonts, and local media assets.

## Local development

Requires Node.js 22.12 or newer.

```powershell
npm install
npm run dev
```

Open [localhost:4321](http://localhost:4321/).

```powershell
npm run check
npm run build
npm run verify
npm run verify:http
npm run preview
```

The static production output is `dist/`. The app has no server-side checkout, account database or email delivery service.

## Templates

`src/components/Header.astro` is the single shared header for every page. `Footer.astro` supplies the shared footer. Production layouts are separate files in `src/templates/`, selected by each content record's explicit `template` field. `src/data/page-templates.json` and `docs/page-template-map.md` list every assignment.

The reference structures from all eleven PDF pages are in `src/templates/reference/`, including the two layouts on page seven. The PDF's layout values are expressed as regular CSS in `src/styles/reference.css`. Review these at `/design-templates/`. Production copies adapt the reference structures to real content, responsive viewports and working controls. The individual product page is an additional researched design; its rationale and primary sources are in `docs/product-page-research.md`.

`src/data/pages.json` contains the 114 pages imported from the WordPress site, including 60 products; 13 imported testimonial pages are retired into topic guides through `src/data/redirects.json`. `src/data/editorial-articles.json` adds 105 short articles under `/Blog/` (built by `src/lib/editorial-pages.mjs`), and `src/data/topics.json` adds 7 topic hubs with 35 guides plus the `/solutions/` index. The build produces 207 template-rendered content pages, 43 topic pages and 298 HTML files in total. Public spelling, case and path hierarchy are preserved. The clean public aliases in `src/data/redirects.json` have static redirect fallbacks; hosts supporting `_redirects` also receive HTTP 301 rules. The thank-you page and reference gallery are marked noindex and excluded from the public content sitemaps.

## Content and interactions

Original narrative, product usage information, testimonials and media are retained. Historical prices and shipping copy are replaced with links to the seller's current conditions. Purchases, current availability, prices and preferred customer registration use the official Forever Israel site with the existing agent attribution.

The contact form validates the visitor's details and opens a prepared WhatsApp message. The visitor reviews and sends it in WhatsApp. It does not claim that an email or message has already been delivered. Email links open the visitor's email app. Some original videos restrict playback by domain; the video owner must allow the production domain where necessary.

The product layout includes native image zoom, image thumbnails when additional authentic images exist, purchase and policy links, a contents index, personal consultation and related products. It does not generate ratings, inventory or certification claims.

`npm run verify` checks content routes, the topic hubs, guides and `/solutions/` (route, sitemap, hub-to-guide links and FAQPage data), template assignments, shared-header consistency, substantial narrative blocks, metadata, internal destinations and local assets. Its report is saved to `docs/verification/build.json`. Source capture and intermediate design inspection files are kept outside this application directory.
