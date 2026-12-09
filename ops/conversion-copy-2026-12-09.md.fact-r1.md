GUARDIAN: fact-checker
VERDICT: APPROVED

Totals: 0 blocking, 1 minor
1. [MINOR] precision. Quote: "ואפנה אתכם למדריך המתאים או אענה בעצמי." Promises Osnat answers personally; not stated in client materials. Fix: ASK MICHAEL / CLIENT, or use "ואפנה אתכם למדריך המתאים." alone.

Checked: 2005 (Footer.astro, Layout.astro schema foundingDate 2005, Product.astro "מאז 2005", Home.astro "משנת 2005"); 7 topics and 35 guides (src/data/topics.json); 60 products (src/data/pages.json kind product; computed in solutions.astro, not hard-coded); WhatsApp mechanics (site.ts window.open wa.me, nothing posted); store links flpil.co.il (content.ts, Footer.astro).

## Own-work claims
- "משנת 2005": repo Footer.astro, Layout.astro, Product.astro @ 2733113 (working tree; Footer/Product modified, not diffed).
- 7 topics / 35 guides: repo src/data/topics.json @ 2733113.
- 60 products: repo src/data/pages.json @ 2733113.
- WhatsApp flow: repo site.ts, LetterToOsnat.astro (uncommitted, no hash); not checked live.
- Store: repo content.ts, Footer.astro @ 2733113.

## Not checked
- Running site not fetched; source files only.
- Uncommitted components have no commit hash; not deployed.
- Whether templates fill {N} and {k} of {n} from real data.
- Whether Osnat personally replies; whether 2005 is true in fact (client site taken as basis).
- Footer.astro / Product.astro uncommitted modifications not diffed.
