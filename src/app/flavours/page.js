import Link from 'next/link';
import ProductCard from '../ProductCard';
import { products } from '../../data/products';
import { SITE, OG_IMAGE, abs, canonical, shareImages, waLink, toJsonLd } from '../../data/site';
import { PinIcon } from '../Icons';

export const metadata = {
  title: { absolute: 'Vape Flavours in Gurugram | Fruity, Ice, Dessert & Dual-Flavour Vapes' },
  description: 'Browse disposable vape flavours available in Gurugram (Gurgaon) by profile — fruity, ice & menthol, dessert and dual-flavour devices from Elf Bar, AAOK and IGET.',
  keywords: [
    'vape flavours gurugram',
    'vape flavours gurgaon',
    'fruity vape flavours gurugram',
    'ice vape flavours gurugram',
    'menthol vape gurugram',
    'dessert vape flavours gurugram',
    'best vape flavour gurugram',
  ],
  alternates: canonical('/flavours'),
  openGraph: {
    type: 'website',
    locale: 'en_IN',
    siteName: SITE.name,
    title: 'Vape Flavours in Gurugram | Fruity, Ice, Dessert & Dual-Flavour Vapes',
    description: 'Browse vape flavours by profile — fruity, ice & menthol, dessert and dual-flavour devices, delivered across Gurugram.',
    url: abs('/flavours'),
    images: shareImages([OG_IMAGE]),
  },
};

const bySlug = (slug) => products.find((p) => p.slug === slug);

const FLAVOUR_GROUPS = [
  {
    key: 'fruity',
    title: 'Fruity Flavours',
    blurb: 'Straightforward, sweet fruit profiles — the most popular category across Gurugram.',
    slugs: [
      'elf-bar-ep8000-double-mango-vape-shop-gurugram',
      'elf-bar-ep8000-peach-berry-vape-shop-gurugram',
      'elf-bar-ep8000-kiwi-passion-fruit-guava-vape-shop-gurugram',
      'elf-bar-raya-d3-pro-grape-bubblegum-vape-shop-gurugram',
      'aaok-abac-80000-watermelon-bubble-gum-vape-shop-gurugram',
    ],
  },
  {
    key: 'ice',
    title: 'Ice & Menthol Flavours',
    blurb: 'Cooling, refreshing flavours — pure menthol or fruit blended with an icy finish.',
    slugs: [
      'elf-bar-te6000-cool-mint-vape-shop-gurugram',
      'elf-bar-ice-king-pro-watermelon-ice-vape-shop-gurugram',
      'elf-bar-ice-king-pro-grape-ice-vape-shop-gurugram',
      'elf-bar-raya-d3-pro-miami-mint-vape-shop-gurugram',
      'aaok-90000-blue-razz-ice-vape-shop-gurugram',
      'aaok-15000-cool-mint-vape-shop-gurugram',
    ],
  },
  {
    key: 'dessert',
    title: 'Dessert & Unconventional Flavours',
    blurb: 'Richer, smoother profiles for vapers who want something other than fruit or menthol.',
    slugs: [
      'aaok-90000-cheese-cake-vape-shop-gurugram',
      'elf-bar-te6000-vanilla-custard-vape-shop-gurugram',
      'elf-bar-te6000-durian-king-vape-shop-gurugram',
      'elf-bar-raya-d1-cola-vape-shop-gurugram',
    ],
  },
  {
    key: 'dual',
    title: 'Dual-Flavour Devices',
    blurb: 'Two flavours in one rechargeable device, switchable on demand.',
    slugs: ['iget-move-b50000-grape-ice-and-blackcurrant-vape-shop-gurugram'],
  },
];

export default function FlavoursPage() {
  const itemListLd = {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    name: 'Vape flavours available in Gurugram',
    itemListElement: FLAVOUR_GROUPS.flatMap((g) => g.slugs)
      .map(bySlug)
      .filter(Boolean)
      .map((p, i) => ({ '@type': 'ListItem', position: i + 1, name: p.title, url: abs(`/product/${p.slug}`) })),
  };

  return (
    <main className="ab-page loc-page">
      {SITE.url && <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: toJsonLd(itemListLd) }} />}

      <section className="ab-hero loc-hero">
        <div className="ab-hero-glow" aria-hidden="true"></div>
        <div className="ab-container">
          <nav className="pd-breadcrumb" aria-label="Breadcrumb">
            <Link href="/">Home</Link>
            <span>/</span>
            <span className="current">Flavours</span>
          </nav>
          <span className="ab-pill"><PinIcon />Gurugram &amp; Gurgaon</span>
          <h1 className="ab-title">
            Vape Flavours <span>in Gurugram</span>
          </h1>
          <p className="ab-lead">
            Every flavour we deliver across Gurugram, grouped by profile — fruity, ice &amp; menthol, dessert and
            dual-flavour devices. Not sure what to pick? Our{' '}
            <Link href="/blog/best-vape-flavours-gurugram-2026">flavour guide on the blog</Link> breaks it down further.
          </p>
          <div className="ab-btn-row">
            <a href={waLink('Hi, I want help choosing a vape flavour.')} target="_blank" rel="noreferrer" className="ab-btn ab-btn-wa">
              Ask on WhatsApp
            </a>
            <Link href="/shop" className="ab-btn ab-btn-primary">Shop All Vapes</Link>
          </div>
        </div>
      </section>

      {FLAVOUR_GROUPS.map((group) => {
        const items = group.slugs.map(bySlug).filter(Boolean);
        if (!items.length) return null;
        return (
          <section key={group.key} className="ab-container ab-section">
            <div className="ab-section-head">
              <span className="ab-kicker">Flavour Profile</span>
              <h2 className="ab-h2">{group.title}</h2>
              <p className="flavour-group-blurb">{group.blurb}</p>
            </div>
            <div className="shop-product-grid loc-grid">
              {items.map((p) => (
                <ProductCard key={p.slug} product={p} />
              ))}
            </div>
          </section>
        );
      })}

      <section className="ab-container ab-section">
        <div className="pd-panel loc-panel">
          <h2>Can&apos;t Decide on a Flavour?</h2>
          <p>
            Flavour availability rotates, especially on assorted packs like the ELF BAR FS18000 and AAOK
            60000/80000 ranges. Message us on WhatsApp with the profile you like (fruity, icy, dessert) and your
            budget, and we will recommend a specific product and confirm stock before you order.
          </p>
          <p>
            Want more detail first? Read our <Link href="/blog/fruity-menthol-dessert-vape-flavour-guide">flavour
            profile guide</Link> or the <Link href="/blog/best-vape-flavours-gurugram-2026">best flavours in
            Gurugram (2026)</Link> post on the blog.
          </p>
        </div>
      </section>

      <section className="ab-container ab-cta-wrap">
        <div className="ab-cta">
          <h2>Order Your Flavour</h2>
          <p>Pick a flavour above and tap &quot;Buy on WhatsApp&quot;, or message us directly to confirm stock and delivery.</p>
          <div className="ab-btn-row ab-btn-row-center">
            <a href={waLink('Hi, I want to order a vape flavour.')} target="_blank" rel="noreferrer" className="ab-btn ab-btn-wa">
              Order on WhatsApp
            </a>
            <Link href="/vape-shop" className="ab-btn ab-btn-primary">Check Delivery Areas</Link>
          </div>
        </div>
      </section>
    </main>
  );
}
