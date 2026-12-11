import { chromium } from 'playwright';
const b = await chromium.launch({ channel: 'chrome' });
const p = await (await b.newContext({ viewport: { width: 1440, height: 900 } })).newPage();
await p.goto('http://localhost:4400/recommendations-/' + encodeURIComponent('ניצן-שמואלי') + '/', { waitUntil: 'networkidle' });
await p.addStyleTag({ content: 'html,body{scroll-behavior:auto!important}' });
for (let i = 0; i < 70; i++) {
  await p.keyboard.press('Tab'); await p.waitForTimeout(450);
  const r = await p.evaluate(() => { const el = document.activeElement;
    if (!/opening-author|footer-brand/.test(el.className)) return null;
    const q = el.getBoundingClientRect(); const h = document.elementFromPoint(q.left + q.width / 2, q.top + q.height / 2);
    return { cls: el.className, top: Math.round(q.top), bottom: Math.round(q.bottom), hit: h && (h.tagName + '.' + h.className + ' < ' + h.parentElement.className), sy: scrollY }; });
  if (r) console.log(i, JSON.stringify(r));
}
await b.close();
