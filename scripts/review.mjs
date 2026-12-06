// Viewport screenshots at a series of scroll positions (+ optional hover)
// Usage: node scripts/review.mjs <url> <outPrefix> <width> <height> <y1,y2,...> [hoverSelector]
import { chromium } from 'playwright';
const [url, prefix, w, h, ys, hover] = process.argv.slice(2);
const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: +w, height: +h }, deviceScaleFactor: +w < 600 ? 2 : 1 });
const errors = [];
page.on('pageerror', (e) => errors.push(e.message));
await page.goto(url, { waitUntil: 'networkidle' });
await page.evaluate(() => document.fonts.ready);
for (const [i, y] of ys.split(',').entries()) {
  if (y.startsWith('#')) await page.evaluate((s) => document.querySelector(s).scrollIntoView({ behavior: 'instant' }), y);
  else await page.evaluate((v) => window.scrollTo({ top: v, behavior: 'instant' }), +y);
  await page.waitForTimeout(1600);
  if (hover && i === 0) { await page.hover(hover); await page.waitForTimeout(800); }
  await page.screenshot({ path: `${prefix}-${i}.png` });
}
if (errors.length) console.log('PAGE ERRORS:', errors);
await browser.close();
