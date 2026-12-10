# Google Search Console — Tasks for Vape Shop Gurugram

Site: `https://www.vapestoregurugram.in`

> Compliance hold (10 December 2026): `SEO_INDEXABLE` is intentionally `false`.
> Do not submit `sitemap.xml` or request indexing until qualified Indian legal
> counsel confirms that the site's products, ordering flow, and advertising are
> lawful. The checklist below is retained only for a future, approved release.

This is the follow-up checklist for Google Search Console (GSC) after adding the
blog (`/blog`), the flavours hub (`/flavours`), contact/FAQ/policy pages, and the
expanded keywords. Code changes alone don't get a site ranked — GSC is how
Google actually discovers and tracks this new content, so work through this in
order.

---

## 1. Verify the property (skip if already done)

1. Go to [search.google.com/search-console](https://search.google.com/search-console).
2. Add property → **Domain** property (`vapestoregurugram.in`) is preferred over
   a URL-prefix property because it covers `http`, `https`, `www` and non-`www`
   in one place.
3. Verify via **DNS TXT record** (add the TXT record Google gives you at your
   domain registrar / DNS provider). This is the only verification method for
   Domain properties.
4. If you'd rather use a URL-prefix property instead (`https://www.vapestoregurugram.in`),
   verify via the **HTML tag** method or by uploading the HTML file — simpler if
   you don't have DNS access.

---

## 2. Submit the sitemap

1. In GSC, go to **Indexing → Sitemaps**.
2. Submit: `https://www.vapestoregurugram.in/sitemap.xml`
3. It currently lists ~60 URLs: homepage, shop, all 32 location pages, all
   product pages, the blog index + 12 posts, the flavours hub, contact, FAQ and
   4 policy pages.
4. You only submit the sitemap once — Google re-crawls it on its own schedule
   after that. You don't need to resubmit after every future content update.

---

## 3. Request indexing for the new pages (do this now, don't wait)

New pages can sit un-crawled for days/weeks if you just wait for Google. Use
**URL Inspection** (top search bar in GSC) and click **Request Indexing** for
each of these — this is the single highest-impact action on this list:

- `/blog`
- `/flavours`
- `/contact`
- `/faq`
- `/blog/best-vape-flavours-gurugram-2026`
- `/blog/how-to-order-vape-online-gurugram-whatsapp`
- `/blog/elf-bar-flavours-guide-raya-ice-king-fs18000`
- `/blog/aaok-high-puff-vape-guide-15000-to-90000`
- `/blog/disposable-vape-vs-pod-kit-which-to-choose`
- `/blog/vape-shop-near-cyber-city-cyber-hub-mg-road`
- `/blog/fruity-menthol-dessert-vape-flavour-guide`
- `/blog/beginners-guide-to-vaping-gurugram`
- `/blog/iget-vs-elf-bar-vs-aaok-comparison`
- `/blog/voopoo-drag-vs-argus-vape-kit-guide`
- `/blog/terea-iqos-iluma-heated-tobacco-guide`
- `/blog/cash-on-delivery-upi-vape-payment-guide`

GSC limits how many "Request Indexing" calls you can do per day — if you hit
the limit, just come back the next day and keep going down the list.

---

## 4. Check the Pages / Coverage report (after a few days)

Go to **Indexing → Pages**. Look for:

- **Indexed** count going up — confirms the new pages are actually getting in.
- **"Discovered – currently not indexed"** — means Google saw the URL (from
  the sitemap) but hasn't crawled it yet. Normal in the first 1–2 weeks for a
  new section like `/blog`; re-check after a week.
- **"Crawled – currently not indexed"** — Google crawled it but chose not to
  index it. If this happens to blog posts specifically, it's often a thin or
  duplicate-content signal — not expected here since every post has unique
  content, but worth checking if it shows up.
- Any **4xx/5xx errors** — shouldn't exist here since all routes are
  statically generated, but check anyway.

---

## 5. Enhancements (structured data)

Go to **Indexing → Enhancements** (or check individual URLs under
**URL Inspection → Enhancements**). The site emits:

- `BreadcrumbList` on location, blog and policy pages.
- `BlogPosting` (Article) on every blog post.
- `FAQPage` on blog posts, `/faq` and `/contact`.
- `Store` / `Product` schema on the homepage and product pages.

**Important caveat on FAQ rich results:** since August 2023 Google only shows
the FAQ rich snippet (the expandable Q&A block in search results) for
well-known, authoritative sites (mostly government/institutional). Our
`FAQPage` schema is still valid and helps AI-based search/LLM answers and
Google's general understanding of the page, but don't expect the visual FAQ
snippet in regular search results for this site — that's a Google-wide policy
change, not something fixable here.

If GSC reports any structured data **errors** (not just the FAQ note above),
screenshot them and we can fix the JSON-LD.

---

## 6. Performance report — track the keywords this work targets

Go to **Performance → Search results**, filter by query, and watch these over
the next 4–8 weeks (new pages take time to rank, this isn't instant):

- `vape shop gurugram`, `vape shop gurgaon`, `vape shop near me gurugram`
- `vape flavours gurugram`, `best vape flavours gurgaon`
- `online vape delivery gurugram`, `buy vape online gurugram`
- `elf bar flavours`, `aaok vape gurugram`, `iget vape gurugram`
- Area-specific: `vape shop cyber city`, `vape shop cyber hub`, `vape shop sohna road`, etc.

Filter by **Pages** too, to see which of the new blog posts / flavours hub
starts pulling impressions first — that tells you which topics to write more
content around later.

---

## 7. Mobile Usability & Core Web Vitals

Go to **Experience → Page Experience** (and the old **Mobile Usability**
report if still shown for your property). Since every page on this site uses
the same responsive CSS system, an issue here would likely affect many pages
at once — flag it and we'll fix the shared CSS rather than one page at a time.

---

## 8. Security & Manual Actions

Go to **Security & Manual Actions**. Should show "No issues detected." Check
this occasionally — it's the first place Google would flag anything (hacked
content, spam policy violations, etc.).

---

## 9. Ongoing — after every future content change

- New blog post added → use **URL Inspection → Request Indexing** on that one
  URL. No need to resubmit the whole sitemap.
- Sitemap updates automatically (it's generated from the code, via
  `src/app/sitemap.js`) — nothing to maintain manually there.

---

## Not GSC, but worth doing alongside it

- **Google Business Profile** — if there's a physical/registered business
  address, a GBP listing matters for local "near me" searches more than GSC
  does. Separate from this checklist, but ask if you want help setting it up.
- **Bing Webmaster Tools** — same sitemap URL works there; takes 10 minutes
  and is free incremental reach.
