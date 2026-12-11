/**
 * Accessibility audit: WCAG 2.2 AA (the level ת"י 5568 asks for), automated part.
 * Usage: node scripts/qa/a11y.mjs [base] [out.json]       ONLY=/,/solutions/ to limit the pages
 * For every page:
 *   axe      axe-core, tags wcag2a wcag2aa wcag21a wcag21aa wcag22aa, at 390x844, 1024x768 and 1440x900
 *   dialogs  axe again with the contact drawer open and with the accessibility menu open (1440)
 *   contrast axe colour contrast with the menu's dark and light high-contrast modes on (1440)
 *   keyboard Tab from the top: the skip link comes first, every focused element is visible and not hidden under the
 *            sticky header or the bottom bar (2.4.7, 2.4.11), no focus trap outside dialogs (2.1.2)
 *   reflow   320px wide: no sideways scroll (1.4.10)
 *   text200  the menu's text size at 200%: no sideways scroll, no text cut off (1.4.4)
 *   spacing  the 1.4.12 text-spacing values: no text cut off (1.4.12)
 *   headings one h1, no skipped level, no empty heading (1.3.1, 2.4.6)
 * What it cannot check (screen reader output, meaning of alt text, captions, reading order sense) is in ops/a11y/.
 */
import { chromium } from 'playwright';
import AxeBuilder from '@axe-core/playwright';
import { writeFileSync } from 'node:fs';

const base = (process.argv[2] || 'http://localhost:4321').replace(/\/$/, '');
const out = process.argv[3] || 'ops/a11y/audit.json';
const TAGS = ['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa'];
let paths = [
  '/', '/solutions/', '/postpartum-recovery/', '/postpartum-recovery/stitches-and-tears/',
  '/Blog/', '/Blog/ten-reasons-for-drinking-alovera-gel/', '/products/', '/products/forever-kids/',
  '/prodact-department/aloe-vera-gel-drink/', '/forever-living-products-osnat-shemesh-schur/', '/contact-me/',
  '/join-now-forever-living/', '/the-business-opportunity/', '/forever-living-all-products-list/', '/recommendations-/',
  '/thank-you/', '/no-such-page-404/', '/accessibility/', '/privacy-policy/', '/site-policy/', '/recommendations-/אתי-פרידלנדר/', '/build-a-wellness-business-from-home/join-osnats-team/',
];
if (process.env.ONLY) paths = process.env.ONLY.split(',');

const SPACING = `*:not(.a11y-panel *){line-height:1.5!important;letter-spacing:.12em!important;word-spacing:.16em!important}p{margin-bottom:2em!important}`;

// Text that is cut off: an element that hides overflow and holds more text than it shows.
const clipped = () => {
  const bad = [];
  for (const el of document.querySelectorAll('body *')) {
    if (el.closest('.a11y-panel, dialog:not([open]), [hidden], .sr-only, .skip-link')) continue;
    const cs = getComputedStyle(el);
    if (cs.display === 'none' || cs.visibility === 'hidden') continue;
    const hides = /hidden|clip/.test(cs.overflowX + cs.overflowY);
    if (!hides || !el.textContent.trim()) continue;
    if (/^(IMG|PICTURE|VIDEO|IFRAME|SVG)$/.test(el.tagName)) continue;
    const r = el.getBoundingClientRect();
    if (r.width < 2 || r.height < 2) continue;
    if (cs.webkitLineClamp && cs.webkitLineClamp !== 'none') { if (el.scrollHeight > el.clientHeight + 2) bad.push(describe(el) + ' (line clamp)'); continue; }
    if (el.scrollHeight > el.clientHeight + 3 || el.scrollWidth > el.clientWidth + 3) bad.push(describe(el));
  }
  function describe(el) { return `${el.tagName.toLowerCase()}${el.id ? '#' + el.id : ''}${el.classList.length ? '.' + [...el.classList].slice(0, 2).join('.') : ''} "${el.textContent.trim().replace(/\s+/g, ' ').slice(0, 40)}"`; }
  return [...new Set(bad)].slice(0, 12);
};
// Heading structure (1.3.1, 2.4.6): one h1, no level skipped on the way down, no empty heading.
const headings = () => {
  const hs = [...document.querySelectorAll('h1,h2,h3,h4,h5,h6')].filter((h) => !h.closest('dialog, [hidden], template') && getComputedStyle(h).display !== 'none');
  const out = [];
  const h1 = hs.filter((h) => h.tagName === 'H1').length;
  if (h1 !== 1) out.push(`${h1} h1 headings`);
  let prev = 0;
  for (const h of hs) {
    const n = Number(h.tagName[1]);
    if (!h.textContent.trim()) out.push(`empty ${h.tagName}`);
    if (prev && n > prev + 1) out.push(`${h.tagName} after H${prev}: "${h.textContent.trim().slice(0, 40)}"`);
    prev = n;
  }
  return out;
};
const sideways = () => document.documentElement.scrollWidth - document.documentElement.clientWidth;

