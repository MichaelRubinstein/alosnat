// Checks silo-N.json files against the writer brief, writes a readable silo-N.md for the guardians,
// and (with --merge) writes the pillar and spokes into src/data/topics.json.
// Usage: node ops/work-files/2026-12-01/merge-silos.mjs [N ...] [--merge]
import fs from 'node:fs';
import path from 'node:path';

const root = path.resolve(import.meta.dirname, '../../..');
const dir = import.meta.dirname;
const pages = JSON.parse(fs.readFileSync(path.join(root, 'src/data/pages.json'), 'utf8'));
const topicsPath = path.join(root, 'src/data/topics.json');
const topics = JSON.parse(fs.readFileSync(topicsPath, 'utf8'));
const productPaths = new Set(pages.filter(p => p.kind === 'product').map(p => p.path));
const productNames = JSON.parse(fs.readFileSync(new URL('../../../src/data/product-names.json', import.meta.url), 'utf8'));
const titleOf = p => productNames[p] ?? (pages.find(x => x.path === p)?.heading ?? p).replace(/\s*\|\s*Alos[a-z]+/gi, '').trim();
const words = s => String(s ?? '').split(/\s+/).filter(Boolean).length;
const args = process.argv.slice(2);
const merge = args.includes('--merge');
const silos = args.filter(a => /^\d$/.test(a)).map(Number);
const planned = {
  1: ['postpartum-recovery', ['stitches-and-tears', 'stretch-marks-and-scars', 'postpartum-exhaustion', 'nursing-and-nipple-care', 'hormonal-hair-loss']],
  2: ['natural-digestive-reset-and-detox', ['bloating-and-gas', 'sluggish-metabolism', 'acid-reflux-and-heartburn', 'gut-flora-imbalance', 'constipation-relief']],
  3: ['natural-relief-for-skin-conditions', ['atopic-dermatitis-and-eczema', 'hormonal-acne', 'burns-and-sunburns', 'hyperpigmentation-and-dark-spots', 'dry-cracked-skin']],
  4: ['boosting-immunity-naturally-guide', ['frequent-colds-and-infections', 'chronic-fatigue', 'childrens-immunity', 'cardiovascular-health', 'senior-bone-health']],
  5: ['natural-joint-relief-and-sports-recovery', ['cartilage-and-joint-pain', 'muscle-soreness', 'inflammation-and-stiffness', 'pre-workout-endurance', 'post-workout-recovery']],
  6: ['fluoride-free-natural-hygiene', ['bleeding-gums', 'bad-breath', 'chapped-lips-and-cold-sores', 'aluminum-free-odor-protection', 'sensitive-skin-cleansing']],
  7: ['build-a-wellness-business-from-home', ['network-marketing-myths', 'supplementing-maternity-leave', 'finding-your-first-customers', 'compensation-plan-explained', 'join-osnats-team']],
};
const banned = /מרפא|ריפוי|מרפאה את|אנטיביוטי|נוגד דלקת|אנטי.?דלקתי|מבטיח|מובטח|—|–|!/;
let failed = false;

