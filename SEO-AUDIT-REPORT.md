# SEO audit report

Date: 10 December 2026
Scope: Next.js source in `VapeGurugram/` plus the supplied Google Search Console screenshots

## Executive summary

The screenshots show real search demand, but the site is currently built to advertise and sell vape/e-cigarette products online. India’s Prohibition of Electronic Cigarettes Act, 2019 covers online sale and direct or indirect advertising of electronic cigarettes. The Ministry of Health and Family Welfare’s January 2025 advisory reiterates the restriction for ENDS, vapes, and similar nicotine-delivery devices.

Because the legal status of this business and its products was not supplied, the safe SEO decision is a compliance hold. The code now keeps the existing visual design and order flow, but does not expose the site to Google Search by default. This is a risk-control measure, not a legal opinion or a ranking tactic.

## Search Console baseline

The supplied screenshots show the Web search, 7-day view for 1–7 December 2026:

| Metric | Baseline |
| --- | ---: |
| Clicks | 96 |
| Impressions | 1,740 |
| CTR | 5.5% |
| Average position | 9.2 |

Visible query rows account for only part of the total report. Their implied CTRs are:

| Query | Clicks | Impressions | Implied CTR | Audit note |
| --- | ---: | ---: | ---: | --- |
| vape shop gurgaon | 15 | 205 | 7.3% | Largest visible demand; also the clearest commercial-intent risk |
| vape shop gurugram | 8 | 77 | 10.4% | Strong location variant |
| vape store gurgaon | 5 | 23 | 21.7% | High intent, low sample |
| vape gurgaon | 4 | 18 | 22.2% | High intent, low sample |
| vape store gurugram | 4 | 7 | 57.1% | Very low sample |
| vape in gurgaon | 3 | 46 | 6.5% | Opportunity only if lawful |
| gurgaon vape shop | 3 | 10 | 30.0% | Low sample |
| vape near me | 2 | 38 | 5.3% | Local intent; cannot be targeted with promotional SEO under the current legal hold |
| vape price in gurgaon | 2 | 6 | 33.3% | Low sample |
| vape shop near me | 1 | 31 | 3.2% | Weak snippet/intent match and legal risk |

The four requested phrases are present in the data, but the screenshots do not provide page-level attribution or per-query average position. That information must be exported from Search Console before making page-specific decisions.

## Before / after state

| Area | Before | After this pass |
| --- | --- | --- |
| Indexing | Global metadata allowed indexing; several policy pages explicitly overrode it to `index, follow` | `SEO_INDEXABLE = false`; all routes emit `noindex, nofollow` and remain crawlable so Google can see the directive |
| Sitemap | Included homepage, shop/category URLs, product URLs, landing pages, area pages, and blog URLs | Returns an empty valid sitemap while the compliance hold is active |
| `robots.txt` | Advertised the sitemap | Allows crawling but does not advertise a sitemap during the hold |
| Canonicals | Generated from relative paths via `metadataBase` | Generated as absolute URLs, using the configured production host |
| Meta keywords | Large global list plus route-level keyword lists | Removed from emitted page metadata; Google does not use the meta-keywords tag for ranking |
| Structured data | Store, Product/Offer, FAQ, Blog, ItemList, and contact markup were emitted | Structured data is gated off while indexing is disabled; the global Store markup is no longer presented by default |
| Query URLs | Search/sort variants were not explicitly non-indexable | `/shop?q=...` and `/shop?sort=...` are explicitly `noindex, nofollow` |
| Design/functionality | Existing UI and WhatsApp/cart flow | Unchanged |

There is no post-change Search Console performance yet. Google needs to recrawl the site, and the current no-index state is expected to reduce future organic impressions. It would be misleading to report a ranking improvement before a new 28-day Search Console period exists.

## Technical audit

### Metadata and canonicalization

- The canonical helper now emits absolute URLs.
- The configured default host is `https://www.vapestoregurugram.in`. Confirm that this is the single production host and that the non-`www` host redirects to it. The Domain property in Search Console can cover both hosts, but canonical and redirect policy must still agree.
- Meta descriptions and titles still exist for direct visitors and a future approved release, but the commercial pages are not indexable under the current hold.
- Meta keywords were removed because they add no Google ranking value and the previous implementation encouraged keyword stuffing.

### Indexing, sitemap, and robots

