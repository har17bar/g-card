// Captures the homepage review set for every locale into screenshots/review/<locale>/
// Usage: node scripts/capture-review.mjs [baseUrl]
import { chromium } from 'playwright';
import { mkdirSync } from 'node:fs';

const base = process.argv[2] ?? 'http://localhost:4321';
const locales = { hy: '/', ru: '/ru/', en: '/en/' };
const browser = await chromium.launch();
const wait = (p, ms) => p.waitForTimeout(ms);

// Fixed UI (header, mobile action bar) gets smeared across stitched captures; hide it there.
const hideFixed = (p) => p.addStyleTag({ content: '[data-header],[data-mbar]{visibility:hidden!important}' });

// Capture an element inside a viewport tall enough to hold it (no stitched capture).
async function shootSection(page, sel, path) {
  const h = await page.evaluate((s) => Math.ceil(document.querySelector(s).getBoundingClientRect().height), sel);
  await page.setViewportSize({ width: 1440, height: Math.max(900, h) });
  await page.evaluate((s) => document.querySelector(s).scrollIntoView({ behavior: 'instant' }), sel);
  await page.waitForTimeout(1500);
  await page.locator(sel).screenshot({ path });
  await page.setViewportSize({ width: 1440, height: 900 });
}

async function primeReveals(page) {
  const H = await page.evaluate(() => document.body.scrollHeight);
  const vh = page.viewportSize().height;
  for (let y = 0; y < H; y += vh / 2) { await page.evaluate((v) => scrollTo({ top: v, behavior: 'instant' }), y); await wait(page, 140); }
  await page.evaluate(() => scrollTo({ top: 0, behavior: 'instant' }));
  await wait(page, 600);
}

for (const [loc, path] of Object.entries(locales)) {
  const dir = `screenshots/review/${loc}`;
  mkdirSync(dir, { recursive: true });
  const url = base + path;

  // 1–2. Full pages. Rendered with reduced motion so the pinned hero shows as one
  // static, fully fanned composition (a pinned scroll scene can't be flattened).
  for (const [name, w, h] of [['01-full-desktop-1440', 1440, 900], ['02-full-mobile-390', 390, 844]]) {
    const ctx = await browser.newContext({ viewport: { width: w, height: h }, deviceScaleFactor: w < 600 ? 2 : 1, reducedMotion: 'reduce' });
    const p = await ctx.newPage();
    await p.goto(url, { waitUntil: 'networkidle' }); await p.evaluate(() => document.fonts.ready);
    await primeReveals(p);
    await hideFixed(p);
    await p.screenshot({ path: `${dir}/${name}.png`, fullPage: true });
    await ctx.close();
  }

  // 3–7. Desktop, real motion
  const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 } });
  const p = await ctx.newPage();
  await p.goto(url, { waitUntil: 'networkidle' }); await p.evaluate(() => document.fonts.ready);
  await wait(p, 2200); // intro "settle" animation
  await p.screenshot({ path: `${dir}/03-hero-before-scroll.png` });
  await p.evaluate(() => scrollTo({ top: 760, behavior: 'instant' })); await wait(p, 1800);
  await p.screenshot({ path: `${dir}/04-hero-after-scroll.png` });
  await primeReveals(p);
  await hideFixed(p);
  for (const [name, sel] of [['05-products', '#products'], ['06-details', '#details'], ['07-process', '#process'], ['08-visit', '#visit'], ['09-contact-footer', '#contact']]) {
    await shootSection(p, sel, `${dir}/${name}.png`);
  }
  // Products hover state (real viewport, header visible)
  await p.addStyleTag({ content: '[data-header]{visibility:visible!important}' });
  await p.evaluate(() => document.querySelector('.row-wrap:nth-child(2)').scrollIntoView({ block: 'center', behavior: 'instant' }));
  await wait(p, 800);
  await p.hover('.row-wrap:nth-child(2) .row'); await wait(p, 900);
  await p.screenshot({ path: `${dir}/05b-products-hover.png` });
  await ctx.close();

  // 10. Mobile navigation + language switcher
  const m = await browser.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 2 });
  const mp = await m.newPage();
  await mp.goto(url, { waitUntil: 'networkidle' }); await mp.evaluate(() => document.fonts.ready); await wait(mp, 1500);
  await mp.screenshot({ path: `${dir}/10-mobile-hero.png` });
  await mp.click('[data-menu-open]'); await wait(mp, 1000);
  await mp.screenshot({ path: `${dir}/11-mobile-menu.png` });
  await m.close();
  // 12+. Secondary pages: full page, desktop + mobile (reduced motion, fixed UI hidden)
  for (const [name, sub] of [['12-products-index', 'products/'], ['13-product-page', 'products/plastic-cards/'], ['14-contact', 'contact/']]) {
    for (const [suffix, w, h] of [['desktop', 1440, 900], ['mobile', 390, 844]]) {
      const c = await browser.newContext({ viewport: { width: w, height: h }, deviceScaleFactor: w < 600 ? 2 : 1, reducedMotion: 'reduce' });
      const pg = await c.newPage();
      await pg.goto(url + sub, { waitUntil: 'networkidle' }); await pg.evaluate(() => document.fonts.ready);
      await primeReveals(pg); await hideFixed(pg);
      await pg.screenshot({ path: `${dir}/${name}-${suffix}.png`, fullPage: true });
      await c.close();
    }
  }
  console.log('captured', loc);
}
{
  const c = await browser.newContext({ viewport: { width: 1440, height: 900 } });
  const pg = await c.newPage(); await pg.goto(base + '/missing-page/'); await wait(pg, 800);
  await pg.screenshot({ path: 'screenshots/review/15-404.png' }); await c.close();
}
await browser.close();
