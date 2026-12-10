import Link from 'next/link';
import { notFound } from 'next/navigation';
import ProductCard from '../ProductCard';
import { products } from '../../data/products';
import { landings, getLanding } from '../../data/landings';
import { SITE, SEO_INDEXABLE, OG_IMAGE, abs, canonical, categoryHref, shareImages, waLink, toJsonLd } from '../../data/site';
import { PinIcon } from '../Icons';

// Only the slugs listed in data/landings.js exist; anything else is a 404.
export const dynamicParams = false;

export function generateStaticParams() {
  return landings.map((l) => ({ landing: l.slug }));
}

export async function generateMetadata({ params }) {
  const { landing } = await params;
  const page = getLanding(landing);
  if (!page) return {};

  const url = `/${page.slug}`;
  return {
    title: { absolute: page.metaTitle },
    description: page.description,
    alternates: canonical(url),
    // openGraph/twitter replace the layout's values, so repeat the shared fields here.
    openGraph: {
      type: 'website',
      locale: 'en_IN',
      siteName: SITE.name,
      title: page.metaTitle,
      description: page.description,
      url: abs(url),
      images: shareImages([OG_IMAGE]),
    },
    twitter: {
      card: 'summary_large_image',
      title: page.metaTitle,
      description: page.description,
      images: shareImages([OG_IMAGE.url]),
    },
  };
}

