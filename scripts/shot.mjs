// Usage: node scripts/shot.mjs <url> <out.png> [width] [height] [fullPage=1] [scrollY]
import { chromium } from 'playwright';
const [url, out, w = '1440', h = '900', full = '1', sy = '0'] = process.argv.slice(2);
const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: +w, height: +h }, deviceScaleFactor: +w < 600 ? 2 : 1 });
const errors = [];
page.on('pageerror', (e) => errors.push(e.message));
page.on('console', (m) => m.type() === 'error' && errors.push(m.text()));
await page.goto(url, { waitUntil: 'networkidle' });
await page.evaluate(() => document.fonts.ready);
if (full === '1') {
  // walk the page so reveal-on-scroll content is shown
  const H = await page.evaluate(() => document.body.scrollHeight);
  for (let y = 0; y < H; y += +h / 2) { await page.evaluate((v) => window.scrollTo(0, v), y); await page.waitForTimeout(120); }
  await page.evaluate(() => window.scrollTo(0, 0));
  await page.waitForTimeout(1200);
}
if (+sy) { await page.evaluate((y) => window.scrollTo(0, y), +sy); await page.waitForTimeout(1500); }
await page.waitForTimeout(300);
await page.screenshot({ path: out, fullPage: full === '1' });
if (errors.length) console.log('PAGE ERRORS:', errors);
await browser.close();
