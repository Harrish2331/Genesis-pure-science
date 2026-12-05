# SEO report — www.genesislifesciences.in

Prepared 5 December 2026. This covers what was audited, what was changed in
the code, and what Genesis must do by hand (Google accounts, Vercel settings,
content). No search engine can be made to rank a site; this work removes the
technical obstacles and gives Google clear, consistent signals about the
brand.

---

## 1. Problems identified

| # | Problem | Severity |
|---|---------|----------|
| 1 | **Every canonical URL, the sitemap, robots.txt, Open Graph URLs and structured data pointed to `genesis-pure-lifesciences.vercel.app`**, not the new domain. Google was being told the vercel.app copy is the real site. Cause: `NEXT_PUBLIC_SITE_URL` was never set, so the code fell back to the vercel.app address. | Critical |
| 2 | `genesis-pure-lifesciences.vercel.app` served a full duplicate of the site (HTTP 200) instead of redirecting. | High |
| 3 | No page had an Open Graph / Twitter image: each page's own `openGraph` metadata replaced the root share image. Links shared on WhatsApp, LinkedIn, etc. showed no picture. | Medium |
| 4 | The phrase **"Genesis Lifesciences"** (the domain name, and how people search) appeared nowhere on the site or in its metadata. Only "Genesis Pure Lifesciences" was used. | High (brand) |
| 5 | The homepage H1 was only the slogan ("Excellence In Every Molecule"), with no company name. | Medium |
| 6 | Several titles were generic ("Contact", "Insights", "Products", "Our Focus"). | Low |
| 7 | Filtered list pages marked `noindex` were also `nofollow`, so links on them were not followed. | Low |
| 8 | The WebSite schema declared a sitelinks SearchAction for `/search`, which robots.txt blocks (and which Google retired in 2024). robots.txt also carried a non-standard `Host:` line. | Low |
| 9 | Insights cover images were named `Screenshot 2026-11-19 082918.png` etc. | Low |
| 10 | No analytics integration. | — |

**Checked and already correct (no change needed):**
- `http://` → `https://` and apex `genesislifesciences.in` → `www` redirects: Vercel returns 308 permanent redirects with no loops.
- A unique `<title>`, meta description and **exactly one `<h1>`** on every public page (checked on all 12 page types).
- Breadcrumbs with BreadcrumbList schema on every inner page.
- Product schema on product pages and Article schema on Insights articles.
- Admin, internal APIs and search results are excluded from indexing. Prescription-only and placeholder products are `noindex` by design.
- A custom 404 page returns a real HTTP 404, with `noindex`.
- Favicon (`.ico` and 512px PNG), Apple touch icon, web manifest, `lang="en-IN"`.
- Images go through `next/image`: AVIF/WebP, responsive sizes, lazy loading below the fold, `priority` on hero images. Fonts are self-hosted with `display: swap`. Security headers are set.
- Images that leave `alt` empty are decorative or sit next to their own text label (partner logos beside the partner name, the intro animation emblem). Every content image has descriptive alt text.
- Pages are server-rendered HTML, so Google sees the full content without running JavaScript.

## 2. Changes implemented

### Canonical domain (fixes 1 and 2)
- `src/lib/env.ts`: new `PRODUCTION_ORIGIN = "https://www.genesislifesciences.in"`, used for every canonical, sitemap entry, robots.txt line and schema URL in production. `NEXT_PUBLIC_SITE_URL` can still override it.
- `next.config.ts`: `genesis-pure-lifesciences.vercel.app/*` now redirects permanently (308) to `https://www.genesislifesciences.in/*`, keeping the path and query. Preview deployments use other host names and are unaffected.

### Metadata (fixes 3, 6, 7)
- `src/lib/seo.ts`: every page now has an Open Graph and Twitter image: its own (products, articles, partners) or a 1200 × 630 brand card (`public/brand/genesis-og.png`). Share titles always carry the brand. `noindex` pages are now `noindex, follow`.
- New page titles and descriptions:

| Page | Title |
|------|-------|
| Home | Genesis Lifesciences \| Genesis Pure Lifesciences — Pharmaceutical Company, India |
| About | About Us — Indian Pharmaceutical Company \| Genesis Pure Lifesciences |
| Our Focus | Our Focus — Women's Health & General Medicine \| Genesis Pure Lifesciences |
| Products | Pharmaceutical Products \| Genesis Pure Lifesciences |
| Manufacturing | Manufacturing Partners & Quality \| Genesis Pure Lifesciences |
| Insights | Insights — Pharmaceutical Industry News \| Genesis Pure Lifesciences |
| Contact | Contact Us \| Genesis Pure Lifesciences |

Homepage description: *"Official website of Genesis Pure Lifesciences (Genesis Lifesciences), an Indian pharmaceutical company in women's health and general medicine. Explore our products."*

### Brand association (fixes 4 and 5)
- The homepage H1 now contains the company name. The "GENESIS PURE LIFESCIENCES" line above the slogan is part of the heading. It looks exactly the same: positions were measured before and after at 1440px and 390px.
- A new line at the start of the footer's small print: *"genesislifesciences.in is the official website of Genesis Pure Lifesciences (Genesis Lifesciences)."*
- The site-wide description now names both forms.

