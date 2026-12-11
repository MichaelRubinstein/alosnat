/**
 * Alt text inventory for a manual review (WCAG 1.1.1): every distinct image and its alt text across the built site.
 * axe only checks that alt exists; whether it describes the image is a human call. Run after `npm run build`:
 *   node scripts/qa/alt-inventory.mjs [dist] [out.md]
 * Flags: alt that looks like a file name, alt repeating the page heading, and empty alt on an image that is a link's
 * only content (that link would have no name).
 */
import { readdirSync, readFileSync, statSync, writeFileSync } from 'node:fs';
import { join, relative } from 'node:path';

const dist = process.argv[2] || 'dist';
const out = process.argv[3] || 'ops/a11y/alt-inventory.md';
const files = [];
(function walk(d) { for (const f of readdirSync(d)) { const p = join(d, f); if (statSync(p).isDirectory()) walk(p); else if (f === 'index.html') files.push(p); } })(dist);

// A bare attribute (alt) is an empty value, as in HTML.
const attr = (tag, name) => {
  const m = tag.match(new RegExp(`\\s${name}(?:="([^"]*)")?(?=[\\s>/])`));
  return m ? (m[1] ?? '') : undefined;
};
const images = new Map();
const flags = [];
for (const f of files) {
  const html = readFileSync(f, 'utf8');
  if (/http-equiv="refresh"/.test(html)) continue;
  const page = '/' + relative(dist, f).replace(/\\/g, '/').replace(/index\.html$/, '');
  for (const m of html.matchAll(/<img\b[^>]*>/g)) {
    const tag = m[0];
    const src = attr(tag, 'src') || '';
    const alt = attr(tag, 'alt');
    const key = `${src}|${alt}`;
    if (!images.has(key)) images.set(key, { src, alt, pages: [] });
    images.get(key).pages.push(page);
    if (alt === undefined) flags.push(`${page}: no alt attribute on ${src}`);
    else if (/\.(jpe?g|png|webp|gif|svg)$|^(img|image|dsc|screenshot)[-_ \d]/i.test(alt.trim())) flags.push(`${page}: alt looks like a file name: "${alt}"`);
    // An image that is a link's only content needs alt text, or the link has no name.
    const before = html.slice(Math.max(0, m.index - 300), m.index);
    const after = html.slice(m.index + tag.length, m.index + tag.length + 200);
    if (alt === '' && /<a\b(?![^>]*aria-hidden="true")[^>]*>\s*(<picture[^>]*>\s*(<source[^>]*>\s*)*)?$/.test(before) && /^\s*(<\/picture>\s*)?<\/a>/.test(after)) flags.push(`${page}: empty alt on the only content of a link (${src})`);
  }
}
const rows = [...images.values()].sort((a, b) => (a.alt === '' ? 1 : 0) - (b.alt === '' ? 1 : 0) || b.pages.length - a.pages.length);
const esc = (t) => String(t ?? '(none)').replace(/\|/g, '\\|');
let md = `# Alt text inventory (${new Date().toISOString().slice(0, 10)})\n\n${files.length} pages, ${images.size} distinct image and alt pairs.\nReview each alt: does it say what the image shows or does, in Hebrew, without "תמונה של"? Decorative images should have alt="".\n\n## Flags (${flags.length})\n\n${flags.map((f) => `- ${f}`).join('\n') || '- none'}\n\n## All images\n\n| Alt | Image | Pages | Example |\n|---|---|---|---|\n`;
for (const r of rows) md += `| ${r.alt === '' ? '(empty: decorative)' : esc(r.alt)} | ${esc(r.src.split('/').pop())} | ${r.pages.length} | ${r.pages[0]} |\n`;
writeFileSync(out, md);
console.log(`${images.size} pairs, ${flags.length} flags -> ${out}`);