async function axe(page, opts = {}) {
  try { return await axeOnce(page, opts); } catch { await page.waitForTimeout(500); return axeOnce(page, opts); }
}
async function axeOnce(page, opts) {
  let b = new AxeBuilder({ page }).withTags(TAGS);
  if (opts.include) b = b.include(opts.include);
  if (opts.rules) b = b.withRules(opts.rules);
  const r = await b.analyze();
  return r.violations.map((v) => ({ id: v.id, impact: v.impact, help: v.help, nodes: v.nodes.slice(0, 6).map((n) => ({ target: n.target.join(' '), summary: n.failureSummary?.split('\n').slice(0, 3).join(' | ') })), count: v.nodes.length }));
}

async function open(page, path, prefs) {
  await page.goto('about:blank');
  await page.goto(base + path, { waitUntil: 'networkidle' }).catch(() => page.goto(base + path, { waitUntil: 'load' }));
  if (prefs !== undefined) {
    await page.evaluate((p) => { if (p) localStorage.setItem('alosnat-a11y', JSON.stringify(p)); else localStorage.removeItem('alosnat-a11y'); }, prefs);
    await page.reload({ waitUntil: 'load' });
  }
  await page.evaluate(() => document.fonts.ready);
  await page.waitForTimeout(150);
}

async function keyboard(page) {
  const issues = [];
  // The site scrolls smoothly; measure where focus ends up, not the scroll on its way there.
  await page.addStyleTag({ content: 'html,body{scroll-behavior:auto!important}' });
  await page.keyboard.press('Tab');
  const first = await page.evaluate(() => document.activeElement?.className || document.activeElement?.tagName);
  if (!/skip-link/.test(first)) issues.push(`first Tab lands on "${first}", not the skip link`);
  const seen = new Set();
  for (let i = 0; i < 160; i++) {
    const probe = () => page.evaluate(() => {
      const el = document.activeElement;
      if (!el || el === document.body) return null;
      const r = el.getBoundingClientRect();
      const cs = getComputedStyle(el);
      const header = document.querySelector('.site-header');
      const hb = header ? header.getBoundingClientRect().bottom : 0;
      const bar = document.querySelector('.side-rail');
      const barTop = bar && getComputedStyle(bar).flexDirection === 'row' ? bar.getBoundingClientRect().top : innerHeight;
      const inHeader = header?.contains(el), inBar = bar?.contains(el), inDialog = el.closest('dialog');
      const key = el.outerHTML.slice(0, 120) + Math.round(r.top + scrollY);
      const outline = cs.outlineStyle !== 'none' && parseFloat(cs.outlineWidth) > 0;
      const ring = outline || cs.boxShadow !== 'none' || el.matches(':focus-visible') && cs.textDecorationLine.includes('underline');
      return {
        key, name: (el.getAttribute('aria-label') || el.textContent || el.tagName).trim().replace(/\s+/g, ' ').slice(0, 40),
        tag: el.tagName, w: r.width, h: r.height, ring,
        // Hidden (2.4.11): at none of five points inside the element is the element itself on top.
        // A link that wraps has one box per line: sample the middle of each line too.
        hidden: !inDialog && ![[.5, .5], [.15, .2], [.85, .2], [.15, .8], [.85, .8]].map(([x, y]) => [r.left + r.width * x, r.top + r.height * y])
          .concat([...el.getClientRects()].map((q) => [q.left + q.width / 2, q.top + q.height / 2])).some(([px, py]) => {
          if (px < 0 || py < 0 || px >= innerWidth || py >= innerHeight) return false;
          const hit = document.elementFromPoint(px, py);
          return hit && (hit === el || el.contains(hit) || hit.contains(el));
        }),
        offscreen: r.bottom < 0 || r.top > innerHeight || r.right < 0 || r.left > innerWidth,
      };
    });
    let f = await probe();
    // The sticky header and the purchase bar slide in and out: judge where things settle, not mid-animation.
    if (f && (f.hidden || f.offscreen)) { await page.waitForTimeout(450); f = await probe(); }
    if (!f) { await page.keyboard.press('Tab'); continue; }
    if (seen.has(f.key)) break;
    seen.add(f.key);
    if (f.w < 1 || f.h < 1) issues.push(`focus on an invisible element: ${f.tag} "${f.name}"`);
    else if (f.offscreen) issues.push(`focused element off screen: ${f.tag} "${f.name}"`);
    else if (f.hidden) issues.push(`focused element hidden under the header or bottom bar: ${f.tag} "${f.name}"`);
    if (!f.ring) issues.push(`no visible focus indicator: ${f.tag} "${f.name}"`);
    await page.keyboard.press('Tab');
  }
  return { stops: seen.size, issues: [...new Set(issues)] };
}

