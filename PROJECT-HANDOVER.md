# Project Handover — SEO Compliance Hold

**Project:** VapeGurugram  
**Repository:** `mynexasolutions-spec/VapeGurugram`  
**Branch:** `main`  
**Handover date:** 13 December 2026  
**Work completed in:** commit `dfb716e75e2601fd3e4052a49eaf0fa86e04f668`  
**Commit subject:** `seo: add compliance-first technical audit hardening`

---

## 1. What was completed

The project received a compliance-first SEO and technical audit. The latest commit did not redesign or replace the existing storefront. It retained the visual design and WhatsApp/cart flow while preventing the commercial vape content from being indexed by search engines.

The main work covered:

- Added a central SEO indexing switch.
- Applied `noindex, nofollow` to the website by default.
- Disabled structured-data output while indexing is disabled.
- Disabled sitemap publication and sitemap advertisement.
- Converted canonical URLs to absolute production-domain URLs.
- Removed the global meta-keywords list.
- Prevented search and sort variants of `/shop` from being indexed.
- Added an SEO audit report and a Google Search Console setup guide.
- Verified the build and key production responses.

---

## 2. Current SEO state

The indexing state is controlled in [src/data/site.js](/C:/Users/KIIT/Desktop/Nexa_Soln/Project-38/VapeGurugram/src/data/site.js):

```js
export const SEO_INDEXABLE = false;
```

This is intentionally set to `false`.

When `SEO_INDEXABLE` is `false`:

- Global metadata emits `noindex, nofollow`.
- Search engine-specific metadata emits `noindex, nofollow`.
- The homepage does not emit FAQ JSON-LD.
- Product, landing, location, blog, and listing structured data is gated off.
- The global Store JSON-LD is gated off.
- `/sitemap.xml` returns an empty sitemap.
- `/robots.txt` does not advertise a sitemap.
- `/shop?q=...` and `/shop?sort=...` remain non-indexable.

The site is still allowed to be crawled so that Google can discover and observe the no-index directives. Do not add a blanket `Disallow: /` rule in `robots.txt` while the current hold is active.

The sitemap and structured-data generation are ready to be enabled later. They must not be enabled until the business and content are legally and factually approved.

---

## 3. Changes made in the latest commit

### Central site configuration

The [src/data/site.js](/C:/Users/KIIT/Desktop/Nexa_Soln/Project-38/VapeGurugram/src/data/site.js) file now contains:

- `SEO_INDEXABLE`
- `SEO_ROBOTS`
- Absolute canonical URL generation
- The production URL fallback
- Social image handling
- Safe JSON-LD serialization

The production host is currently:

```text
https://www.vapestoregurugram.in
```

This can be overridden through `NEXT_PUBLIC_SITE_URL`.

### Global metadata

The [src/app/layout.js](/C:/Users/KIIT/Desktop/Nexa_Soln/Project-38/VapeGurugram/src/app/layout.js) root metadata was changed to neutral site-information copy:

- Title: `Vape Shop Gurugram | Site Information`
- Description: `Information about Vape Shop Gurugram. Product availability and services are subject to applicable law.`

The previous large global keyword list was removed. Meta keywords were removed because they do not provide a meaningful Google ranking benefit and the old list encouraged keyword stuffing.

### Canonicals

The canonical helper now produces absolute URLs instead of relative paths.

Examples:

```text
https://www.vapestoregurugram.in/
https://www.vapestoregurugram.in/shop
https://www.vapestoregurugram.in/product/<slug>
```

Confirm that the non-`www` host redirects to the `www` production host and that both hosts use the same canonical policy.

### Sitemap

The [src/app/sitemap.js](/C:/Users/KIIT/Desktop/Nexa_Soln/Project-38/VapeGurugram/src/app/sitemap.js) includes homepage, shop, policy, blog, location, landing, category, and product routes when `SEO_INDEXABLE` is enabled.

While the hold is active, it returns an empty sitemap.

Do not submit the sitemap to Google Search Console until indexing is legally approved.

### Robots

The [src/app/robots.js](/C:/Users/KIIT/Desktop/Nexa_Soln/Project-38/VapeGurugram/src/app/robots.js) file allows crawling but omits the sitemap URL while indexing is disabled.

### Structured data

JSON-LD output was gated in the layout and across:

- Homepage
- Shop and category pages
- Product pages
- Blog index and blog posts
- Location and landing pages
- Flavours, FAQ, and contact pages
- Product, Store, FAQ, Article, ItemList, and Breadcrumb structures

The structured data must be re-reviewed after enabling indexing. It should match verified visible content and must not contain unsupported claims.

### Search and sort URLs

