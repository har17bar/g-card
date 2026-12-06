# PrintPlace — Launch Plan

Status as of **2026-12-06**. Nothing is committed, deployed, or changed in DNS yet.

## 1. Production-readiness status

| Area | Status |
|---|---|
| Website (28 static pages: 9 per language, plus a 404) | ✅ Complete |
| Visual design and responsive layouts (desktop, tablet, mobile) | ✅ Complete and reviewed |
| Build, accessibility, SEO, security, performance | ✅ Verified (see §2) |
| Business content | ⚠️ Placeholders remain and need owner confirmation (see §3, §4) |
| Hosting and DNS | 🟡 Zone ready in the new **PrintPlace** Cloudflare account (pending); email records verified identical. Pages project deferred until publication is approved. Nameservers not changed (see §5, §6) |

**Summary:** the website is technically ready. Launch depends on the owner confirming the business facts, a small copy pass, and a careful DNS move that keeps the existing **Microsoft 365 email** working.

## 2. Latest verification results

These are from the final production build. None of them have been re-run since.

- **Build:**
  - `npm run build`: 28 pages, 0 type errors, 0 warnings. There is one hint: the unused `numbered` prop in `Visit.astro`, which is harmless and left as it is by decision.
  - Link check: 1,169 internal links and anchors, 0 broken.
- **Page QA** (27 pages × desktop 1440 and mobile 390, run against the production build with CSP enforced):
  - 0 console errors and 0 CSP violations.
  - No horizontal overflow.
  - Exactly one `<h1>` per page.
  - Valid JSON-LD on every page.
  - 4 `hreflang` links per page (hy, ru, en, x-default).
  - Every page has a unique title and meta description.
  - All WhatsApp and phone links use the confirmed number format.
- **Accessibility:** axe-core (WCAG 2.0/2.1 A and AA, plus best practices) reports 0 violations on all 27 pages. Reduced-motion mode was checked.
- **Performance** (mobile, 4× CPU throttle, about 1.6 Mbps with 150 ms latency):
  - Largest Contentful Paint 0.5–1.0 s.
  - Layout shift (CLS) about 0.00 everywhere, after the font-preload fix. The Armenian contact page measured 0.034 before that fix.
  - No JavaScript bundles; about 19 KB of gzipped CSS.
  - Pages transfer 225–375 KB, mostly fonts (only the needed scripts are loaded).
- **Security:**
  - A Content Security Policy with hashed scripts.
  - `public/_headers` sets HSTS, nosniff, Referrer-Policy, Permissions-Policy and frame blocking.
  - `npm audit`: 0 vulnerabilities.
- **Screenshots:** `screenshots/review/` (git-ignored) holds 55 images covering every page in all three languages at desktop and mobile. They were captured just before the final small refinement to the entrance illustration.

## 3. Launch blockers vs. optional improvements

### Blockers (must be done before going live)

1. **Owner confirms the published facts:**
   - both phone numbers, and which one has WhatsApp (currently +374 43 66 96 90);
   - the address wording;
   - the product list.
2. **Native-speaker review** of the Armenian copy, then the Russian and English copy.
3. **Remove the "Website in development" footer label.** It is `footer.prototype` in `src/i18n/ui.ts`; a one-line change.
4. **Move DNS without breaking email** (§6). Microsoft 365 email records must exist in the new zone *before* the nameservers change.
5. **Deploy:** commit and push the code, then connect it to Cloudflare Pages (§5).

### Strongly recommended before launch (small)

- **Opening hours.** The site currently shows "To be confirmed".
- **The original vector logo file, if one exists.** The site now uses the owner's logo as a **flat vector approximation**, rebuilt from the supplied raster image (`src/brand/logo.mjs`; files in `public/brand/`). An original AI/SVG/PDF would allow an exact match.

### Optional future improvements

- Real product photography and a portfolio of real work (requires client permission).
- Google Business Profile; add the website link to the Yandex Maps, 2GIS and Spyur listings; update the Instagram bio link.
- Product specifications, prices, and a list of materials for UV printing.
- Cloudflare Web Analytics, which is cookieless and enabled with one click in Pages.
- A business email shown on the site. A domain mailbox may already exist; see §6.

## 4. Required from the business owner