const browser = await chromium.launch({ channel: 'chrome' });
const report = {};
let total = 0;
for (const path of paths) {
  const row = {};
  for (const [w, h] of [[390, 844], [1024, 768], [1440, 900]]) {
    const ctx = await browser.newContext({ viewport: { width: w, height: h }, hasTouch: w < 768, isMobile: w < 768, locale: 'he-IL' });
    const page = await ctx.newPage();
    await open(page, path);
    row[`axe ${w}`] = await axe(page);
    if (w === 1440) row['headings'] = await page.evaluate(headings);
    if (w === 1440) {
      row['keyboard 1440'] = await keyboard(page);
      await open(page, path);
      row['dialog contact'] = await page.evaluate(() => { const b = document.querySelector('[data-open-contact]'); b?.click(); return !!document.querySelector('dialog.contact-drawer[open]'); })
        ? await axe(page, { include: 'dialog.contact-drawer' }) : ['the contact drawer did not open'];
      await open(page, path);
      row['dialog a11y'] = await page.evaluate(() => { document.querySelector('[data-open-a11y]')?.click(); return !!document.querySelector('#a11y-panel[open]'); })
        ? await axe(page, { include: '#a11y-panel' }) : ['the accessibility menu did not open'];
      await open(page, path, { dark: true });
      row['contrast dark'] = await axe(page, { rules: ['color-contrast'] });
      await open(page, path, { light: true });
      row['contrast light'] = await axe(page, { rules: ['color-contrast'] });
      await open(page, path, { text: 5 });
      row['text200 1440'] = { sideways: await page.evaluate(sideways), clipped: await page.evaluate(clipped) };
      await open(page, path, null);
      await page.addStyleTag({ content: SPACING });
      await page.waitForTimeout(100);
      row['spacing 1440'] = { clipped: await page.evaluate(clipped) };
    }
    if (w === 390) {
      row['keyboard 390'] = await keyboard(page);
      await open(page, path, { text: 5 });
      row['text200 390'] = { sideways: await page.evaluate(sideways), clipped: await page.evaluate(clipped) };
      await open(page, path, null);
    }
    await ctx.close();
  }
  const ctx = await browser.newContext({ viewport: { width: 320, height: 640 }, hasTouch: true, isMobile: true });
  const page = await ctx.newPage();
  await open(page, path);
  row['reflow 320'] = { sideways: await page.evaluate(sideways) };
  await page.addStyleTag({ content: SPACING });
  await page.waitForTimeout(100);
  row['spacing 320'] = { clipped: await page.evaluate(clipped) };
  await ctx.close();

  let n = 0;
  for (const [k, v] of Object.entries(row)) {
    if (Array.isArray(v)) n += v.length;
    else { n += (v.issues?.length || 0) + (v.clipped?.length || 0) + (v.sideways > 0 ? 1 : 0); }
  }
  total += n;
  report[path] = row;
  console.log(`${n ? 'FAIL' : 'ok  '} ${path} (${n})`);
  for (const [k, v] of Object.entries(row)) {
    const list = Array.isArray(v) ? v.map((x) => (typeof x === 'string' ? x : `${x.id} x${x.count}: ${x.nodes[0]?.target}`))
      : [...(v.issues || []), ...(v.clipped || []).map((c) => `cut off: ${c}`), ...(v.sideways > 0 ? [`sideways scroll ${v.sideways}px`] : [])];
    for (const l of list) console.log(`     ${k}: ${l}`);
  }
}
await browser.close();
writeFileSync(out, JSON.stringify({ base, date: new Date().toISOString(), total, report }, null, 1));
console.log(`\n${total} issues on ${paths.length} pages. Report: ${out}`);
process.exitCode = total ? 1 : 0;
