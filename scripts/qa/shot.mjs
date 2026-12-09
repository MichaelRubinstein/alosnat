/** node scripts/qa/shot.mjs <url> <out.png> [width] [height] [selector] : screenshot of the page, or of one element */
import { chromium } from 'playwright';
const [url, out, w = 1440, h = 900, sel] = process.argv.slice(2);
const browser = await chromium.launch({ channel: 'chrome' });
const touch = +w < 1024;
const page = await (await browser.newContext({ viewport: { width: +w, height: +h }, hasTouch: touch, isMobile: touch && +w < 768 })).newPage();
await page.goto(url, { waitUntil: 'load' });
await page.waitForTimeout(600);
if (sel) { const el = page.locator(sel).first(); await el.scrollIntoViewIfNeeded(); await page.waitForTimeout(300); await el.screenshot({ path: out }); }
else await page.screenshot({ path: out });
await browser.close();