1. Confirmation of the phone numbers, which number has WhatsApp, and whether 010 50 52 50 is still in use.
2. Opening hours, including weekends and holidays.
3. The original logo source file (SVG, AI, PDF or CDR), if one exists, plus the exact brand colours. The current flat version is an approximation of the supplied image.
4. The confirmed list of products and services, including whether plastic cards are still a core line.
5. A business email to publish. **Also: who administers the Microsoft 365 account for printplace.am?** (see §6)
6. Approval of the Armenian copy, and a native reviewer for Russian and English.
7. Later: real photos, client permission to show their work, and permission to quote specific reviews.

## 5. Cloudflare Pages configuration

**Status: deferred.** The project has not been created. Cloudflare's docs don't confirm that creating a Git-connected project avoids an initial build, so it will be created only when publication is approved. Creating it *is* the publication step to `printplace.pages.dev`.

1. **The code is already on GitHub:** `har17bar/g-card`, branch `feature/printplace-v2`, commit `cf52962`. Either merge into `master` first, or use the feature branch as the production branch.
2. **Create the project (on approval):** dashboard → **PrintPlace** account → *Workers & Pages* → *Create* → *Pages* → *Import an existing Git repository* → authorize GitHub for `har17bar/g-card` → select the repository.
3. **Build settings:**

| Setting | Value |
|---|---|
| Framework preset | Astro |
| Production branch | `master` (or `feature/printplace-v2`) |
| Build command | `npm run build` |
| Build output directory | `dist` |
| Environment variable | `NODE_VERSION` = `24.23.0` (Astro 7 needs Node ≥ 22.23.4; also pinned in `.nvmrc`) |

4. **Check the preview.** Every push gets a preview URL (`*.pages.dev`); check the site there first. `public/_headers` is applied automatically.
5. **Add custom domains** only after the zone is active (§6, step 5): *Pages project* → *Custom domains* → add `printplace.am`, then `www.printplace.am`.
6. **Redirect `www` to the bare domain:** *Rules* → *Redirect Rules* → `www.printplace.am/*` → `https://printplace.am/${1}`, 301.
7. **Turn on "Always Use HTTPS"** under *SSL/TLS* → *Edge Certificates*.

No `wrangler` configuration, Workers, databases or other services are needed.

## 6. DNS migration plan

### Audit (read-only, 2026-12-06)

- **Registrar:** name.am. The domain expires **2027-07-05** and is registrar-locked.
- **Nameservers:** `khalid.ns.cloudflare.com` and `lia.ns.cloudflare.com`. These belong to the old Cloudflare account, which we assume we cannot access. The parent zone's NS TTL is 43,200 s (12 h).
- **DNSSEC:** not enabled; the `.am` registry has no DS record for the domain. This means **there is no DS record to remove**, which is the most common cause of outages during this kind of move.
- **Website:** no records. The bare domain has no A/AAAA record and `www` does not exist, so there is no website downtime risk.
- **No wildcard record.**
- **Email: a live Microsoft 365 setup**, which must be preserved exactly:

| Type | Name | Value | TTL |
|---|---|---|---|
| MX | `@` | `printplace-am.mail.protection.outlook.com` (priority 0) | 3600 |
| TXT | `@` | `v=spf1 include:spf.protection.outlook.com ~all` | 3600 |
| TXT | `_dmarc` | `v=DMARC1;p=quarantine;rua=mailto:root@printplace.am;ruf=mailto:root@printplace.am;` | 300 |
| CNAME | `autodiscover` | `autodiscover.outlook.com` | 3600 |
| CNAME | `selector1._domainkey` | `selector1-printplace-am._domainkey.printplace884.n-v1.dkim.mail.microsoft` | auto |
| CNAME | `selector2._domainkey` | `selector2-printplace-am._domainkey.printplace884.n-v1.dkim.mail.microsoft` | auto |
| CNAME | `enterpriseregistration` | `enterpriseregistration.windows.net` | auto |
| CNAME | `enterpriseenrollment` | `enterpriseenrollment-s.manage.microsoft.com` | auto |

**Limitation:** a zone cannot be listed in full without access to it. The table covers every apex record type and all common subdomains I probed (www, mail, webmail, ftp, Microsoft 365 and other DKIM names). There could be other, uncommon names. Ask the Microsoft 365 administrator to confirm the record list in their *Domains* settings.

### Current state (verified 2026-12-06)

