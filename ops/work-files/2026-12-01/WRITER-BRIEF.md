# Alosnat silo pages: writer brief (1.12.2026)

Site: alosnat.com, Hebrew, right to left. Osnat Shemesh Schur (אסנת שמש שור) is an independent distributor of
Forever Living Products in Israel. Her business organisation "נשרים עפים גבוה" was founded in 2005. The site does
not sell: every "buy" goes to the official Forever Israel store with her agent attribution, and questions go to her
on WhatsApp. Private client. Never mention BMF360, Tjabo, agencies, SEO, GSO, AI, "this page", or how it was made.

You write ONE silo: its pillar page and its 5 spoke pages, exactly the URLs below. Output is ONE JSON file.

## Inputs you must read first
- The plan (Michael's sitemap): `ops/work-files/2026-12-01/content-plan-dump.txt`. Tab "Silo Architecture Plan"
  has your silo's pillar and spokes (symptom, mapped products, GSO focus). Tab "Global Structure & E-E-A-T" lines
  10-17 define the spoke page structure. Tab "Symptom-to-Solution Silos" has extra notes from Osnat's side for some
  silos (Hebrew notes in it are hers: use them as topic hints, not as facts).
- Site facts, testimonials and product list: `ops/work-files/2026-12-01/site-reference.md`.
- Full product page text (usage directions, ingredients as the site states them): `src/data/pages.json`, field
  `text` of the product's `path`. Usage directions in your pages come ONLY from there or from an official Forever
  page you fetched. Never invent a dose, frequency or duration.
- The current (thin) version of your silo, for reference only: `src/data/topics.json`.

## Compliance lines (Israel; these win over the plan's wording)
1. Food supplements and drinks (aloe drinks, bee products, vitamins, Argi+, Freedom, Fiber, Clean 9...): never say
   or imply that a product treats, cures, heals, prevents or relieves a disease or medical condition. Words that
   are out: מרפא, ריפוי, מטפל ב..., מונע מחלה, אנטיביוטי, אנטי דלקתי, נוגד דלקת, מחזק את מערכת החיסון as a promise,
   "תוצאות מובטחות". Allowed: describe what the product contains, how it is used, where it fits in a daily routine,
   and general, sourced nutrition facts about an ingredient (e.g. "ויטמין C הוא ויטמין חיוני" with a source).
2. Cosmetics and topical products (Aloe First, gels, creams, soaps, toothgel, deodorant): cosmetic effects only
   (לחות, ניקוי, תחושת רעננות, הרגעת תחושת יובש/מתיחות של העור). Never "treats eczema/acne/burns/stitches/gingivitis".
3. Every symptom page says when to see a doctor, pharmacist, midwife or dentist, with concrete warning signs, and
   that a product does not replace medical care. Pregnancy, breastfeeding, children, chronic illness or regular
   medication: ask a doctor or pharmacist before starting any supplement.
4. No numbers, studies or statistics without a source you fetched that says exactly that. No "studies show" without
   the study. Prefer Israeli health sources (משרד הבריאות, כללית, מכבי, מאוחדת, לאומית, hospital sites, the Israeli
   dental/dermatology associations). Use an international scientific source (NIH/NCCIH, MedlinePlus, PubMed review)
   only where no Israeli source covers the point. 1-3 sources per page, each fetched by you; record the exact URL.
5. Testimonials: verbatim excerpts only, from `site-reference.md`, with the person's name as written there. Use ONLY
   these, and only on the page they fit:
   - שני לניאדו (Aloe First after an insect sting) - silo 1 or burns spoke, attached to Aloe First.
   - אלה מסלר (Clean 9, felt light and energetic) - silo 2 sluggish-metabolism, attached to Clean 9.
   - עופרה שליט (the deodorant) - silo 6 aluminum-free-odor-protection, attached to the deodorant.
   - Mentorship quotes (ניצן שמואלי, דבורה נוי, הגר מרקוס, ד"ר יעל צורגיל גונן - only her mentorship part, אסנת הראל,
     חגית גאהוזי, שרית רוזיליו - only the mentorship part) - silo 7 only.
   Never use the testimonials that describe a disease outcome (atopic dermatitis, candida, digestion problems,
   acne) anywhere: they are medical claims.
6. Silo 7 (business): no income figures, no "no risk", no "anyone can succeed", no passive-income promise. Say it is
   direct sales of Forever products, earnings depend on sales and effort and differ between people. Facts about the
   compensation plan only from the site's own pages or an official Forever Israel page you fetched; anything older
   than this year (e.g. "no joining fee", "30-48%") is marked in `needsOsnat`.
7. Facts about Osnat: only what `site-reference.md` says (independent Forever distributor, organisation founded
   2005, mentors a team). Do NOT state "10,000 people", years of experience as a count, certifications, media
   appearances or a physical address: those wait for her confirmation.

## Products: Tab 2 names mapped to pages on this site (link only these)
אלו פירסט /products/aloefirst-an-addition-to-your-first-aid-kit/ ·
קרם אלו פרופוליס /products/aloe-propolis-cream-nourishes-and-relieves-irritated-dry-and-cracked-skin/ ·
ג'ל אלוורה למריחה /products/natural-aloe-vera-gel-for-immediate-treatment-and-relaxation/ ·
אלו קולינג לושן /products/aloe-cooling-lotion-for-back-pain-tired-muscles-joint-relaxation/ ·
תחליב לחות /products/aloe-moisturizing-lotion/ · קרם אלו לושן /products/aloe-body-lotion-for-all-skin-types/ ·
שמן הזנה לעור הפנים ולגוף (Alpha-E Factor) /products/forever-alpha-e-factor/ ·
קרם לחידוש העור (R3 Factor) /products/forever-factor-r3/ · קרם לחות עמוק /products/sonya-aloe-deep-moisturinzing-cream/ ·
בי פולן /products/natures-super-food-bee-pollen-tablets/ · בי פרופוליס /products/bee-propolis-the-natural-antibiotics/ ·
מזון מלכות /products/forever-royal-jelly-relieves-tension-and-stress/ ·
משקה ג'ל אלוורה (אורגני, טבעי) /products/feel-alert-with-forever-natural-aloe-vera-drinking-gel/ ·
משקה ג'ל אלוורה ואפרסק /products/forever-aloe-peaches/ · משקה ג'ל אלוורה ומנגו /products/alovera-gel-mango/ ·
משקה ג'ל אלוורה וחמוציות /products/forever-cranberry-aloe-vera-gel-natural-antioxidants-in-one-drink/ ·
פוראוור דיילי /products/forever-daily/ · פוראוור קידס /products/forever-kids/ · עשב דגנים /products/fields-of-green-an-essential-supplement-to-a-healthy-diet/ ·
פייבר /products/forever-fiber/ · קלין 9 /products/lean-9-to-detoxify-the-body-without-starvation-and-fad-diets/ ·
פוראוור לין /products/forever-lean-decreases-the-absorption-of-calories-from-fats-and-carbohydrates/ ·
שפתון אלו ליפס /products/aloe-lips-soothes-dry-chapped-lips-all-year-round/ · מארז 12 שפתונים /products/aloe-lips-12-units-in-new-packaging/ ·
שמפו אלו חוחובה /products/dandruff-treatment-shampoo-organic-aloe-vera-and-jojoba-without-salts/ ·
קונדישינר אלו חוחובה /products/aloe-vera-and-jojoba-softening-hair-conditioner-from-forever/ ·
סבון אלוורה נוזלי /products/alo-liquid-soap/ · תחליב רחצה /products/aloe-body-wash/ · סבון אבוקדו /products/alo-avocado-pace-and-body-soap/ ·
אלו אקטיבטור /products/aloe-activator-forever-living/ · סרום להגברת לחות /products/forever-hydrating-serum/ ·
פילינג לפנים /products/smoothing-exfoliator/ · אלו סקראב /products/forever-aloe-scrub/ · קרם הגנה /products/best-sunscreen-for-face-and-body/ ·
פוראוור אבסורבנט סי /products/forever-absorbent-c/ · שום וקורנית /products/forever-garlic-thyme/ ·
פוראוור B12 פלוס /products/forever-b12-plus/ · סופר אומגה 3 /products/forever-artic-see/ · ארגי+ /products/argi/ ·
פוראוור קלציום /products/forever-calcium/ · פוראוור איי ויז'ן /products/forever-ivision/ ·
משקה אלוורה פרידום /products/forever-freedom-joint-supplement/ · פוראוור מוב /products/forever-move-for-muscle-and-joint-inflammation/ ·
ג'ל אלוורה עם MSM /products/aloe-msm-relieves-pain-and-inflammation/ · פוראוור ברייט /products/forever-bright-toothgel/ ·
דאודורנט אלו אוור שילד /products/aloe-ever-sheild-deodorant/ · אפטר שייב /products/gentelmans-pride-aftershave/

NOT on the site (do not name them on pages; list them in `missingProducts`): חלב צמחי, פיט 15, the Logic line,
תחליב פנים ויטמין C, בקוציול, forever basic, all מארזים / bundles, Start Your Journey Pak, Active Pro-B, Maca.

## Voice and language
- Natural Israeli Hebrew written by a senior native editor, not translated. Plain words (7th-grade level); explain any
  medical term in the same sentence. Plain hyphen (-), never a long dash. Hebrew gershayim ״ and geresh ׳ inside
  text (they also keep the JSON valid). No exclamation marks, no punchline contrasts ("זה לא X, זה Y"), no triads
  for rhythm, no "בעולם של היום", no closing slogans.
- Address: silo 1 (postpartum) speaks to the woman in feminine singular (את). Every other silo uses plural (אתם/לכם).
- Osnat appears in third person (אסנת), as the person you can ask on WhatsApp. She is the guide, not a doctor.
- Every sentence must carry information a reader on this exact page needs. No sentence any competitor could paste.

## Structure

### Spoke (each of the 5)
- `slug` exactly as in Tab 2 (the last path segment).
- `title`: the H1, a question or clear statement that leads with the search term (max 70 characters).
- `metaTitle`: max 60 characters, ends with " | אלוסנת".
- `answer`: the meta description and the lead under the H1, 120-155 characters, a direct answer.
- `bluf`: 2-3 bullets (each one sentence): what is going on, what usually helps, where Forever fits (cosmetic or
  routine wording only), when to see a professional.
- `sections`: symptom education, 3-4 items `[heading, paragraph]`, 300-500 words together: what causes it in
  plain words, what the reader can do day to day, the warning signs.
- `protocol`: `{ "intro": "...", "steps": [[title, text], ...] }`, 3-5 steps: how to fit the mapped products into
  a daily routine, using only the usage wording on the product page. Intro says this is the product's suggested
  use, that Osnat helps match it on WhatsApp, and (for supplements) to check with a doctor or pharmacist first in
  the cases in rule 3.
- `ingredients`: 2-4 items `[name, text]`: the main ingredient of each primary product, what it is and why it is in
  the routine, sourced or stated as the manufacturer's description ("לפי היצרן").
- `products`: `{ "primary": [path...], "secondary": [path...] }` from the map above, following Tab 2's primary and
  secondary columns. 1-3 primary, 0-3 secondary.
- `questions`: 3-5 `[question, answer]` real questions a reader of THIS page asks, each answered in 1-3 sentences,
  and specific to a paragraph of this page.
- `review`: only where rule 5 allows: `{ "name": "...", "text": "verbatim excerpt", "source": "/recommendations-/...",
  "product": "/products/..." }`. Otherwise omit.
- `sources`: `[{ "name": "...", "url": "..." }]`, 1-3, each fetched.

### Pillar
- `slug`, `title` (H1, max 60), `metaTitle` (max 60, ends " | אלוסנת"), `description` (120-155 characters),
- `bluf`: 3 bullets.
- `sections`: 5-7 `[heading, paragraph]`, 700-1000 words together: the topic as the plan's "Pillar Content" line
  describes it, with one section that walks through the 5 spokes as a map (which symptom, which page). Paragraphs
  may be up to ~120 words.
- `questions`: 4-6 `[question, answer]` for the pillar itself.
- `sources`: 1-3.

## Output
Write exactly one file: `ops/work-files/2026-12-01/silo-<N>.json`:
```json
{
  "silo": N,
  "pillar": { ... },
  "spokes": [ { ... }, ... 5 ],
  "missingProducts": ["Tab 2 names that have no page"],
  "needsOsnat": ["each claim or step you could not confirm and want Osnat to confirm, with the page slug"]
}
```
The file must be valid JSON (double quotes around keys and strings; inside Hebrew text use ״ not "). Before you
finish, re-read your file top to bottom once as an editor and fix what you find.

Finished means: 1 pillar + 5 spokes, every field present, word counts met, every product path from the map,
every source fetched, nothing in the compliance lines broken. Reply in at most 3 lines: file path, total words,
anything you could not do.
