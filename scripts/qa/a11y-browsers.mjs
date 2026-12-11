/**
 * Cross-browser accessibility check (Firefox and WebKit, the engine of Safari): the full audit (a11y.mjs) runs in
 * Chrome; this one checks that the same things hold in the other two engines on four key pages.
 * Usage: node scripts/qa/a11y-browsers.mjs [base]
 * Per engine, page and size (390 and 1440): axe WCAG 2.2 AA, the accessibility menu opens from the rail, Escape closes
 * it and focus returns to the rail button, 200% text leaves no sideways scroll.
 */
import { firefox, webkit } from 'playwright';
import AxeBuilder from '@axe-core/playwright';

const base = (process.argv[2] || 'http://localhost:4400').replace(/\/$/, '');
const TAGS = ['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa'];
const paths = ['/', '/products/forever-kids/', '/contact-me/', '/accessibility/'];
let total = 0;
for (const [name, engine] of [['firefox', firefox], ['webkit', webkit]]) {
  const browser = await engine.launch();
  for (const [w, h] of [[390, 844], [1440, 900]]) {
    // Firefox has no mobile emulation: hasTouch and isMobile only where the engine supports them.
    const ctx = await browser.newContext({ viewport: { width: w, height: h }, ...(name === 'webkit' && w < 768 ? { hasTouch: true, isMobile: true } : {}) });
    const page = await ctx.newPage();
    for (const path of paths) {
      const issues = [];
      await page.goto(base + path, { waitUntil: 'load' });
      await page.evaluate(() => document.fonts.ready);
      const v = (await new AxeBuilder({ page }).withTags(TAGS).analyze()).violations;
      for (const x of v) issues.push(`axe ${x.id} x${x.nodes.length}: ${x.nodes[0].target.join(' ')}`);
      const opener = page.locator('.side-rail [data-open-a11y]');
      await opener.focus();
      await page.keyboard.press('Enter');
      if (!(await page.locator('#a11y-panel[open]').count())) issues.push('menu did not open from the rail with Enter');
      else {
        for (let i = 0; i < 5; i++) await page.locator('#a11y-panel [data-a11y-size="1"]').click();
        await page.keyboard.press('Escape');
        await page.waitForTimeout(100);
        if (await page.locator('#a11y-panel[open]').count()) issues.push('Escape did not close the menu');
        if (!(await page.evaluate(() => document.activeElement?.hasAttribute('data-open-a11y')))) issues.push('focus did not return to the rail button');
        const t = await page.evaluate(() => document.documentElement.dataset.a11yText);
        if (t !== '2') issues.push(`text size is ${t}, expected 2`);
        const side = await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
        if (side > 0) issues.push(`200% text: sideways scroll ${side}px`);
        await page.evaluate(() => localStorage.removeItem('alosnat-a11y'));
      }
      total += issues.length;
      console.log(`${issues.length ? 'FAIL' : 'ok  '} ${name} ${w} ${path}`);
      for (const i of issues) console.log(`     ${i}`);
    }
    await ctx.close();
  }
  await browser.close();
}
console.log(`\n${total} issues`);
process.exitCode = total ? 1 : 0;