for (const n of silos) {
  const file = path.join(dir, `silo-${n}.json`);
  const problems = [];
  let data;
  try { data = JSON.parse(fs.readFileSync(file, 'utf8')); } catch (e) { console.log(`silo ${n}: cannot read JSON: ${e.message}`); failed = true; continue; }
  const [pillarSlug, spokeSlugs] = planned[n];
  const p = data.pillar ?? {};
  if (p.slug !== pillarSlug) problems.push(`pillar slug ${p.slug} != ${pillarSlug}`);
  for (const k of ['title', 'metaTitle', 'description', 'bluf', 'sections', 'questions']) if (!p[k]) problems.push(`pillar missing ${k}`);
  const pw = words((p.sections ?? []).flat().join(' '));
  if (pw < 650) problems.push(`pillar sections ${pw} words (<700)`);
  if ((p.questions ?? []).length < 4) problems.push(`pillar ${p.questions?.length ?? 0} questions (<4)`);
  if ((p.metaTitle ?? '').length > 60) problems.push(`pillar metaTitle ${p.metaTitle.length} chars`);
  const spokes = data.spokes ?? [];
  if (spokes.map(s => s.slug).join() !== spokeSlugs.join()) problems.push(`spoke slugs/order: ${spokes.map(s => s.slug).join()}`);
  for (const s of spokes) {
    const id = s.slug;
    for (const k of ['title', 'metaTitle', 'answer', 'bluf', 'sections', 'protocol', 'questions', 'sources']) if (!s[k]) problems.push(`${id} missing ${k}`);
    const sw = words((s.sections ?? []).flat().join(' '));
    if (sw < 290 || sw > 560) problems.push(`${id} education ${sw} words (300-500)`);
    const q = (s.questions ?? []).length; if (q < 3 || q > 5) problems.push(`${id} ${q} questions`);
    if ((s.answer ?? '').length > 160) problems.push(`${id} answer ${s.answer.length} chars`);
    if ((s.metaTitle ?? '').length > 60) problems.push(`${id} metaTitle ${s.metaTitle.length} chars`);
    for (const pp of [...(s.products?.primary ?? []), ...(s.products?.secondary ?? []), s.review?.product].filter(Boolean)) if (!productPaths.has(pp)) problems.push(`${id} unknown product ${pp}`);
    s.total = words(JSON.stringify([s.answer, s.bluf, s.sections, s.protocol, s.ingredients, s.questions]));
  }
  const all = JSON.stringify(data);
  const hits = [...new Set((all.match(new RegExp(banned.source, 'g')) ?? []))];
  if (hits.length) problems.push(`words/marks to check: ${hits.join(' ')}`);
  console.log(`silo ${n}: pillar ${pw} words, spokes ${spokes.map(s => s.total).join('/')} words, ${problems.length ? problems.length + ' problems' : 'OK'}`);
  problems.forEach(x => console.log('   - ' + x));
  if (problems.some(x => /missing|slug|JSON|unknown/.test(x))) failed = true;

  // Readable copy for the guardians: exactly the visible text, in page order.
  const md = [];
  const pair = ([h, t]) => `### ${h}\n${t}\n`;
  md.push(`# Silo ${n} - pillar /${p.slug}/\n`, `H1: ${p.title}`, `Meta title: ${p.metaTitle}`, `Meta description / lead: ${p.description}\n`, '## בקצרה', ...(p.bluf ?? []).map(b => `- ${b}`), '');
  md.push('## Pillar content', ...(p.sections ?? []).map(pair));
  md.push('Note under the article (site template): ' + (n === 7 ? 'מכירה ישירה היא עסק לכל דבר: ההכנסה תלויה במכירות ובזמן שמשקיעים, והיא שונה מאדם לאדם.' : 'המידע כאן כללי ולא מחליף בדיקה או ייעוץ של רופא, רוקח או איש מקצוע אחר. אם התסמינים נמשכים או מחמירים, כדאי לפנות לגורם רפואי.'), '');
  md.push('## FAQ', ...(p.questions ?? []).map(pair), '## Sources', ...(p.sources ?? []).map(s => `- ${s.name}: ${s.url}`), '');
  for (const s of spokes) {
    md.push(`---\n# Spoke /${p.slug}/${s.slug}/\n`, `H1: ${s.title}`, `Meta title: ${s.metaTitle}`, `Meta description / lead: ${s.answer}\n`, '## בקצרה', ...(s.bluf ?? []).map(b => `- ${b}`), '');
    md.push(...(s.sections ?? []).map(pair));
    if (s.protocol) md.push(`## ${n === 7 ? 'הצעדים הראשונים' : 'איך משלבים את זה בשגרה'}`, s.protocol.intro, ...s.protocol.steps.map(([t, x], i) => `${i + 1}. **${t}** ${x}`), '');
    const prods = [...(s.products?.primary ?? []).map(x => `בבסיס השגרה: ${titleOf(x)} (${x})`), ...(s.products?.secondary ?? []).map(x => `אפשר להוסיף: ${titleOf(x)} (${x})`)];
    if (prods.length) md.push('## Product cards', ...prods.map(x => `- ${x}`), '');
    if (s.ingredients?.length) md.push('## מה יש במוצרים', ...s.ingredients.map(pair));
    if (s.review) md.push(`## Testimonial (verbatim from ${s.review.source})`, `״${s.review.text}״ - ${s.review.name}`, '');
    md.push('## FAQ', ...(s.questions ?? []).map(pair), '## Sources', ...(s.sources ?? []).map(x => `- ${x.name}: ${x.url}`), '');
  }
  md.push('---\n## Writer notes (not on the page)', 'Missing products: ' + (data.missingProducts ?? []).join('; '), 'Needs Osnat: ', ...(data.needsOsnat ?? []).map(x => `- ${x}`));
  fs.writeFileSync(path.join(dir, `silo-${n}.md`), md.join('\n'));

  if (merge) {
    const topic = topics.find(t => t.slug === pillarSlug);
    Object.assign(topic, { heading: p.title, metaTitle: p.metaTitle, description: p.description, bluf: p.bluf, sections: p.sections, questions: p.questions, sources: p.sources });
    topic.guides = spokes.map(({ total, ...s }) => s);
  }
}
if (merge) { fs.writeFileSync(topicsPath, JSON.stringify(topics, null, 2) + '\n'); console.log('merged into src/data/topics.json'); }
process.exitCode = failed ? 1 : 0;