- **Done:** `printplace.am` added to the **PrintPlace** account (`f5e170157c59ba22e5efdc9596c204c5`). Zone ID `bd0a3e5edd81f994dee0526824e9672f`, **Free** plan, status **pending**.
- **New nameservers:** **`maya.ns.cloudflare.com`** and **`nitin.ns.cloudflare.com`**. This is a different pair from the old `khalid`/`lia`, so the two zones don't conflict.
- **Email records:** all 8 Microsoft 365 records were imported, and they answer **identically** on `maya`, on `nitin`, and on the current authoritative `khalid`. That covers MX (priority 0), SPF, DMARC, autodiscover, both DKIM selectors, enterpriseregistration and enterpriseenrollment.
- **Fixed:** Cloudflare's import had set all 5 CNAMEs to **Proxied**. On an active zone that would break autodiscover and DKIM, and with DMARC `quarantine` mail could land in spam. All 5 are now **DNS only**. The API listing confirms the zone holds exactly 8 records with 0 proxied.
- **Note:** a pending zone doesn't proxy yet, so `dig` alone cannot reveal proxy status. Always check the *Proxy status* column in the dashboard (or the API).
- **No website records exist yet:** none for `@` or `www`.
- **Not changed:** the name.am nameservers, the old zone, Microsoft 365.
- To re-check at any time, `dig +short MX printplace.am @maya.ns.cloudflare.com` should match `dig +short MX printplace.am @khalid.ns.cloudflare.com`. Do the same for the other seven records in the table above.

### Steps

1. **Confirm the email situation with the owner.** Is `@printplace.am` email in active use, and who administers Microsoft 365?
2. ✅ **Zone created and records verified** (see above).
3. **On publication approval:** create the Pages project (§5) and check `printplace.pages.dev`.
4. **At name.am, replace the nameservers** with `maya.ns.cloudflare.com` and `nitin.ns.cloudflare.com`. Change nothing else, and keep the registrar lock on. Just before doing this:
   - re-run the record check;
   - confirm in the dashboard that every record shows **DNS only (grey cloud)**.
5. **Wait for Cloudflare to show the zone as *Active*.** This usually takes minutes to a few hours; allow up to 12 hours (the parent NS TTL). During the switchover both the old and the new zone serve identical email records, so mail keeps flowing.
6. **Verify email** once the zone is active:
   - `dig MX printplace.am +short` and `dig CNAME selector1._domainkey.printplace.am +short` return the values above;
   - send and receive a test message on an `@printplace.am` mailbox;
   - the Microsoft 365 admin centre shows the domain as healthy.
7. **Go live:** add the custom domains and the `www` redirect (§5, steps 5–7). Then check that `https://printplace.am` loads with a valid certificate, `www` redirects, and `/ru/` and `/en/` work.
8. **After launch:**
   - submit `https://printplace.am/sitemap-index.xml` to Google Search Console and Yandex Webmaster;
   - update the Instagram bio and the Yandex Maps listing with the website link;
   - turn on auto-renewal at name.am.

**Rollback:** if anything breaks before step 7, set the registrar nameservers back to `khalid.ns.cloudflare.com` / `lia.ns.cloudflare.com`. The old zone is still intact, and email recovers as resolvers refresh.

## 7. Git

- The website is committed as `cf52962` on `feature/printplace-v2` and pushed to `har17bar/g-card`. The repository is **public**.
- `master` is untouched.
- The local tag `legacy/g-card-2021` archives the old site and has **not** been pushed.
- No secret-like files were committed; `screenshots/`, `dist/` and `node_modules/` are ignored.

Commit message used:

```
Rebuild printplace.am as a static Astro site (HY/RU/EN)

Replace the 2020 G-CARD template with a new PrintPlace website:
- Astro 7 + TypeScript + Tailwind CSS v4, fully static output
- Armenian (default), Russian and English: home, products index,
  6 product pages, contact page and a trilingual 404
- "Emerald Proof" design system with HTML/CSS print-product mockups
  (illustrative sample designs only)
- SEO: hreflang, canonical URLs, sitemap, LocalBusiness/Service/
  Breadcrumb JSON-LD, per-locale Open Graph images
- CSP with hashed scripts, Cloudflare _headers, build-time link check
- Discovery and launch documentation in docs/

The legacy site is archived under the local tag legacy/g-card-2021.

Co-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>
```
