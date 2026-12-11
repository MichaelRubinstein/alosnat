import { chromium } from 'playwright';
const b = await chromium.launch({ channel: 'chrome' });
const ctx = await b.newContext({ viewport: { width: 390, height: 844 }, hasTouch: true, isMobile: true });
const p = await ctx.newPage();
await p.goto('http://localhost:4400/products/forever-kids/', { waitUntil: 'networkidle' });
await p.addStyleTag({ content: 'html,body{scroll-behavior:auto!important}' });
for (let i = 0; i < 80; i++) {
  await p.keyboard.press('Tab');
  const r = await p.evaluate(() => {
    const el = document.activeElement; const t = (el.getAttribute('aria-label') || el.textContent).trim();
    if (!/אם הסרטון|חיפוש באתר/.test(t)) return null;
    const q = el.getBoundingClientRect(); const hit = document.elementFromPoint(q.left + q.width / 2, Math.min(q.top + q.height / 2, innerHeight - 1));
    return { t: t.slice(0, 25), top: Math.round(q.top), bottom: Math.round(q.bottom), vh: innerHeight, scrollY: Math.round(scrollY), hit: hit ? hit.tagName + '.' + String(hit.className).slice(0, 40) + ' in ' + String(hit.closest('[class]')?.parentElement?.className).slice(0, 40) : null };
  });
  if (r) { console.log(i, JSON.stringify(r)); }
}
await b.close();
