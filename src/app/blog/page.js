import Link from 'next/link';
import Image from 'next/image';
import { posts, BLOG_CATEGORIES } from '../../data/blog';
import { SITE, OG_IMAGE, abs, canonical, shareImages, waLink, toJsonLd } from '../../data/site';
import { PinIcon } from '../Icons';

export const metadata = {
  title: { absolute: 'Vape Blog Gurugram | Flavour Guides, Buying Tips & Brand Comparisons' },
  description: 'Vape flavour guides, buying tips and brand comparisons for Gurugram (Gurgaon) — Elf Bar, AAOK, IGET & VOOPOO flavours, online ordering and local delivery guides.',
  keywords: [
    'vape blog gurugram',
    'vape blog gurgaon',
    'vape flavours guide',
    'online vape delivery guide',
    'elf bar flavours blog',
    'aaok vape guide',
    'vape shop gurugram blog',
  ],
  alternates: canonical('/blog'),
  openGraph: {
    type: 'website',
    locale: 'en_IN',
    siteName: SITE.name,
    title: 'Vape Blog Gurugram | Flavour Guides, Buying Tips & Brand Comparisons',
    description: 'Flavour guides, buying tips and brand comparisons for vapers in Gurugram (Gurgaon).',
    url: abs('/blog'),
    images: shareImages([OG_IMAGE]),
  },
};

export default function BlogIndexPage() {
  const sorted = [...posts].sort((a, b) => new Date(b.date) - new Date(a.date));

  const blogLd = {
    '@context': 'https://schema.org',
    '@type': 'Blog',
    name: `${SITE.name} Blog`,
    url: abs('/blog'),
    blogPost: sorted.map((p) => ({
      '@type': 'BlogPosting',
      headline: p.title,
      url: abs(`/blog/${p.slug}`),
      datePublished: p.date,
      description: p.description,
    })),
  };

  return (
    <main className="ab-page loc-page">
      {SITE.url && <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: toJsonLd(blogLd) }} />}

      <section className="ab-hero loc-hero">
        <div className="ab-hero-glow" aria-hidden="true"></div>
        <div className="ab-container">
          <nav className="pd-breadcrumb" aria-label="Breadcrumb">
            <Link href="/">Home</Link>
            <span>/</span>
            <span className="current">Blog</span>
          </nav>
          <span className="ab-pill"><PinIcon />Gurugram &amp; Gurgaon</span>
          <h1 className="ab-title">
            The Vape Shop <span>Gurugram Blog</span>
          </h1>
          <p className="ab-lead">
            Flavour guides, brand comparisons and honest buying advice for vapers in Gurugram (Gurgaon) — plus how
            online ordering, delivery and payment actually work when you buy from us.
          </p>
          <div className="ab-btn-row">
            <a href={waLink('Hi, I have a question about a vape flavour or product.')} target="_blank" rel="noreferrer" className="ab-btn ab-btn-wa">
              Ask on WhatsApp
            </a>
            <Link href="/shop" className="ab-btn ab-btn-primary">Shop All Vapes</Link>
          </div>
        </div>
      </section>

      <section className="ab-container ab-section">
        <div className="ab-section-head">
          <span className="ab-kicker">Browse by Topic</span>
          <h2 className="ab-h2">Latest Guides &amp; Flavour Picks</h2>
        </div>

        <ul className="blog-cat-pills" aria-label="Blog categories">
          {BLOG_CATEGORIES.map((cat) => (
            <li key={cat}>{cat}</li>
          ))}
        </ul>

        <div className="blog-grid">
          {sorted.map((post) => (
            <Link key={post.slug} href={`/blog/${post.slug}`} className="blog-card">
              <div className="blog-card-img">
                <Image src={post.heroImage} alt={post.heroImageAlt} width={1200} height={750} sizes="(max-width: 768px) 100vw, 33vw" />
                <span className="blog-card-cat">{post.category}</span>
              </div>
              <div className="blog-card-body">
                <span className="blog-card-meta">
                  {new Date(post.date).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' })}
                  {' · '}{post.readTime}
                </span>
                <h3>{post.title}</h3>
                <p>{post.excerpt}</p>
                <span className="blog-card-link">Read Guide</span>
              </div>
            </Link>
          ))}
        </div>
      </section>

      <section className="ab-container ab-cta-wrap">
        <div className="ab-cta">
          <h2>Still Not Sure What to Order?</h2>
          <p>Tell us your flavour preference, budget or where you are in Gurugram on WhatsApp — we will point you to the right product.</p>
          <div className="ab-btn-row ab-btn-row-center">
            <a href={waLink('Hi, I want help choosing a vape.')} target="_blank" rel="noreferrer" className="ab-btn ab-btn-wa">
              Ask on WhatsApp
            </a>
            <Link href="/vape-shop" className="ab-btn ab-btn-primary">Check Delivery Areas</Link>
          </div>
        </div>
      </section>
    </main>
  );
}