- `robots.txt` deliberately allows crawling. Blocking the routes in `robots.txt` would prevent Google from reliably seeing the `noindex` directive.
- The sitemap is empty while no pages are approved for search. Do not submit it in Search Console during the hold.
- If counsel later approves indexing, change `SEO_INDEXABLE` only after auditing the visible copy, order flow, products, claims, and structured data. Then generate and submit the sitemap and request indexing for a small set of approved URLs.

### Content and internal linking

The current site has many location, product, price, delivery, flavour, and brand pages. Several are programmatic variants of the same commercial intent, which creates both scaled-content risk and thin-page risk. The content also contains claims such as “#1”, “100% authentic”, 24/7 availability, fast delivery, and exact puff counts that need documentary support and legal review before being used as SEO copy.

The GSC terms suggest four natural topic clusters—Gurgaon/Gurugram shop intent, store intent, nearby intent, and price intent—but those clusters should not be expanded into landing pages unless the underlying business activity is lawful. Do not add repeated city lists, doorway pages, or exact-match anchor text blocks.

### Structured data

The previous global Store markup used a TODO address and asserted 24/7 opening hours. Product markup asserted an active offer and `InStock` availability. Those values are not safe to publish without verification, and the underlying product category has a legal advertising issue. Markup is therefore disabled with indexing until the content is approved.

### Mobile and Core Web Vitals

Static review found several positive implementation details: image dimensions are supplied to `next/image`, the hero slider uses responsive `srcset` candidates, and the CSS has mobile breakpoints. The build does not contain field data, Lighthouse results, or CrUX data, so no CWV pass/fail claim is possible from the screenshots.

Measure on the deployed host at the 75th percentile for mobile and desktop after legal approval:

- LCP: 2.5 seconds or less
- INP: 200 milliseconds or less
- CLS: 0.1 or less

The existing lint warnings about raw `<img>` usage and the existing React hook errors were not changed because they are unrelated to the SEO-only scope and fixing them could alter behavior. They should be handled in a separate performance/maintenance task.

## Validation performed

- `npm.cmd run build` — passed; 76 static pages generated.
- Production smoke test — passed for `/`, `/shop`, a product URL, `/robots.txt`, and `/sitemap.xml`.
- Verified HTML output contains `noindex, nofollow` and no JSON-LD while the hold is active.
- Verified sitemap output is a valid empty XML sitemap and `robots.txt` does not advertise it.
- `npm.cmd run lint` — existing failures remain in `CartContext.js`, `HeroImageSlider.js`, and `Header.js`; no SEO-specific lint regression was introduced.

## Required next steps before any SEO release

1. Obtain Indian legal advice on the products, storage, transport, online order flow, and all advertising claims.
2. Remove or rewrite any prohibited promotional content if counsel does not confirm an applicable lawful basis.
3. Verify the exact business address, phone, opening hours, product availability, authenticity claims, pricing, delivery claims, and age/consumer disclosures.
4. If approved, enable indexing deliberately, emit only markup that matches visible and verified content, submit the sitemap, and record a new 28-day Search Console baseline.
5. Compare clicks, impressions, CTR, position, indexed pages, manual actions, and CWV by device. Do not use the 7-day screenshot as an after-period.

## References

- [Prohibition of Electronic Cigarettes Act, 2019 — Ministry of Health and Family Welfare](https://ntcp.mohfw.gov.in/assets/document/The-Prohibition-of-Electronic-Cigarettes-Production-Manufacture-Import-Export-Transport-Sale-Distribution-Storage-and-Advertisement%29-Act-2019.pdf)
- [January 2025 advisory on online sale of tobacco products and e-cigarettes — Ministry of Health and Family Welfare](https://ntcp.mohfw.gov.in/assets/document/CIRCULAR-ADVISORY/Advisiory%20dated%2022.01.2025.pdf)
- [Google Search spam policies](https://developers.google.com/search/docs/essentials/spam-policies)
- [Google canonicalization guidance](https://developers.google.com/search/docs/crawling-indexing/consolidate-duplicate-urls)
- [Google sitemap guidance](https://developers.google.com/search/docs/crawling-indexing/sitemaps/build-sitemap)
- [Google robots meta tag guidance](https://developers.google.com/search/docs/crawling-indexing/robots-meta-tag)
- [Google structured data general guidelines](https://developers.google.com/search/docs/appearance/structured-data/sd-policies)
- [Web Vitals thresholds](https://web.dev/articles/vitals)
