/**
 * PrintPlace logo — flat vector adaptation of the owner-supplied logo
 * (raster original with 3D/gradient effects; this is a hand-built APPROXIMATION,
 * not a trace of an original vector file).
 *
 * Single source of truth for every logo variant: the header component imports it,
 * and scripts/build-logo.mjs writes the static SVG files in public/brand/.
 */

// ---------- Mark: P with fountain-pen nib (viewBox 0 0 132 206) ----------
export const MARK_VIEWBOX = [0, 0, 132, 206];
export const markPaths = {
  crescent: 'M15 74C10 42 38 8 88 5C62 12 36 30 15 74Z',
  bowl: 'M18 70C22 40 40 14 70 11C100 8 124 20 126 48C128 76 100 100 60 108L64 101C92 92 110 72 108 52C106 40 96 39 82 40L56 41C44 42 30 52 18 70Z',
  stem: 'M44 46L70 46L60 108L34 108Z',
  nib: 'M38 120L58 118C62 126 64 132 64 140C54 164 36 184 23 202C21 180 15 160 6 142C14 132 26 124 38 120Z',
  nibHole: { cx: 36, cy: 144, r: 5.2 },
  nibSlit: 'M36 148L23 202',
};

// ---------- Wordmark: geometric caps, drawn as strokes ----------
const H = 48;  // cap height
const S = 9;   // stroke
const hs = S / 2;
const GAP = 10;

const glyph = {
  P: (w) => { const yb = H * 0.55, r = (yb - hs) / 2; return { w, d: `M${hs} ${H}V${hs}H${w - hs - r}A${r} ${r} 0 0 1 ${w - hs - r} ${yb}H${hs}` }; },
  R: (w) => { const yb = H * 0.55, r = (yb - hs) / 2; return { w, d: `M${hs} ${H}V${hs}H${w - hs - r}A${r} ${r} 0 0 1 ${w - hs - r} ${yb}H${hs}M${w * 0.5} ${yb}L${w - hs * 0.6} ${H}` }; },
  I: () => ({ w: S, d: `M${hs} 0V${H}` }),
  N: (w) => ({ w, d: `M${hs} 0V${H}M${w - hs} 0V${H}M${hs} 0L${w - hs} ${H}` }),
  T: (w) => ({ w, d: `M0 ${hs}H${w}M${w / 2} ${hs}V${H}` }),
  L: (w) => ({ w, d: `M${hs} 0V${H - hs}H${w}` }),
  A: (w) => ({ w, d: `M${hs} ${H}L${w / 2} 0L${w - hs} ${H}`, accent: `M${w / 2} ${H * 0.52}L${w / 2 + 7} ${H}H${w / 2 - 7}Z` }),
  C: (w) => { const r = 12; return { w, d: `M${w} ${hs}H${hs + r}A${r} ${r} 0 0 0 ${hs} ${hs + r}V${H - hs - r}A${r} ${r} 0 0 0 ${hs + r} ${H - hs}H${w}` }; },
  E: (w) => ({ w, d: `M${w} ${hs}H${hs}V${H - hs}H${w}M${hs} ${H / 2}H${w - 5}` }),
};
const k = 1.146; // PRINT letters are widened so PRINT and PLACE share one width (as in the original)
const WIDTHS = { PRINT: [38 * k, 40 * k, 0, 40 * k, 40 * k], PLACE: [38, 34, 44, 38, 36] };

/** Returns { width, d, accent } for a word set at the origin (cap height H). */
export function word(text) {
  let x = 0, d = '', accent = '';
  [...text].forEach((ch, i) => {
    const g = glyph[ch](WIDTHS[text][i]);
    d += g.d.replace(/([MLHVA])([^MLHVA]*)/g, (_m, cmd, args) => cmd + shift(cmd, args, x));
    if (g.accent) accent += g.accent.replace(/([MLHVZ])([^MLHVZ]*)/g, (_m, cmd, args) => cmd + shift(cmd, args, x));
    x += g.w + (i < text.length - 1 ? GAP : 0);
  });
  return { width: +x.toFixed(2), d, accent };
}
function shift(cmd, args, dx) {
  const n = args.trim().split(/[\s,]+/).filter(Boolean).map(Number);
  if (!n.length) return '';
  const f = (v) => +v.toFixed(2);
  if (cmd === 'H') return String(f(n[0] + dx));
  if (cmd === 'V') return String(f(n[0]));
  if (cmd === 'A') return [n[0], n[1], n[2], n[3], n[4], f(n[5] + dx), f(n[6])].join(' ');
  return n.map((v, i) => (i % 2 === 0 ? f(v + dx) : f(v))).join(' ');
}
export const CAP = H;
export const STROKE = S;