export default async function LandingPage({ params }) {
  const { landing } = await params;
  const page = getLanding(landing);
  if (!page) notFound();

  const priceOf = (p) => Number(String(p.price).replace(/[^0-9]/g, '')) || 0;
  let pool = page.category ? products.filter((p) => p.category === page.category) : products;
  // Budget pages: only products at or under maxPrice, cheapest first.
  if (page.maxPrice) {
    pool = pool.filter((p) => priceOf(p) > 0 && priceOf(p) <= page.maxPrice).sort((a, b) => priceOf(a) - priceOf(b));
  }
  // Rotate the full list per page so each landing page shows a different set.
  const offset = page.category || page.maxPrice ? 0 : (landings.indexOf(page) * 5) % pool.length;
  const featured = [...pool.slice(offset), ...pool.slice(0, offset)].slice(0, page.maxPrice ? 12 : 8);
  const related = page.related.map(getLanding).filter(Boolean);
  const waText = page.whatsapp;

  // Price range per category, computed from the product list so it never goes stale.
  const priceRows = page.priceTable
    ? Object.entries(
        products.reduce((acc, p) => {
          const n = Number(String(p.price).replace(/[^0-9]/g, ''));
          if (!n) return acc;
          const r = acc[p.category] || { min: n, max: n, count: 0 };
          acc[p.category] = { min: Math.min(r.min, n), max: Math.max(r.max, n), count: r.count + 1 };
          return acc;
        }, {})
      )
    : [];
  const rupees = (n) => `Rs. ${n.toLocaleString('en-IN')}`;

  const breadcrumbLd = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: abs('/') },
      { '@type': 'ListItem', position: 2, name: `${page.h1} ${page.h1Span}`, item: abs(`/${page.slug}`) },
    ],
  };

  const faqLd = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: page.faqs.map((f) => ({
      '@type': 'Question',
      name: f.q,
      acceptedAnswer: { '@type': 'Answer', text: f.a },
    })),
  };

  return (
    <main className="ab-page loc-page">
      {SEO_INDEXABLE && SITE.url && <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: toJsonLd(breadcrumbLd) }} />}
      {SEO_INDEXABLE && <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: toJsonLd(faqLd) }} />}

      {/* Hero */}
      <section className="ab-hero loc-hero">
        <div className="ab-hero-glow" aria-hidden="true"></div>
        <div className="ab-container">
          <nav className="pd-breadcrumb" aria-label="Breadcrumb">
            <Link href="/">Home</Link>
            <span>/</span>
            <span className="current">{page.h1} {page.h1Span}</span>
          </nav>
          <span className="ab-pill"><PinIcon />{page.pill}</span>
          <h1 className="ab-title">
            {page.h1} <span>{page.h1Span}</span>
          </h1>
          <p className="ab-lead">{page.lead}</p>
          <div className="ab-btn-row">
            <a href={waLink(waText)} target="_blank" rel="noreferrer" className="ab-btn ab-btn-wa">
              Order on WhatsApp
            </a>
            <Link href="/shop" className="ab-btn ab-btn-primary">Shop All Vapes</Link>
          </div>
        </div>
      </section>

      {/* Price table (only on pages that set priceTable) */}
      {priceRows.length > 0 && (
        <section className="ab-container ab-section">
          <div className="ab-section-head">
            <span className="ab-kicker">Price Range</span>
            <h2 className="ab-h2">Vape Price List in Gurgaon</h2>
          </div>
          <div className="pd-panel loc-panel" style={{ overflowX: 'auto' }}>
            <table style={{ width: '100%', borderCollapse: 'collapse' }}>
              <thead>
                <tr>
                  <th style={{ textAlign: 'left', padding: '8px' }}>Brand / category</th>
                  <th style={{ textAlign: 'left', padding: '8px' }}>Price range</th>
                  <th style={{ textAlign: 'left', padding: '8px' }}>Products</th>
                </tr>
              </thead>
              <tbody>
                {priceRows.map(([cat, r]) => (
                  <tr key={cat}>
                    <td style={{ padding: '8px' }}>
                      <Link href={categoryHref(cat)}>{cat}</Link>
                    </td>
                    <td style={{ padding: '8px' }}>{r.min === r.max ? rupees(r.min) : `${rupees(r.min)} - ${rupees(r.max)}`}</td>
                    <td style={{ padding: '8px' }}>{r.count}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      )}

      {/* Products */}
      <section className="ab-container ab-section">
        <div className="ab-section-head">
          <span className="ab-kicker">Original &amp; Authentic</span>
          <h2 className="ab-h2">{page.productsHeading}</h2>
        </div>
        <div className="shop-product-grid loc-grid">
          {featured.map((p) => (
            <ProductCard key={p.slug} product={p} />
          ))}
        </div>
        <div className="ab-btn-row ab-btn-row-center loc-more">
          <Link href="/shop" className="ab-btn ab-btn-primary">View All Products</Link>
        </div>
      </section>

      {/* Main copy */}
      <section className="ab-container ab-section">
        <div className="pd-panel loc-panel">
          <h2>{page.panelTitle}</h2>
          {page.panel.map((text) => (
            <p key={text}>{text}</p>
          ))}
          <p>
            Message us at{' '}
            <a href={waLink(waText)} target="_blank" rel="noreferrer">{SITE.phoneDisplay}</a> on WhatsApp.
          </p>
        </div>
      </section>

      {/* FAQ */}
      <section className="ab-container ab-section">
        <div className="ab-section-head">
          <span className="ab-kicker">FAQ</span>
          <h2 className="ab-h2">{page.h1} {page.h1Span}: Questions</h2>
        </div>
        <div className="pd-policies loc-faq">
          {page.faqs.map((f) => (
            <details key={f.q} className="pd-policy">
              <summary>{f.q} <span aria-hidden="true">+</span></summary>
              <p>{f.a}</p>
            </details>
          ))}
        </div>
      </section>

      {/* Related pages */}
      <section className="ab-container ab-section">
        <div className="ab-section-head">
          <span className="ab-kicker">Also See</span>
          <h2 className="ab-h2">More Vape Delivery Options</h2>
        </div>
        <ul className="loc-area-links">
          {related.map((r) => (
            <li key={r.slug}>
              <Link href={`/${r.slug}`}>{r.h1} {r.h1Span}</Link>
            </li>
          ))}
          <li>
            <Link href="/vape-shop">All Gurugram Areas</Link>
          </li>
        </ul>
      </section>

      {/* CTA */}
      <section className="ab-container ab-cta-wrap">
        <div className="ab-cta">
          <h2>Order Your Vape on WhatsApp</h2>
          <p>Send your product and address. We confirm availability, price and delivery time before dispatch.</p>
          <div className="ab-btn-row ab-btn-row-center">
            <a href={waLink(waText)} target="_blank" rel="noreferrer" className="ab-btn ab-btn-wa">
              Order on WhatsApp
            </a>
            <Link href="/shop" className="ab-btn ab-btn-primary">Explore All Vapes</Link>
          </div>
        </div>
      </section>
    </main>
  );
}