**Naming decision.** The logo, the website copy and the settings all name the company **Genesis Pure Lifesciences**, so that stays the primary name. **Genesis Lifesciences** (the domain, and the brand as you described it) is added everywhere search engines read names: the home title, descriptions, schema `alternateName`, and the footer line. If the registered or preferred name is "Genesis Lifesciences", tell us and the primary name can be switched.

### Structured data (JSON-LD)
- **Organization** (every page): name, `alternateName` ["Genesis Lifesciences", "Genesis Life Sciences"], description, URL, logo, image, email, telephone, `areaServed` India, `knowsAbout`, and the confirmed contact points. `legalName`, a postal address and `sameAs` social links are added automatically once they are confirmed in the dashboard. None was invented.
- **WebSite** (every page): name, `alternateName` (including genesislifesciences.in), description, `inLanguage` en-IN, publisher. The retired SearchAction is removed.
- **BreadcrumbList**: already present on all inner pages.
- **Product**: already present on public product pages. No price, rating or review is emitted, because none has been supplied. Google may therefore show these as ordinary results rather than product rich results; that is correct for a catalogue without prices.
- **Article**: present on Insights articles; `inLanguage` added.

### Sitemap and robots.txt
- `/sitemap.xml`: 54 URLs, all `https://www.genesislifesciences.in/...`. It covers pages, category views, public products, partner profiles and articles. Admin, search, drafts, placeholders and prescription-only products are excluded.
- `/robots.txt`: allows everything public, blocks `/admin`, `/api/admin/`, `/api/search` and `/search`, and lists the sitemap. The non-standard `Host:` line is removed. Preview deployments still serve "Disallow: /" and `noindex`.

### Google Analytics 4 (integration point)
- `src/components/Analytics.tsx` loads GA4 with `next/script` (`afterInteractive`, so it does not block rendering). It loads only when `NEXT_PUBLIC_GA_MEASUREMENT_ID` is set, only in production, and only on public pages (never the dashboard). There is a single tag, so no duplicate tracking. Page changes are tracked by GA4's enhanced measurement.
- The **Privacy Policy updates itself**: while GA is off it says no analytics cookies are used; once GA is on, that sentence is replaced by a paragraph that discloses Google Analytics. Have the new paragraph reviewed with the rest of the policy.

### Image SEO
- The three Insights covers were renamed descriptively:
  - `biocon-pertuzumab-biosimilar-ec-approval.png`
  - `oppi-cdsco-regulatory-data-exclusivity.png`
  - `us-fda-neladalkib-alk-lung-cancer-approval.png`

## 3. Files modified

- `src/lib/env.ts` — production origin; GA4 ID helper
- `src/lib/seo.ts` — default share image, brand names, schema
- `next.config.ts` — vercel.app → www redirect
- `src/app/robots.ts` — removed `Host:`
- `src/app/layout.tsx` — site description
- `src/app/(site)/page.tsx` — home title/description; brand inside H1
- `src/app/(site)/{about,our-focus,manufacturing,products,insights,contact}/page.tsx` — titles/descriptions
- `src/app/(site)/privacy-policy/page.tsx`, `src/content/legal.ts` — analytics-aware policy
- `src/components/Analytics.tsx` (new), `src/components/layout/SiteChrome.tsx` — GA4
- `src/components/layout/Footer.tsx` — official-website line
- `src/content/seed.ts`, `public/insights/*` — image renames
- `public/brand/genesis-og.png` (new) — share card

## 4. Performance

The site was already built for Core Web Vitals: static/ISR pages served from Vercel's edge, `next/image` with AVIF/WebP and exact `sizes`, priority-loaded hero images, self-hosted fonts with no layout shift, no third-party scripts, and minimal dependencies (seven). This pass added nothing render-blocking: the only new script, GA4, loads after the page is interactive and only once you enable it. No design-changing optimisation was made.

The largest remaining cost is the homepage's animated 3D DNA scene. If PageSpeed Insights reports a weak mobile score after launch, deferring that scene on phones is the next lever. That would be a design decision.

Verified with a production build on 5 December 2026: typecheck, lint and 35/35 tests pass. All key pages return 200, unknown URLs return 404, and the vercel.app host redirects with 308.

---

## 5. Manual tasks for Genesis

### A. Deploy
1. Commit and push these changes. Vercel deploys automatically.
2. After deploying, open `https://www.genesislifesciences.in/robots.txt` and `/sitemap.xml` and confirm they show `www.genesislifesciences.in`, not vercel.app.

### B. Google Search Console (only you can do this: it needs your Google account)
1. Go to <https://search.google.com/search-console> and click **Add property**.
2. Choose **Domain** and enter `genesislifesciences.in`. This covers www, the apex domain, http and https together.
3. Google shows a **TXT record**. Add it in the DNS settings of your domain registrar, or in Vercel → Domains if Vercel manages the DNS. Wait a few minutes, then click **Verify**.
   - *Alternative:* choose **URL prefix** `https://www.genesislifesciences.in/` → **HTML tag** method. Copy only the `content="…"` value, add it in Vercel as the environment variable `GOOGLE_SITE_VERIFICATION` (Production), redeploy, then click Verify. The site already outputs the tag when this variable is set.
