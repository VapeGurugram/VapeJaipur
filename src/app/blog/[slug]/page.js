import Link from 'next/link';
import Image from 'next/image';
import { notFound } from 'next/navigation';
import { posts, getPost, relatedPosts } from '../../../data/blog';
import { products } from '../../../data/products';
import { getLocation } from '../../../data/locations';
import ProductCard from '../../ProductCard';
import { SITE, SEO_INDEXABLE, abs, canonical, shareImages, waLink, toJsonLd } from '../../../data/site';

export const dynamicParams = false;

export function generateStaticParams() {
  return posts.map((p) => ({ slug: p.slug }));
}

function fitBlogTitle(post) {
  if (post.metaTitle) return post.metaTitle;
  const withBrand = `${post.title} | ${SITE.name}`;
  return withBrand.length <= 60 ? withBrand : post.title;
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) return {};

  const url = `/blog/${post.slug}`;
  const image = { url: post.heroImage, width: 1200, height: 630, alt: post.heroImageAlt };
  const metaTitle = fitBlogTitle(post);

  return {
    title: { absolute: metaTitle },
    description: post.description,
    alternates: canonical(url),
    openGraph: {
      type: 'article',
      locale: 'en_IN',
      siteName: SITE.name,
      title: metaTitle,
      description: post.description,
      url: abs(url),
      images: shareImages([image]),
      publishedTime: post.date,
    },
    twitter: {
      card: 'summary_large_image',
      title: metaTitle,
      description: post.description,
      images: shareImages([post.heroImage]),
    },
  };
}

function renderBlock(block, i) {
  switch (block.type) {
    case 'h2':
      return <h2 key={i}>{block.text}</h2>;
    case 'ul':
      return (
        <ul key={i} className="blog-body-list">
          {block.items.map((item, j) => <li key={j}>{item}</li>)}
        </ul>
      );
    case 'image':
      return (
        <figure key={i} className="blog-inline-figure">
          <Image src={block.src} alt={block.alt} width={600} height={600} sizes="420px" />
          {block.caption && <figcaption>{block.caption}</figcaption>}
        </figure>
      );
    default:
      return <p key={i}>{block.text}</p>;
  }
}