// ---------- Colourways (flat; derived from the original's greens) ----------
export const palettes = {
  dark: { body: '#f5f3ec', crescent: '#34d27b', nib: '#2cc9a6', place: '#3fd3a5', accent: '#1e9e6e', rule: '#34d27b', tagline: '#a9bdb6' },
  light: { body: '#121a1c', crescent: '#1f9d57', nib: '#178f76', place: '#1a7f5e', accent: '#34d27b', rule: '#1f9d57', tagline: '#5a6563' },
};

let uid = 0;
/** SVG markup for the mark, placed at (x, y) and scaled to `height`. */
export function markSVG(p, { x = 0, y = 0, height = 206 } = {}) {
  const s = height / MARK_VIEWBOX[3];
  const id = `ppnib${uid++}`;
  return `<g transform="translate(${x} ${y}) scale(${+s.toFixed(4)})">`
    + `<mask id="${id}" maskUnits="userSpaceOnUse" x="0" y="0" width="132" height="206"><path d="${markPaths.nib}" fill="#fff"/>`
    + `<circle cx="${markPaths.nibHole.cx}" cy="${markPaths.nibHole.cy}" r="${markPaths.nibHole.r}" fill="#000"/>`
    + `<path d="${markPaths.nibSlit}" stroke="#000" stroke-width="2.2" stroke-linecap="round"/></mask>`
    + `<path d="${markPaths.crescent}" fill="${p.crescent}"/>`
    + `<path d="${markPaths.bowl}" fill="${p.body}"/>`
    + `<path d="${markPaths.stem}" fill="${p.body}"/>`
    + `<rect width="132" height="206" fill="${p.nib}" mask="url(#${id})"/>`
    + `</g>`;
}

/** SVG markup for a word, at (x, y) top-left, scaled so cap height = `cap`. */
export function wordSVG(text, color, accentColor, { x = 0, y = 0, cap = H } = {}) {
  const w = word(text); const s = cap / H;
  const clip = `ppclip${uid++}`;
  return `<g transform="translate(${x} ${y}) scale(${+s.toFixed(4)})">`
    + `<clipPath id="${clip}"><rect x="-2" y="0" width="${w.width + 4}" height="${H}"/></clipPath>`
    + `<g clip-path="url(#${clip})"><path d="${w.d}" fill="none" stroke="${color}" stroke-width="${S}" stroke-linejoin="miter" stroke-miterlimit="10"/></g>`
    + (w.accent ? `<path d="${w.accent}" fill="${accentColor}"/>` : '')
    + `</g>`;
}

/** Standalone <svg> of the mark (for product mockups). */
export function markOnly(p) {
  return `<svg viewBox="0 0 132 206" aria-hidden="true" focusable="false" style="display:block;width:100%;height:auto">${markSVG(p, { height: 206 })}</svg>`;
}
/** Standalone <svg> of the one-line wordmark "PRINT PLACE" (for product mockups). */
export function wordmarkOnly(p) {
  const pw = word('PRINT').width, lw = word('PLACE').width, gap = 22;
  return `<svg viewBox="0 0 ${Math.ceil(pw + gap + lw)} 48" aria-hidden="true" focusable="false" style="display:block;width:100%;height:auto">`
    + wordSVG('PRINT', p.body, p.accent, { x: 0, y: 0, cap: 48 })
    + wordSVG('PLACE', p.place, p.accent, { x: pw + gap, y: 0, cap: 48 }) + `</svg>`;
}