4. **Sitemaps** → submit `sitemap.xml`.
5. **URL Inspection** → enter `https://www.genesislifesciences.in/` → **Request indexing**. Repeat for /about, /products and /contact.
6. You do **not** need Search Console's "Change of Address" tool for the old vercel.app address: its permanent redirects to www already tell Google where the site lives.

Indexing usually takes days to a few weeks. Brand searches typically start showing the official site first once it is indexed, but Google does not guarantee any ranking.

### C. Google Analytics 4
1. At <https://analytics.google.com>: **Admin → Create → Property** ("Genesis Lifesciences", India, INR) → **Web stream** for `https://www.genesislifesciences.in`.
2. Copy the **Measurement ID** (`G-XXXXXXXXXX`).
3. In Vercel → Project → Settings → **Environment Variables**, add `NEXT_PUBLIC_GA_MEASUREMENT_ID` = that ID, scope **Production**, then **redeploy**. This must be a redeploy, because the ID is built into the pages.
4. Have the privacy-policy analytics paragraph reviewed. It appears automatically once GA is on.
5. Optional: in Search Console, link GA4 (Settings → Associations).

### D. Information only Genesis can supply (the site uses it automatically once confirmed in the dashboard at /admin → Settings)
- **Registered legal name** (e.g. "… Private Limited"). It goes into the Organization schema and the footer copyright.
- **Office address** (currently unconfirmed). Confirming it adds a PostalAddress to the schema and shows it on the Contact page.
- **Official social profiles** (LinkedIn, Instagram, etc.), if any. These become `sameAs` links, which strongly help Google connect the brand to the website.
- **Google Business Profile**: if Genesis has a physical office that receives visitors, create one at <https://business.google.com> using the exact name and the website URL. It is the strongest single signal for brand searches in India.

### E. Other recommended steps
- Get the website linked from places that already mention Genesis: manufacturing partners' websites, distributor listings, IndiaMART/TradeIndia profiles, LinkedIn company page, email signatures. Links from real business partners help brand ranking most.
- Use the same name and the URL `https://www.genesislifesciences.in` everywhere (business cards, product packs, listings).
- Run <https://pagespeed.web.dev> on the homepage after deploying and share the mobile result if it is below 80.
- Test structured data at <https://search.google.com/test/rich-results> (homepage and a product page).

---

## 6. Keyword strategy

Only terms that match what Genesis actually does (a pharmaceutical marketing company in women's health and general medicine, working with contract manufacturers).

| Group | Keywords | Where they are targeted |
|-------|----------|-------------------------|
| Brand | genesis lifesciences · genesis pure lifesciences · genesis lifesciences india · genesis lifesciences official website · genesis life sciences | Home title, description, H1, schema names, footer |
| Company type | pharmaceutical company india · indian pharmaceutical company · pharma company women's health | Home, About |
| Therapy area | women's health products · women's health pharmaceutical · general medicine products · nutraceutical tablets for women | Our Focus, Products, category pages |
| Product names | Femulet, Ferrin-XT, Luna 35, Zyfolic, Florabet-LL, Proluvia-AQ … (each product's own name and composition) | Product pages, by their own titles |
| Partnership | pharmaceutical manufacturing partners · third-party pharma manufacturing · pharma distribution enquiry | Manufacturing, Contact |
| Industry news | pharma regulatory news india · biosimilar approvals · CDSCO updates | Insights |

Deliberately **not** targeted: terms for products or therapy areas Genesis doesn't sell, "manufacturer" claims (Genesis works with partner plants), or medical-condition treatment queries that would require clinical claims.

## 7. Content recommendations (not published — need Genesis review)

No articles or claims were written or published as part of this work. Ideas for future Insights articles, each to be written or reviewed by a qualified person, citing sources:
1. An explainer on folic acid and preconception nutrition: why it matters and what Indian guidelines recommend (relevant to the Zyfolic and Femulet range).
2. How Genesis selects and audits manufacturing partners: quality systems and certifications (partners' real certificates only).
3. Understanding nutraceuticals vs. medicines in India (FSSAI vs. CDSCO). Educational, no product claims.
4. Regular regulatory round-ups (CDSCO notices, NPPA pricing updates), continuing the existing Insights format.
5. An "About Genesis" story page with founding year, team and locations, once Genesis supplies these facts. This is the strongest content for brand searches.

Content improvements on existing pages, pending Genesis's input:
- **About:** add verifiable company facts (year established, registered office, leadership). Brand searches reward a clear "who we are".
- **Products:** give every product a unique meta description (some reuse composition text). Product pages are the main non-brand entry point.
- **Insights articles:** add a short custom meta description (≈150 characters) per article in the dashboard. Current descriptions are the full summary and get truncated in results.
