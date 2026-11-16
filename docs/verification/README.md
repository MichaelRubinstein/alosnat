# Validation — 16 November 2026

- Astro check and `npm run verify` re-run after the editorial articles, topic hubs and guides were added.
- Static build: 298 HTML outputs, including 207 template-rendered content pages (114 imported minus 13 retired testimonials, plus 105 editorial articles under `/Blog/`) and 43 topic pages (7 hubs, 35 guides, `/solutions/`).
- Build verification: 219 template assignments, 636 substantial narrative blocks, 240 local assets and all 43 topic pages checked (route, sitemap entry, hub-to-guide links, FAQPage JSON-LD on guides with questions). No errors or warnings. Report: `build.json`.
- `npm run verify:http` now requests the editorial articles and topic pages as well as the imported routes: 252 requests against the local preview on port 4321, 0 failures. Report: `http.json`.
- The 2 November entry below is kept for history.

## Validation — 2 November 2026

- Astro check: zero errors, warnings or hints.
- Static build: 149 HTML outputs, including 114 content pages, 19 public alias fallbacks, 12 reference layouts, the reference gallery, the viewport review utility, the thank-you page and the custom 404.
- Coverage: all 110 captured sitemap URLs have content routes; four additional public pages are also retained.
- Build verification: 114 explicit template assignments, 429 substantial narrative blocks and 222 referenced local assets checked. No missing internal destinations or asset files were reported.
- Shared header: consistent on every rendered page.
- HTTP verification: 116 successful requests for the content routes, gallery and thank-you page.
- Browser interaction checks: mobile menu expansion, product image zoom, gallery thumbnail switching and site search results.
- Browser layout review: desktop homepage and product, plus mobile previews of Home, Product, About, Contact, Signup, Blog, Article, Category, Information and Notfound. Representative mobile measurements showed equal viewport and content widths after the overflow correction.

The structured build, coverage and HTTP reports are alongside this file. `product-desktop.png` records the final product hero preview.

The server remains available at localhost:4321 for review. The site has not been published. Contact forms prepare a WhatsApp message for the visitor to send. Some existing Vimeo videos restrict playback on localhost; their original embeds are retained with direct viewing links, and production-domain playback remains controlled by the video owner.
