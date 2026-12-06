// Writes the PrintPlace logo variants to public/brand/ (+ public/favicon.svg).
// Geometry and colours live in src/brand/logo.mjs. Run: node scripts/build-logo.mjs
import { mkdirSync, writeFileSync } from 'node:fs';
import { markSVG, wordSVG, word, palettes } from '../src/brand/logo.mjs';

const out = 'public/brand';
mkdirSync(out, { recursive: true });
const svg = (w, h, body, title) =>
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" width="${w}" height="${h}" role="img" aria-label="${title}"><title>${title}</title>${body}</svg>\n`;

const PRINT = word('PRINT').width, PLACE = word('PLACE').width;

for (const [tone, p] of Object.entries(palettes)) {
  // Full logo: mark | divider | stacked wordmark + tagline
  const fx = 172, fullW = 424, mid = fx + PLACE / 2, tw = 206;
  writeFileSync(`${out}/logo-full-${tone}.svg`, svg(fullW, 214,
    markSVG(p, { height: 206 })
    + `<rect x="147" y="26" width="2.2" height="140" fill="${p.rule}"/>`
    + wordSVG('PRINT', p.body, p.accent, { x: fx, y: 46, cap: 48 })
    + wordSVG('PLACE', p.place, p.accent, { x: fx, y: 108, cap: 48 })
    + `<rect x="${mid - tw / 2 - 24}" y="193" width="16" height="1.6" fill="${p.rule}"/><rect x="${mid + tw / 2 + 8}" y="193" width="16" height="1.6" fill="${p.rule}"/>`
    + `<text x="${mid - tw / 2}" y="197" textLength="${tw}" lengthAdjust="spacing" font-family="'Google Sans','Helvetica Neue',Arial,sans-serif" font-size="8.6" fill="${p.tagline}">EVERYTHING FOR PRINTING SOLUTIONS</text>`,
    'PrintPlace — Everything for printing solutions'));

  // Compact horizontal (header): mark + one-line wordmark
  const cap = 40, s = cap / 48, hx = 84, gap = 18;
  const cw = hx + PRINT * s + gap + PLACE * s;
  writeFileSync(`${out}/logo-horizontal-${tone}.svg`, svg(Math.ceil(cw), 100,
    markSVG(p, { height: 100 })
    + wordSVG('PRINT', p.body, p.accent, { x: hx, y: 30, cap })
    + wordSVG('PLACE', p.place, p.accent, { x: hx + PRINT * s + gap, y: 30, cap }), 'PrintPlace'));

  // Standalone mark
  writeFileSync(`${out}/mark-${tone}.svg`, svg(132, 206, markSVG(p, { height: 206 }), 'PrintPlace'));
}

// Favicon: dark mark on a jade tile (readable on light and dark browser chrome)
const fav = svg(64, 64, `<rect width="64" height="64" rx="14" fill="#0f2622"/>` + markSVG(palettes.dark, { x: 32 - (132 * 52 / 206) / 2 + 2, y: 6, height: 52 }), 'PrintPlace');
writeFileSync('public/favicon.svg', fav);
writeFileSync(`${out}/favicon.svg`, fav);
console.log('logo files written:', 'full/horizontal/mark × light/dark + favicon');
