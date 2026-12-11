/**
 * Proportions check (ported from the OOS first-fold check, scripts/qa/first-fold.mjs there).
 * For one page of every template, at many screen sizes:
 *   - fold: the header + the page's first section fill the screen (first section bottom = screen bottom, ±2px)
 *   - spill: nothing inside the first section sticks out of it
 *   - side: nothing anywhere on the page sticks out past the screen sides; the page never scrolls sideways
 *   - tel: no visible call links on desktop (pointer: fine and 768px or wider)
 *   - ratios: h1 size / screen width and container width / screen width, so proportions can be compared across sizes
 *   node scripts/qa/proportions.mjs http://localhost:4321 [out.json]     (ONLY=/a/,/b/ to pick pages)
 */
import { chromium } from 'playwright';
import fs from 'node:fs';

const base = (process.argv[2] || 'http://localhost:4321').replace(/\/$/, '');
const out = process.argv[3];
const SIZES = [[360, 640], [390, 844], [430, 932], [768, 1024], [820, 1180], [1024, 768], [1280, 720], [1366, 768], [1440, 900], [1920, 1080], [2560, 1440]];
let paths = [
  '/', '/solutions/', '/postpartum-recovery/', '/postpartum-recovery/stitches-and-tears/',
  '/Blog/', '/Blog/ten-reasons-for-drinking-alovera-gel/', '/products/', '/products/forever-kids/',
  '/prodact-department/aloe-vera-gel-drink/', '/forever-living-products-osnat-shemesh-schur/', '/contact-me/',
  '/join-now-forever-living/', '/the-business-opportunity/', '/forever-living-all-products-list/', '/recommendations-/',
  '/thank-you/', '/no-such-page-404/',
];
if (process.env.ONLY) paths = process.env.ONLY.split(',');

const browser = await chromium.launch({ channel: 'chrome' });
const report = {};
let failures = 0;
for (const path of paths) {
  const rows = [];
  for (const [w, h] of SIZES) {
    const touch = w < 1024;
    const ctx = await browser.newContext({ viewport: { width: w, height: h }, hasTouch: touch, isMobile: touch && w < 768 });
    const page = await ctx.newPage();
    for (let attempt = 0; attempt < 2; attempt++) {
      await page.goto(base + path, { waitUntil: 'load', timeout: 60000 }).catch(() => {});
      if (await page.waitForSelector('main', { timeout: 15000 }).then(() => true, () => false)) break;
    }
    await page.waitForTimeout(500);
    rows.push(await page.evaluate(([w, h]) => {
      const header = document.querySelector('[data-site-header]');
      const hb = header ? header.getBoundingClientRect().bottom : 0;
      const main = document.querySelector('main');
      const visible = (c) => !/^(SCRIPT|STYLE|LINK|TEMPLATE|NOSCRIPT|DIALOG)$/.test(c.tagName) && c.getBoundingClientRect().height > 1 && getComputedStyle(c).position !== 'fixed';
      let first = main;
      while (first && [...first.children].filter(visible).length === 1) first = [...first.children].filter(visible)[0];
      first = [...(first?.children ?? [])].find(visible) ?? first;
      // a plain wrapper div that holds the whole page: the opening is its first child
      // the site's openings are named in global.css; when the page has one, that is the first section
      const known = main.querySelector('.notfound,.opening,.topic-hero,.reading-opening,.journal-hero,.commerce-hero,.product-opening,.service-opening,.page-hero,.stage-hero,.live-template>div>[data-name="Thank-You-Hero"],.live-template>div>[data-name="Main-Content"]');
      if (known) first = known;
      else for (let kid; first.tagName === 'DIV' && (kid = [...first.children].find(visible)) && kid.getBoundingClientRect().top <= first.getBoundingClientRect().top + 1 && kid.getBoundingClientRect().height < first.getBoundingClientRect().height - 2;) first = kid;
      const r = first.getBoundingClientRect();
      const clipped = (el, stop) => { for (let a = el.parentElement; a && a !== stop; a = a.parentElement) if (/hidden|clip/.test(getComputedStyle(a).overflow + getComputedStyle(a).overflowX)) return true; return false; };
      let spill = 0, side = 0, sideEl = '';
      for (const el of first.querySelectorAll('*')) {
        const b = el.getBoundingClientRect();
        if (!b.width || !b.height || getComputedStyle(el).position === 'fixed' || getComputedStyle(el).visibility === 'hidden' || clipped(el, first.parentElement)) continue;
        if (b.bottom > r.bottom + 2) spill = Math.max(spill, Math.round(b.bottom - r.bottom));
      }
      for (const el of document.body.querySelectorAll('*')) {
        const b = el.getBoundingClientRect();
        if (!b.width || !b.height || el.closest('dialog') || getComputedStyle(el).opacity === '0' || getComputedStyle(el).visibility === 'hidden' || clipped(el, document.body)) continue;
        const over = Math.round(Math.max(b.right - w, -b.left));
        if (over > 1 && over > side) { side = over; sideEl = el.tagName.toLowerCase() + '.' + String(el.className).split(' ')[0]; }
      }
      const desktop = matchMedia('(pointer: fine) and (min-width: 768px)').matches;
      const tel = desktop ? [...document.querySelectorAll('a[href^="tel:"]')].filter((a) => a.getBoundingClientRect().width > 0 && getComputedStyle(a).visibility !== 'hidden').length : 0;
      const bar = document.querySelector('.side-rail, .floating-contact');
      const bb = bar?.getBoundingClientRect();
      const end = bb && bb.width > w * 0.8 && bb.top > h / 2 ? bb.top : h;
      const h1 = document.querySelector('h1');
      const container = first.querySelector('.container') ?? document.querySelector('main .container');
      return {
        size: `${w}x${h}`, header: Math.round(hb), first: String(first.className).split(' ')[0] || first.tagName.toLowerCase(),
        fold: Math.round(r.bottom - end), spill, side, sideEl, scrollX: document.documentElement.scrollWidth - innerWidth, tel,
        h1vw: h1 ? +(parseFloat(getComputedStyle(h1).fontSize) / w * 100).toFixed(2) : null,
        h1px: h1 ? Math.round(parseFloat(getComputedStyle(h1).fontSize)) : null,
        cw: container ? +(container.getBoundingClientRect().width / w).toFixed(3) : null,
      };
    }, [w, h]));
    await ctx.close();
  }
  report[path] = rows;
  const bad = rows.filter((r) => Math.abs(r.fold) > 2 || r.spill > 2 || r.side > 1 || r.scrollX > 0 || r.tel > 0);
  failures += bad.length;
  console.log(`\n${path}  ${bad.length ? `FAIL ${bad.length}/${rows.length}` : 'ok'}`);
  for (const r of rows) console.log(`  ${r.size.padEnd(10)} fold ${String(r.fold).padStart(5)}  spill ${String(r.spill).padStart(4)}  side ${String(r.side).padStart(4)}${r.sideEl ? ' ' + r.sideEl : ''}  tel ${r.tel}  h1 ${r.h1px}px (${r.h1vw}vw)  cw ${r.cw}  [${r.first}]`);
}
await browser.close();
if (out) fs.writeFileSync(out, JSON.stringify(report, null, 2));
console.log(`\n${failures} failing rows`);
process.exitCode = failures ? 1 : 0;