The [src/app/shop/page.js](/C:/Users/KIIT/Desktop/Nexa_Soln/Project-38/VapeGurugram/src/app/shop/page.js) explicitly sets `noindex, nofollow` for:

- `/shop?q=...`
- `/shop?sort=az`
- `/shop?sort=za`

Category and normal shop URLs still inherit the central SEO robots state.

---

## 4. Documentation added

### SEO audit report

[SEO-AUDIT-REPORT.md](/C:/Users/KIIT/Desktop/Nexa_Soln/Project-38/VapeGurugram/SEO-AUDIT-REPORT.md)

This contains:

- Executive compliance summary
- Google Search Console baseline
- Before-and-after SEO state
- Technical metadata findings
- Sitemap and robots findings
- Structured-data findings
- Core Web Vitals checklist
- Validation performed
- Required next actions
- Reference links

### Google Search Console guide

[GSC-SETUP-GUIDE.md](/C:/Users/KIIT/Desktop/Nexa_Soln/Project-38/VapeGurugram/GSC-SETUP-GUIDE.md)

The guide includes the original property setup and sitemap steps. It now begins with a compliance hold notice.

Do not follow the earlier instructions to submit the sitemap or request indexing until legal approval is documented.

---

## 5. Search Console baseline

The supplied 1-7 December 2026 Search Console screenshot reported:

| Metric | Value |
| --- | ---: |
| Clicks | 96 |
| Impressions | 1,740 |
| CTR | 5.5% |
| Average position | 9.2 |

This is a 7-day baseline, not a post-change result.

Notable query examples included:

- `vape shop gurgaon`
- `vape shop gurugram`
- `vape store gurgaon`
- `vape gurgaon`
- `vape store gurugram`
- `vape in gurgaon`
- `gurgaon vape shop`
- `vape near me`
- `vape price in gurgaon`
- `vape shop near me`

These queries indicate commercial search demand, but they must not be turned into an indexing or landing-page expansion plan until the underlying business activity is lawful.

The screenshots did not provide:

- Page-level attribution
- Per-query position
- Indexation state
- Manual action details
- CWV field data

Those values should be exported when Search Console access is available.

---

## 6. Validation performed

The commit was validated with:

```powershell
npm.cmd run build
npm.cmd run lint
```

### Build result

The build passed and generated 76 static pages.

### Smoke-test result

The following routes were checked:

- `/`
- `/shop`
- `/product/<slug>`
- `/robots.txt`
- `/sitemap.xml`

Results:

- HTML output contained `noindex, nofollow`.
- JSON-LD was absent during the hold.
- `/robots.txt` did not advertise a sitemap.
- `/sitemap.xml` returned valid empty XML.

### Lint result

`npm.cmd run lint` still reports existing issues in:

- [src/app/CartContext.js](/C:/Users/KIIT/Desktop/Nexa_Soln/Project-38/VapeGurugram/src/app/CartContext.js)
- [src/app/HeroImageSlider.js](/C:/Users/KIIT/Desktop/Nexa_Soln/Project-38/VapeGurugram/src/app/HeroImageSlider.js)
- [src/app/Header.js](/C:/Users/KIIT/Desktop/Nexa_Soln/Project-38/VapeGurugram/src/app/Header.js)

These were not introduced by the SEO commit and were not changed.

There are no automated SEO-specific lint failures introduced by this work.

---

## 7. Compliance and content risks

### Legal status

The audit is based on the India e-cigarette restrictions described in `SEO-AUDIT-REPORT.md`, but this repository does not contain a qualified legal opinion.

Before changing `SEO_INDEXABLE` to `true`, obtain legal advice covering:

- Sale of electronic cigarettes
- Import and distribution
- Storage and transport
- Online ordering
- Delivery
- Paid and organic advertising
- Product descriptions
- Payment methods
- Audience targeting
- Applicable state and central requirements

### Claims requiring verification

The existing visible UI contains commercial claims that must be supported or removed, including:

- “#1 trusted vape store”
- “100% authentic”
- “30-40 minute delivery”
- “24/7”
- “Fastest”
- Exact puff counts
- Availability and opening hours
- COD and UPI availability

Evidence should be available for each claim that remains.

### Address and business details

The site address currently contains a TODO in [src/data/site.js](/C:/Users/KIIT/Desktop/Nexa_Soln/Project-38/VapeGurugram/src/data/site.js):

```text
DLF Cyber City, DLF Phase 2
Gurugram
Haryana
122002
```

Confirm the exact business address and ensure it matches:

- The visible website
- Google Business Profile
- Schema
- Contact information
- Shipping policies
- Returns and refunds
- Other official listings

