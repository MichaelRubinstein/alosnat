import { chromium } from 'playwright';
const url = 'http://localhost:4321/forever-living-products-osnat-shemesh-schur/';
const out = process.argv[2];
const b = await chromium.launch({ channel: 'chrome' });
for (const [name, w, h, mobile] of [['1440', 1440, 900, false], ['390', 390, 844, true]]) {
  const p = await b.newPage({ viewport: { width: w, height: h }, isMobile: mobile, hasTouch: mobile, deviceScaleFactor: mobile ? 2 : 1 });
  await p.goto(url, { waitUntil: 'networkidle' });
  for (const sel of ['.ab-route', '.ab-chooser']) {
    await p.locator(sel).scrollIntoViewIfNeeded();
    await p.evaluate(s => document.querySelector(s).scrollIntoView(), sel);
    await p.waitForTimeout(2200);
    if (mobile) await p.locator(sel).screenshot({ path: `${out}/about-${sel.slice(4)}-${name}.png` });
    else await p.screenshot({ path: `${out}/about-${sel.slice(4)}-${name}.png` });
  }
  await p.close();
}
await b.close();
