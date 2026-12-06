// Renders 1200×630 Open Graph images from each locale's hero into public/og/.
// Re-run after changing the hero: node scripts/og-images.mjs [baseUrl]
import { chromium } from 'playwright';
import { mkdirSync } from 'node:fs';
import { execFileSync } from 'node:child_process';
const base = process.argv[2] ?? 'http://localhost:4321';
mkdirSync('public/og', { recursive: true });
const b = await chromium.launch();
for (const [loc, path] of [['hy', '/'], ['ru', '/ru/'], ['en', '/en/']]) {
  const c = await b.newContext({ viewport: { width: 1200, height: 630 }, deviceScaleFactor: 1, reducedMotion: 'reduce' });
  const p = await c.newPage();
  await p.goto(base + path, { waitUntil: 'networkidle' }); await p.evaluate(() => document.fonts.ready);
  await p.addStyleTag({ content: `
    [data-header], .scroll-cue, .rating, .hero-copy .btn { display: none !important; }
    .hero-grid { padding-block: 0 !important; min-height: 630px; }
    .hero-pin { height: 630px !important; }
    .stage { height: 600px !important; }` });
  await p.waitForTimeout(400);
  await p.screenshot({ path: `public/og/${loc}.png` });
  execFileSync('magick', [`public/og/${loc}.png`, '-quality', '84', '-strip', `public/og/${loc}.jpg`]);
  execFileSync('rm', [`public/og/${loc}.png`]);
  await c.close();
}
await b.close();
console.log('og images written');