export default async function BlogPostPage({ params }) {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) notFound();

  const related = relatedPosts(post, 3);
  const relatedProductItems = (post.relatedProducts || [])
    .map((s) => products.find((p) => p.slug === s))
    .filter(Boolean);
  const relatedLocationItems = (post.relatedLocations || [])
    .map((s) => getLocation(s))
    .filter(Boolean);

  const breadcrumbLd = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: abs('/') },
      { '@type': 'ListItem', position: 2, name: 'Blog', item: abs('/blog') },
      { '@type': 'ListItem', position: 3, name: post.title, item: abs(`/blog/${post.slug}`) },
    ],
  };

  const articleLd = {
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    headline: post.title,
    description: post.description,
    image: abs(post.heroImage),
    datePublished: post.date,
    dateModified: post.date,
    author: { '@type': 'Organization', name: SITE.name },
    publisher: {
      '@type': 'Organization',
      name: SITE.name,
      logo: { '@type': 'ImageObject', url: abs('/assets/logo.png') },
    },
    mainEntityOfPage: abs(`/blog/${post.slug}`),
  };

  const faqLd = post.faqs && post.faqs.length ? {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: post.faqs.map((f) => ({
      '@type': 'Question',
      name: f.q,
      acceptedAnswer: { '@type': 'Answer', text: f.a },
    })),
  } : null;

  return (
    <main className="ab-page loc-page blog-post-page">
      {SEO_INDEXABLE && SITE.url && <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: toJsonLd(breadcrumbLd) }} />}
      {SEO_INDEXABLE && <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: toJsonLd(articleLd) }} />}
      {SEO_INDEXABLE && faqLd && <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: toJsonLd(faqLd) }} />}

      <section className="ab-hero loc-hero blog-hero">
        <div className="ab-hero-glow" aria-hidden="true"></div>
        <div className="ab-container">
          <nav className="pd-breadcrumb" aria-label="Breadcrumb">
            <Link href="/">Home</Link>
            <span>/</span>
            <Link href="/blog">Blog</Link>
            <span>/</span>
            <span className="current">{post.title}</span>
          </nav>
          <span className="ab-pill">{post.category}</span>
          <h1 className="ab-title blog-post-title">{post.title}</h1>
          <p className="ab-lead">{post.excerpt}</p>
          <p className="blog-post-meta">
            {new Date(post.date).toLocaleDateString('en-IN', { day: 'numeric', month: 'long', year: 'numeric' })}
            {' · '}{post.readTime}
          </p>
        </div>
      </section>

      <div className="ab-container ab-section blog-post-layout">
        <article className="pd-panel blog-post-body">
          <Image src={post.heroImage} alt={post.heroImageAlt} className="blog-post-hero-img" width={1200} height={675} sizes="(max-width: 900px) 100vw, 900px" priority />
          {post.body.map(renderBlock)}
        </article>

        <aside className="blog-sidebar">
          {relatedLocationItems.length > 0 && (
            <div className="pd-panel blog-sidebar-panel">
              <h2>We Deliver Here Too</h2>
              <ul className="blog-sidebar-list">
                {relatedLocationItems.map((loc) => (
                  <li key={loc.slug}>
                    <Link href={`/vape-shop/${loc.slug}`}>Vape Shop {loc.name}</Link>
                  </li>
                ))}
                <li><Link href="/vape-shop">All Gurugram Areas</Link></li>
              </ul>
            </div>
          )}
          <div className="pd-panel blog-sidebar-panel">
            <h2>Order on WhatsApp</h2>
            <p className="blog-sidebar-text">Have a question about this guide, or ready to order? Message us directly.</p>
            <a href={waLink(`Hi, I read "${post.title}" on your blog and have a question.`)} target="_blank" rel="noreferrer" className="ab-btn ab-btn-wa blog-sidebar-btn">
              Ask on WhatsApp
            </a>
            <Link href="/shop" className="ab-btn ab-btn-primary blog-sidebar-btn">Shop All Vapes</Link>
          </div>
        </aside>
      </div>

      {post.faqs && post.faqs.length > 0 && (
        <section className="ab-container ab-section">
          <div className="ab-section-head">
            <span className="ab-kicker">FAQ</span>
            <h2 className="ab-h2">Questions About {post.category}</h2>
          </div>
          <div className="pd-policies loc-faq">
            {post.faqs.map((f) => (
              <details key={f.q} className="pd-policy">
                <summary>{f.q} <span aria-hidden="true">+</span></summary>
                <p>{f.a}</p>
              </details>
            ))}
          </div>
        </section>
      )}

      {relatedProductItems.length > 0 && (
        <section className="ab-container ab-section pd-related">
          <div className="pd-related-head">
            <span className="ab-kicker">Mentioned in This Guide</span>
            <h2 className="ab-h2">Related Products</h2>
          </div>
          <div className="shop-product-grid pd-related-grid">
            {relatedProductItems.map((p) => (
              <ProductCard key={p.slug} product={p} />
            ))}
          </div>
        </section>
      )}

      {related.length > 0 && (
        <section className="ab-container ab-section">
          <div className="ab-section-head">
            <span className="ab-kicker">Keep Reading</span>
            <h2 className="ab-h2">More Guides</h2>
          </div>
          <div className="blog-grid blog-grid-related">
            {related.map((p) => (
              <Link key={p.slug} href={`/blog/${p.slug}`} className="blog-card">
                <div className="blog-card-img">
                  <Image src={p.heroImage} alt={p.heroImageAlt} width={1200} height={750} sizes="(max-width: 768px) 100vw, 33vw" />
                  <span className="blog-card-cat">{p.category}</span>
                </div>
                <div className="blog-card-body">
                  <span className="blog-card-meta">{p.readTime}</span>
                  <h3>{p.title}</h3>
                  <p>{p.excerpt}</p>
                  <span className="blog-card-link">Read Guide</span>
                </div>
              </Link>
            ))}
          </div>
        </section>
      )}

      <section className="ab-container ab-cta-wrap">
        <div className="ab-cta">
          <h2>Ready to Order?</h2>
          <p>Message us on WhatsApp with the product or flavour from this guide, and your address in Gurugram. We will confirm availability and delivery time.</p>
          <div className="ab-btn-row ab-btn-row-center">
            <a href={waLink(`Hi, I want to order after reading "${post.title}".`)} target="_blank" rel="noreferrer" className="ab-btn ab-btn-wa">
              Order on WhatsApp
            </a>
            <Link href="/shop" className="ab-btn ab-btn-primary">Shop All Vapes</Link>
          </div>
        </div>
      </section>
    </main>
  );
}
