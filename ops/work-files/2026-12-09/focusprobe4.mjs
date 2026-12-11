import { chromium } from 'playwright';
const b = await chromium.launch({ channel: 'chrome' });
const p = await (await b.newContext({ viewport: { width: 1440, height: 900 } })).newPage();
await p.goto('http://localhost:4400/build-a-wellness-business-from-home/join-osnats-team/', { waitUntil: 'networkidle' });
console.log(await p.evaluate(() => { const r = (s) => { const e = document.querySelector(s); if (!e) return null; const q = e.getBoundingClientRect(); return [Math.round(q.top), Math.round(q.bottom)]; };
  return { opening: r('.reading-opening'), inner: r('.opening-inner'), copy: r('.opening-copy'), crumb: r('.opening-copy .breadcrumb'), h1: r('h1'), desc: r('.opening-description'), meta: r('.opening-meta'), actions: r('.opening-actions'), author: r('.opening-author'), photo: r('.opening-photo'), slot: [...document.querySelector('.opening-copy').children].map(c => c.className + ':' + Math.round(c.getBoundingClientRect().height)) }; }));
await p.screenshot({ path: 'ops/work-files/2026-12-09/guide-join-1440.png' });
await b.close();