### Structured data

Do not enable JSON-LD immediately after changing `SEO_INDEXABLE`. Before release:

- Verify the actual address and phone number.
- Replace or remove unsupported 24/7 Store opening hours.
- Verify Product and Offer availability.
- Verify prices.
- Verify delivery claims.
- Verify FAQ answers.
- Remove schema that has no matching visible content.

---

## 8. Safe next-step checklist

Use this checklist before any search-indexing release.

### A. Legal approval

- [ ] Obtain documented Indian legal advice.
- [ ] Confirm the exact scope of permitted activity.
- [ ] Confirm whether commercial vape advertising is prohibited or restricted.
- [ ] Confirm that the order and delivery workflow is compliant.
- [ ] Archive the approval with the project's release documents.

### B. Content and claims

- [ ] Remove or rewrite prohibited promotional content.
- [ ] Verify and correct address, phone, opening hours, and operating area.
- [ ] Verify product authenticity claims.
- [ ] Verify stock and in-stock status.
- [ ] Verify puff counts and product descriptions.
- [ ] Verify delivery timing and geographic coverage.
- [ ] Verify COD and UPI availability.
- [ ] Remove unsupported rankings or “#1” statements.
- [ ] Add accurate age, safety, and consumer disclosures where required.

### C. Technical preparation

- [ ] Set `NEXT_PUBLIC_SITE_URL` to the correct production host.
- [ ] Confirm HTTP redirects to the canonical host.
- [ ] Confirm HTTPS certificate coverage.
- [ ] Run `npm.cmd run build`.
- [ ] Run `npm.cmd run lint` and assess unrelated existing failures.
- [ ] Review every generated page's metadata.
- [ ] Review JSON-LD against visible content.
- [ ] Remove or combine thin location and landing pages if necessary.
- [ ] Avoid doorway pages or repeated city variants.
- [ ] Define the intended set of indexable URLs.

### D. Enable indexing deliberately

When all approvals are complete:

1. Change `SEO_INDEXABLE` from `false` to `true`.
2. Review and reduce route metadata if the whole site should not be indexed.
3. Confirm `/robots.txt` includes the sitemap.
4. Confirm `/sitemap.xml` contains the approved URLs.
5. Run the build and smoke tests again.
6. Deploy.
7. Request a recrawl in Google Search Console.
8. Submit the sitemap only for approved indexable URLs.
9. Start with a small set of strong URLs if possible.
10. Record a new 28-day Search Console baseline.

Do not enable all pages simply because the sitemap generator contains them. The intended indexable URL set should be defined explicitly before release.

---

## 9. How to resume work

### Start local development

```powershell
cd C:\Users\KIIT\Desktop\Nexa_Soln\Project-38\VapeGurugram
npm.cmd run dev
```

Open `http://localhost:3000`.

### Build

```powershell
npm.cmd run build
```

### Lint

```powershell
npm.cmd run lint
```

### Check SEO output locally

After starting the app:

```text
http://localhost:3000/
http://localhost:3000/shop
http://localhost:3000/robots.txt
http://localhost:3000/sitemap.xml
```

In browser developer tools, confirm:

- The rendered HTML contains `noindex, nofollow` while the hold is active.
- No JSON-LD Store, FAQ, Product, Article, or ItemList markup is emitted.
- `/robots.txt` has no sitemap entry.
- `/sitemap.xml` is empty.

### Check the repository

```powershell
git --no-pager status
git --no-pager log -3 --oneline
```

The latest SEO commit is:

```text
dfb716e seo: add compliance-first technical audit hardening
```

---

## 10. Monitoring after a future approved release

Do not compare future results against the 7-day baseline.

After enabling indexing, create a new baseline covering at least 28 days and track:

- Clicks
- Impressions
- CTR
- Average position
- Indexed page count
- Sitemap submissions
- Manual actions
- Coverage errors
- 404 and 5xx errors
- Mobile and desktop Core Web Vitals

Core Web Vitals targets:

| Metric | Target |
| --- | --- |
| LCP | 2.5 seconds or less |
| INP | 200 milliseconds or less |
| CLS | 0.1 or less |

Use deployed-host field data where available. Do not make pass/fail Core Web Vitals claims from build output alone.

---

## 11. Important boundaries

- This work is a technical risk-control implementation, not legal advice.
- Indexing has been disabled because the legal status and advertising restrictions were not confirmed.
- The existing storefront functionality and UI were intentionally preserved.
- No claim has been added or verified by this SEO commit.
- Existing lint failures are unrelated and should be handled separately.
- Future SEO enablement requires fresh legal, factual, technical, and content review.
