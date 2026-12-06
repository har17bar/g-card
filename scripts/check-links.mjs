// Verifies every internal link and #anchor in the built site (dist/) resolves.
import { readFileSync, readdirSync, statSync, existsSync } from 'node:fs';
import { join } from 'node:path';
const files = [];
const walk = (d) => readdirSync(d).forEach((f) => { const p = join(d, f); statSync(p).isDirectory() ? walk(p) : p.endsWith('.html') && files.push(p); });
walk('dist');
const ids = (html) => new Set([...html.matchAll(/\sid="([^"]+)"/g)].map((m) => m[1]));
let bad = 0, checked = 0;
for (const f of files) {
  const html = readFileSync(f, 'utf8');
  for (const [, href] of html.matchAll(/\shref="([^"]+)"/g)) {
    if (/^(https?:|tel:|mailto:|viber:|data:)/.test(href) || href.endsWith('.svg') || href.endsWith('.xml')) continue;
    checked++;
    const [path, hash] = href.split('#');
    const target = path === '' ? f : join('dist', path, path.endsWith('/') ? 'index.html' : '');
    if (!existsSync(target)) { console.log(`✗ ${f}: ${href}`); bad++; continue; }
    if (hash && !ids(readFileSync(target, 'utf8')).has(hash)) { console.log(`✗ ${f}: ${href} (missing #${hash})`); bad++; }
  }
}
console.log(`${files.length} pages, ${checked} internal links checked, ${bad} broken`);
process.exit(bad ? 1 : 0);
